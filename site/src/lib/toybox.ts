import type * as Matter from 'matter-js';
import { newest } from './newest';

type MatterNS = typeof import('matter-js');

export interface ToyBoxOptions {
  /** A project's mark was tapped: its id, and where. */
  onTap: (id: string, x: number, y: number) => void;
  /** A mark was picked up (its id), or the last one was let go (null). */
  onHold: (id: string | null) => void;
  /** The marks lined up, or were let loose again. */
  onTidy: (tidy: boolean) => void;
  /** The first real reading from the phone's tilt sensor. */
  onSensor: () => void;
  /** Something was thrown: a good moment to ask an iPhone for its sensor. */
  onThrow: () => void;
}

export interface ToyBoxHandle {
  shake: () => void;
  tidy: () => void;
  drop: () => void;
  destroy: () => void;
}

interface Item {
  node: HTMLElement;
  body: Matter.Body;
  id: string | null;
  w: number;
  h: number;
  /** Where the body was one step ago; the screen shows a blend of the two. */
  px: number;
  py: number;
  pa: number;
  shown: string;
}

interface Grip {
  item: Item;
  c: Matter.Constraint;
  trail: { x: number; y: number; t: number }[];
}

/** The physics runs at 60 steps a second whatever the screen does. */
const STEP = 1000 / 60;
/** The fastest anything may move, in px per step: quick enough to feel thrown, slow enough never to skip a wall. */
const MAX_SPEED = 42;
/** A finger resting this long on a mark means to pick it up, whichever way it then moves. */
const HOLD_MS = 110;
/** For this long after playing, a swipe on a mark still belongs to the mark. */
const PLAYING_MS = 5000;

const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);

/**
 * A box of keys to throw around: Matter.js moving ordinary DOM elements.
 *
 * Three things make it feel right on a phone:
 *
 * - The screen is drawn between two physics steps, not on them, so on a 90 or
 *   120 Hz display the marks glide instead of ticking at 60.
 * - The box never traps a thumb. A touch on a mark is judged by its first
 *   movement: a quick swipe up or down scrolls the page as if the mark were
 *   not there; a sideways pull, or a finger that rests on it first, picks it
 *   up. Once somebody is playing, every touch on a mark is a grab. The empty
 *   space in the box always scrolls.
 * - A throw leaves at the speed of the finger, not of the spring holding it.
 *
 * Nothing runs once the pile has settled, or while the box is off screen.
 */
export function createToyBox(M: MatterNS, root: HTMLElement, nodes: HTMLElement[], opts: ToyBoxOptions): ToyBoxHandle {
  const { Engine, Bodies, Body, Composite, Constraint, Events, Sleeping } = M;
  const engine = Engine.create({ enableSleeping: true, positionIterations: 8 });
  engine.gravity.y = 1;

  let W = root.clientWidth;
  let H = root.clientHeight;
  const T = 240;
  const wall = { isStatic: true, restitution: 0.35, friction: 0.25 };
  const floor = Bodies.rectangle(W / 2, H + T / 2, W * 3, T, wall);
  const left = Bodies.rectangle(-T / 2, H / 2 - H, T, H * 4, wall);
  const right = Bodies.rectangle(W + T / 2, H / 2 - H, T, H * 4, wall);
  const ceiling = Bodies.rectangle(W / 2, -H * 2.5, W * 3, T, wall);
  Composite.add(engine.world, [floor, left, right, ceiling]);

  // The marks fall in from above, so the lid starts high and drops to the top
  // of the box once they are all inside: nothing can be thrown out of sight.
  let lid = false;
  const placeLid = () => Body.setPosition(ceiling, { x: W / 2, y: lid ? -T / 2 : -H * 2.5 });

  const items: Item[] = nodes.map((node, i) => {
    const w = node.offsetWidth;
    const h = node.offsetHeight;
    const pill = w > h * 1.3;
    const body = Bodies.rectangle(0, 0, w, h, {
      chamfer: { radius: Math.min(w, h) * 0.27 },
      restitution: 0.38,
      friction: 0.12,
      frictionAir: 0.012,
      density: pill ? 0.0012 : 0.002,
    });
    Composite.add(engine.world, body);
    const item = { node, body, id: node.dataset.project ?? null, w, h, px: 0, py: 0, pa: 0, shown: '' };
    above(item, i);
    return item;
  });

  /** Waiting above the box, to fall in. */
  function above(item: Item, i: number) {
    const x = item.w / 2 + Math.random() * Math.max(W - item.w, 1);
    const y = -item.h - i * 38 - Math.random() * 60;
    place(item, x, y, (Math.random() - 0.5) * 1.1);
    Sleeping.set(item.body, false);
    Body.setVelocity(item.body, { x: 0, y: 0 });
    Body.setAngularVelocity(item.body, 0);
  }

  function place(item: Item, x: number, y: number, angle: number) {
    Body.setPosition(item.body, { x, y });
    Body.setAngle(item.body, angle);
    item.px = x;
    item.py = y;
    item.pa = angle;
  }

  function draw(item: Item, x: number, y: number, a: number) {
    const t = `translate3d(${(x - item.w / 2).toFixed(2)}px,${(y - item.h / 2).toFixed(2)}px,0) rotate(${a.toFixed(4)}rad)`;
    if (t === item.shown) return;
    item.node.style.transform = t;
    if (!item.shown) item.node.style.opacity = '1';
    item.shown = t;
  }

  /* ---------------------------------------------------------------- */
  /* Holding and throwing                                              */
  /* ---------------------------------------------------------------- */

  const grips = new Map<number, Grip>();
  let playedAt = -Infinity;
  let scrolledAt = -Infinity;

  const local = (cx: number, cy: number) => {
    const r = root.getBoundingClientRect();
    // The pull stops at the walls, or a finger dragged past them would hold
    // the mark hard against the outside.
    return { x: clamp(cx - r.left, 0, W), y: clamp(cy - r.top, lid ? 0 : -H, H) };
  };

  const buzz = (ms: number) => {
    // Only after a real touch; browsers complain about anything earlier.
    if ((navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation?.hasBeenActive !== false)
      navigator.vibrate?.(ms);
  };

  function grab(key: number, item: Item, cx: number, cy: number) {
    if (tidy) loose();
    wakeAll();
    const p = local(cx, cy);
    const at = item.body.position;
    const c = Constraint.create({
      pointA: p,
      bodyB: item.body,
      // Never further out than the mark itself, wherever the pile has moved it meanwhile.
      pointB: { x: clamp(p.x - at.x, -item.w / 2, item.w / 2), y: clamp(p.y - at.y, -item.h / 2, item.h / 2) },
      stiffness: 0.26,
      damping: 0.12,
      length: 0,
    });
    // The hold turns with the mark from the angle it was taken at.
    (c as unknown as { angleB: number }).angleB = item.body.angle;
    Composite.add(engine.world, c);
    grips.set(key, { item, c, trail: [{ ...p, t: performance.now() }] });
    item.node.dataset.held = '';
    item.node.style.zIndex = '5';
    playedAt = performance.now();
    buzz(10);
    opts.onHold(item.id);
  }

  function pull(key: number, cx: number, cy: number) {
    const g = grips.get(key);
    if (!g) return;
    const p = local(cx, cy);
    g.c.pointA = p;
    Sleeping.set(g.item.body, false);
    g.trail.push({ ...p, t: performance.now() });
    if (g.trail.length > 8) g.trail.shift();
    kick();
  }

  function release(key: number, thrown: boolean) {
    const g = grips.get(key);
    if (!g) return;
    grips.delete(key);
    Composite.remove(engine.world, g.c);
    delete g.item.node.dataset.held;
    g.item.node.style.zIndex = '';
    playedAt = performance.now();
    if (thrown) {
      // The finger's own speed over its last tenth of a second.
      const now = performance.now();
      const recent = g.trail.filter((p) => now - p.t < 100);
      const a = recent[0];
      const b = recent[recent.length - 1];
      if (a && b && b.t - a.t > 12) {
        const k = STEP / (b.t - a.t);
        const v = { x: (b.x - a.x) * k * 1.15, y: (b.y - a.y) * k * 1.15 };
        const speed = Math.hypot(v.x, v.y);
        if (speed > 2) {
          const s = Math.min(1, MAX_SPEED / speed);
          Body.setVelocity(g.item.body, { x: v.x * s, y: v.y * s });
          Body.setAngularVelocity(g.item.body, clamp(g.item.body.angularVelocity + v.x * 0.004, -0.35, 0.35));
        }
      }
      opts.onThrow();
    }
    if (!grips.size) opts.onHold(null);
    kick();
  }

  // Mouse and pen: a press is a grab. A short press that goes nowhere is a tap.
  const presses = new Map<number, { x: number; y: number; t: number }>();
  const stops: (() => void)[] = [];
  const on = <K extends keyof HTMLElementEventMap>(
    el: HTMLElement,
    type: K,
    fn: (e: HTMLElementEventMap[K]) => void,
    o?: AddEventListenerOptions,
  ) => {
    el.addEventListener(type, fn, o);
    stops.push(() => el.removeEventListener(type, fn, o));
  };

  /** A finger that has touched a mark and not yet shown what it wants. */
  const touches = new Map<number, { item: Item; x: number; y: number; t: number; state: 'waiting' | 'grab' | 'scroll' }>();

  items.forEach((item) => {
    const { node } = item;

    on(node, 'pointerdown', (e) => {
      if (e.pointerType === 'touch' || e.button !== 0) return;
      e.preventDefault();
      node.setPointerCapture(e.pointerId);
      presses.set(e.pointerId, { x: e.clientX, y: e.clientY, t: performance.now() });
      if (!tidy) grab(e.pointerId, item, e.clientX, e.clientY);
    });
    on(node, 'pointermove', (e) => {
      const p = presses.get(e.pointerId);
      if (!p) return;
      // Lined up, a mark leaves its place only once it is really pulled.
      if (!grips.has(e.pointerId) && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 6) grab(e.pointerId, item, p.x, p.y);
      pull(e.pointerId, e.clientX, e.clientY);
    });
    const end = (e: PointerEvent) => {
      const p = presses.get(e.pointerId);
      if (!p) return;
      presses.delete(e.pointerId);
      const tap = e.type === 'pointerup' && Math.hypot(e.clientX - p.x, e.clientY - p.y) < 7 && performance.now() - p.t < 350;
      release(e.pointerId, e.type === 'pointerup' && !tap);
      if (tap && item.id) opts.onTap(item.id, e.clientX, e.clientY);
    };
    on(node, 'pointerup', end);
    on(node, 'pointercancel', end);

    // Fingers. Touch events rather than pointer events, because only these let
    // a page decide on the first movement whether the browser may scroll.
    on(
      node,
      'touchstart',
      (e) => {
        for (const t of Array.from(e.changedTouches)) {
          touches.set(t.identifier, { item, x: t.clientX, y: t.clientY, t: performance.now(), state: 'waiting' });
          node.dataset.held = '';
        }
      },
      { passive: true },
    );
    on(
      node,
      'touchmove',
      (e) => {
        for (const t of Array.from(e.changedTouches)) {
          const f = touches.get(t.identifier);
          if (!f) continue;
          if (f.state === 'waiting') {
            const dx = t.clientX - f.x;
            const dy = t.clientY - f.y;
            if (Math.hypot(dx, dy) < 4) continue;
            const now = performance.now();
            const meant = now - f.t > HOLD_MS || Math.abs(dx) > Math.abs(dy) || now - playedAt < PLAYING_MS;
            // A page still gliding is somebody on their way past, not playing.
            const passing = f.t - scrolledAt < 160 && now - f.t < HOLD_MS * 2;
            if ((meant && !passing) || grips.size) {
              f.state = 'grab';
              grab(t.identifier, f.item, f.x, f.y);
            } else {
              f.state = 'scroll';
              delete f.item.node.dataset.held;
            }
          }
          if (f.state === 'grab') {
            if (e.cancelable) e.preventDefault();
            pull(t.identifier, t.clientX, t.clientY);
          }
        }
      },
      { passive: false },
    );
    const lift = (e: TouchEvent) => {
      for (const t of Array.from(e.changedTouches)) {
        const f = touches.get(t.identifier);
        if (!f) continue;
        touches.delete(t.identifier);
        delete f.item.node.dataset.held;
        if (f.state === 'grab') {
          if (e.cancelable) e.preventDefault();
          release(t.identifier, e.type === 'touchend');
        } else if (f.state === 'waiting' && e.type === 'touchend' && performance.now() - f.t < 500) {
          // Handled here, so the click the browser would add must not follow.
          if (e.cancelable) e.preventDefault();
          if (f.item.id) opts.onTap(f.item.id, t.clientX, t.clientY);
          else hop(f.item);
        }
      }
    };
    on(node, 'touchend', lift, { passive: false });
    on(node, 'touchcancel', lift, { passive: false });
  });

  /** A word has nowhere to go when tapped, so it jumps. */
  function hop(item: Item) {
    if (tidy) loose();
    wakeAll();
    Body.setVelocity(item.body, { x: (Math.random() - 0.5) * 8, y: -13 });
    Body.setAngularVelocity(item.body, (Math.random() - 0.5) * 0.3);
    buzz(8);
  }

  const onScroll = () => {
    scrolledAt = performance.now();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  stops.push(() => window.removeEventListener('scroll', onScroll));

  // A thrown mark lands with a tick you can feel.
  let buzzedAt = 0;
  Events.on(engine, 'collisionStart', (e: Matter.IEventCollision<Matter.Engine>) => {
    const now = performance.now();
    if (now - playedAt > 1500 || now - buzzedAt < 110) return;
    for (const { bodyA, bodyB } of e.pairs) {
      if (Math.hypot(bodyA.velocity.x - bodyB.velocity.x, bodyA.velocity.y - bodyB.velocity.y) < 13) continue;
      buzzedAt = now;
      buzz(6);
      return;
    }
  });

  /* ---------------------------------------------------------------- */
  /* Tidy: every key back in a row                                     */
  /* ---------------------------------------------------------------- */

  let tidy: { t0: number; from: { x: number; y: number; a: number }[]; to: { x: number; y: number; a: number }[] } | null = null;
  const GLIDE = 620;
  const EACH = 22;

  function slots(): { x: number; y: number }[] {
    const out: { x: number; y: number }[] = [];
    // Rows of whatever fits, centred; the words sit under the marks.
    const lay = (list: Item[], gap: number, y: number) => {
      let row: Item[] = [];
      let width = 0;
      const flush = () => {
        if (!row.length) return;
        let x = (W - width) / 2;
        const h = Math.max(...row.map((r) => r.h));
        row.forEach((r) => {
          out[items.indexOf(r)] = { x: x + r.w / 2, y: y + h / 2 };
          x += r.w + gap;
        });
        y += h + gap;
        row = [];
        width = 0;
      };
      list.forEach((it) => {
        const next = width + (row.length ? gap : 0) + it.w;
        if (row.length && next > W - 20) flush();
        width += (row.length ? gap : 0) + it.w;
        row.push(it);
      });
      flush();
      return y;
    };
    const marks = items.filter((i) => i.id);
    const words = items.filter((i) => !i.id);
    const run = (gap: number) => lay(words, gap * 0.8, lay(marks, gap, 0) + gap * 0.4);
    const wide = W > 700;
    let gap = wide ? 20 : 11;
    let tall = run(gap);
    if (tall > H - 16) tall = run((gap = 6));
    const top = Math.max(8, (H - tall + gap) / 2);
    return out.map((s) => ({ x: s.x, y: s.y + top }));
  }

  function lineUp() {
    [...grips.keys()].forEach((k) => release(k, false));
    lid = true;
    placeLid();
    const to = slots();
    tidy = {
      t0: performance.now(),
      from: items.map(({ body }) => ({ x: body.position.x, y: body.position.y, a: body.angle })),
      // The nearest upright, so a mark never unwinds a full turn.
      to: items.map(({ body }, i) => ({ ...to[i], a: Math.round(body.angle / (Math.PI * 2)) * Math.PI * 2 })),
    };
    opts.onTidy(true);
    kick();
  }

  /** Back to gravity, from wherever each mark is on screen now. */
  function loose() {
    if (!tidy) return;
    const now = performance.now();
    items.forEach((item, i) => {
      const p = glide(i, now);
      place(item, p.x, p.y, p.a);
      Body.setVelocity(item.body, { x: 0, y: 0 });
      Body.setAngularVelocity(item.body, 0);
    });
    tidy = null;
    opts.onTidy(false);
    wakeAll();
  }

  function glide(i: number, now: number) {
    const { t0, from, to } = tidy!;
    const k = clamp((now - t0 - i * EACH) / GLIDE, 0, 1);
    // Out quickly, a touch past, and home.
    const e = 1 + 2.1 * (k - 1) ** 3 + 1.1 * (k - 1) ** 2;
    const f = from[i];
    const d = to[i];
    return { x: f.x + (d.x - f.x) * e, y: f.y + (d.y - f.y) * e, a: f.a + (d.a - f.a) * e };
  }

  /* ---------------------------------------------------------------- */
  /* Size, tilt, shake                                                 */
  /* ---------------------------------------------------------------- */

  const resize = () => {
    // Hidden (the home page stays mounted behind a project page): keep the
    // last real size rather than squashing the box to nothing.
    if (!root.clientWidth || !root.clientHeight) return;
    if (root.clientWidth === W && root.clientHeight === H) return;
    W = root.clientWidth;
    H = root.clientHeight;
    Body.setPosition(floor, { x: W / 2, y: H + T / 2 });
    Body.setPosition(left, { x: -T / 2, y: H / 2 - H });
    Body.setPosition(right, { x: W + T / 2, y: H / 2 - H });
    placeLid();
    items.forEach((item) => {
      // The marks are larger on a wider screen.
      const w = item.node.offsetWidth;
      const h = item.node.offsetHeight;
      if (w && h && (w !== item.w || h !== item.h)) {
        const a = item.body.angle;
        Body.setAngle(item.body, 0);
        Body.scale(item.body, w / item.w, h / item.h);
        Body.setAngle(item.body, a);
        item.w = w;
        item.h = h;
      }
      const p = item.body.position;
      place(item, clamp(p.x, item.w / 2, Math.max(W - item.w / 2, item.w / 2)), Math.min(p.y, H - item.h / 2), item.body.angle);
    });
    if (tidy) lineUp();
    else wakeAll();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(root);

  function shake(force = 1) {
    if (tidy) loose();
    items.forEach(({ body }) => {
      Sleeping.set(body, false);
      Body.setVelocity(body, { x: (Math.random() - 0.5) * 34 * force, y: (-12 - Math.random() * 20) * force });
      Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.6 * force);
    });
    playedAt = performance.now();
    kick();
  }

  // Tilt: gravity follows the phone, read only while the box is on screen.
  // Readings are smoothed, and the pile is woken only by a real change of
  // angle, so a hand's tremor never keeps the physics running.
  const handheld = window.matchMedia('(pointer: coarse)').matches;
  let sensing = false;
  let wokeAt = { x: 0, y: 1 };
  const lean = (v: number) => clamp(v / 40, -1, 1);
  const onTilt = (e: DeviceOrientationEvent) => {
    if (e.beta === null || e.gamma === null) return; // no sensor: gravity stays down
    if (!sensing) {
      sensing = true;
      opts.onSensor();
    }
    // Into the screen's own axes, whichever way round the phone is held.
    const angle = window.screen.orientation?.angle ?? 0;
    const [x, y] =
      angle === 90
        ? [e.beta, -e.gamma]
        : angle === 270 || angle === -90
          ? [-e.beta, e.gamma]
          : angle === 180
            ? [-e.gamma, -e.beta]
            : [e.gamma, e.beta];
    engine.gravity.x += (lean(x) - engine.gravity.x) * 0.25;
    engine.gravity.y += (lean(y) - engine.gravity.y) * 0.25;
    if (tidy) return;
    if (Math.abs(engine.gravity.x - wokeAt.x) + Math.abs(engine.gravity.y - wokeAt.y) > 0.06) {
      wokeAt = { x: engine.gravity.x, y: engine.gravity.y };
      wakeAll();
    }
  };
  // A real shake of the phone shakes the box.
  let shookAt = 0;
  const onMotion = (e: DeviceMotionEvent) => {
    const a = e.acceleration;
    if (!a || a.x === null || a.y === null) return;
    const g = Math.hypot(a.x, a.y, a.z ?? 0);
    const now = performance.now();
    if (g < 17 || now - shookAt < 450) return;
    shookAt = now;
    shake(clamp(g / 26, 0.6, 1.1));
    buzz(14);
  };
  const sensors = (listen: boolean) => {
    const f = listen ? 'addEventListener' : 'removeEventListener';
    window[f]('deviceorientation', onTilt as EventListener);
    window[f]('devicemotion', onMotion as EventListener);
  };

  function wakeAll() {
    items.forEach(({ body }) => Sleeping.set(body, false));
    kick();
  }

  /* ---------------------------------------------------------------- */
  /* The loop                                                          */
  /* ---------------------------------------------------------------- */

  let visible = true;
  let frame = 0;
  let running = false;
  let last = 0;
  let acc = 0;

  const io = new IntersectionObserver((entries) => {
    const e = newest(entries);
    visible = e.isIntersecting;
    if (handheld) sensors(visible);
    if (visible) kick();
  });
  io.observe(root);

  function loop(now: number) {
    if (!visible) {
      running = false;
      return;
    }

    if (tidy) {
      items.forEach((item, i) => {
        const p = glide(i, now);
        draw(item, p.x, p.y, p.a);
      });
      if (now - tidy.t0 > GLIDE + EACH * items.length) {
        items.forEach((item, i) => place(item, tidy!.to[i].x, tidy!.to[i].y, tidy!.to[i].a));
        running = false;
        return;
      }
      frame = requestAnimationFrame(loop);
      return;
    }

    acc += clamp(now - last, 0, 40);
    last = now;
    while (acc >= STEP) {
      items.forEach((item) => {
        const { body } = item;
        item.px = body.position.x;
        item.py = body.position.y;
        item.pa = body.angle;
        const v = Math.hypot(body.velocity.x, body.velocity.y);
        if (v > MAX_SPEED) Body.setVelocity(body, { x: (body.velocity.x / v) * MAX_SPEED, y: (body.velocity.y / v) * MAX_SPEED });
      });
      Engine.update(engine, STEP);
      acc -= STEP;
      if (!lid && items.every(({ body }) => body.bounds.min.y > 2)) {
        lid = true;
        placeLid();
      }
    }
    // Between the last two steps, by how far into the next one this frame is.
    const k = acc / STEP;
    items.forEach((item) => {
      const { position: p, angle } = item.body;
      draw(item, item.px + (p.x - item.px) * k, item.py + (p.y - item.py) * k, item.pa + (angle - item.pa) * k);
    });

    if (!grips.size && items.every(({ body }) => body.isSleeping)) {
      items.forEach((item) => draw(item, item.body.position.x, item.body.position.y, item.body.angle));
      running = false;
      return;
    }
    frame = requestAnimationFrame(loop);
  }

  function kick() {
    if (running || !visible) return;
    running = true;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  }
  kick();

  return {
    shake: () => shake(),
    tidy: lineUp,
    drop() {
      if (tidy) loose();
      else shake();
    },
    destroy() {
      cancelAnimationFrame(frame);
      visible = false;
      io.disconnect();
      ro.disconnect();
      sensors(false);
      stops.forEach((s) => s());
      Events.off(engine, 'collisionStart');
      Composite.clear(engine.world, false);
      Engine.clear(engine);
    },
  };
}
