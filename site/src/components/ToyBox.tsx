import { useReducedMotion } from 'framer-motion';
import { ArrowDownToLine, Grid3x3, Hand, Vibrate } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { Project } from '../data/site';
import { projects } from '../data/site';
import { useMediaQuery } from '../lib/hooks';
import type { ToyBoxHandle } from '../lib/toybox';
import { Mark } from './Mark';
import { newest } from '../lib/newest';

const WORDS = [
  { word: 'AI', face: '#C6F94E', side: '#7FA81F', ink: '#16240A' },
  { word: 'iOS', face: '#9CC2FF', side: '#4F76B8', ink: '#0B1C3A' },
  { word: 'Android', face: '#8FE6C4', side: '#4A9C7C', ink: '#0B2C1F' },
  { word: 'SaaS', face: '#F3A9E2', side: '#B4629F', ink: '#3A0D36' },
  { word: 'Shopify', face: '#FFB45E', side: '#BF7420', ink: '#3A1606' },
];

/**
 * The keys of the keypad, all of them, loose in a tray. Grab one and throw it,
 * shake the tray, or on a phone tilt it: gravity follows the phone whenever
 * the tray is on screen. One button lines them all up again. A tap on a mark
 * opens its project.
 *
 * iPhones only send the tilt sensor to a page after a tap and a yes, so there
 * the first tap on the tray (or on Shake, or a throw) asks, once.
 *
 * The marks are ordinary buttons moved by Matter.js, not a canvas, so they stay
 * crisp and a keyboard can reach them. All of the physics is in lib/toybox.ts,
 * and loads when the tray comes near the screen.
 */
export function ToyBox({ onOpen }: { onOpen: (p: Project, x: number, y: number) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const api = useRef<ToyBoxHandle | null>(null);
  const reduced = useReducedMotion();
  const coarse = useMediaQuery('(pointer: coarse)');
  const [started, setStarted] = useState(false);
  const [tidy, setTidy] = useState(false);
  const [held, setHeld] = useState<string | null>(null);
  const openRef = useRef(onOpen);
  openRef.current = onOpen;

  // 'ask' until an iPhone has said yes to motion; 'off' if it said no.
  const [motion, setMotion] = useState<'ask' | 'on' | 'off'>(() => (motionNeedsPermission() ? 'ask' : 'on'));
  // Whether real tilt readings are arriving, which is when the tray says so.
  const [sensed, setSensed] = useState(false);
  const asking = useRef(false);
  const askMotion = () => {
    if (motion !== 'ask' || asking.current) return;
    asking.current = true;
    const DOE = window.DeviceOrientationEvent as unknown as { requestPermission: () => Promise<string> };
    DOE.requestPermission()
      .then((r) => setMotion(r === 'granted' ? 'on' : 'off'))
      .catch(() => {})
      .finally(() => {
        asking.current = false;
      });
  };
  const askRef = useRef(askMotion);
  askRef.current = askMotion;

  // Start the physics the first time the tray comes near the screen.
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (newest(entries).isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -25% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  useEffect(() => {
    const el = box.current;
    if (!started || !el) return;
    let disposed = false;

    void Promise.all([import('matter-js'), import('../lib/toybox')]).then(([mod, { createToyBox }]) => {
      if (disposed) return;
      const M = (mod as unknown as { default?: typeof mod }).default ?? mod;
      api.current = createToyBox(M, el, [...el.querySelectorAll<HTMLElement>('[data-toy]')], {
        onTap: (id, x, y) => {
          const p = projects.find((q) => q.id === id);
          if (p) openRef.current(p, x, y);
        },
        onHold: setHeld,
        onTidy: setTidy,
        onSensor: () => setSensed(true),
        // Not on a tap that opens a project: the question would land on its page.
        onThrow: () => askRef.current(),
      });
    });

    return () => {
      disposed = true;
      api.current?.destroy();
      api.current = null;
    };
  }, [started]);

  const physics = !reduced;
  const inHand = held ? projects.find((p) => p.id === held) : undefined;
  const hint = !started
    ? 'incoming…'
    : coarse && sensed && motion === 'on'
      ? 'tilt or shake your phone'
      : coarse && motion === 'ask'
        ? 'tap the tray to tilt'
        : 'pick one up';

  return (
    <div>
      {physics && (
        // One line on any phone, down to 320px: the size follows the width of
        // the screen. Narrower than that (zoomed right in) it may wrap.
        <p className="mb-3 flex items-center gap-1.5 text-[clamp(10px,3.45vw,15px)] text-fg/70 min-[300px]:whitespace-nowrap">
          <Hand className="h-[1.1em] w-[1.1em] shrink-0" /> Grab a key and throw it. Tap one to open it.
        </p>
      )}
      <div className="tray">
        <div
          ref={box}
          className={`tray-well ${physics ? 'h-[56svh] max-h-[640px] min-h-[400px] lg:h-[58svh]' : 'p-5'}`}
          onClick={(e) => {
            if (!(e.target as Element).closest('[data-toy]')) askMotion();
          }}
        >
          {physics && (
            <p
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 top-[16%] text-center font-display text-[clamp(1.4rem,6.4vw,3.2rem)] font-bold leading-[1.05] tracking-tight transition-colors duration-300"
              style={{ color: inHand ? 'color-mix(in srgb, var(--fg) 78%, transparent)' : 'color-mix(in srgb, var(--fg) 20%, transparent)' }}
            >
              {inHand ? (
                <>
                  {inHand.name}
                  <span className="mt-1.5 block font-sans text-[clamp(0.8rem,3.4vw,1.1rem)] font-medium tracking-normal opacity-80">
                    {inHand.tagline}
                  </span>
                </>
              ) : (
                // Lined up, the keys stand where the words are.
                !tidy && hint
              )}
            </p>
          )}

          <div className={physics ? '' : 'relative flex flex-wrap gap-3'}>
            {projects.map((p) => (
              <button
                key={p.id}
                type="button"
                data-toy=""
                data-project={p.id}
                data-vt-logo={p.id}
                data-cursor="Throw me"
                aria-label={`${p.name}: open the project`}
                onClick={(e) => {
                  // Taps and clicks are handled by the physics; this is for keyboards.
                  if (physics && e.detail !== 0) return;
                  const r = e.currentTarget.getBoundingClientRect();
                  onOpen(p, r.left + r.width / 2, r.top + r.height / 2);
                }}
                className={`toy ${physics ? 'toy-loose' : ''} h-[72px] w-[72px] sm:h-[96px] sm:w-[96px] lg:h-[122px] lg:w-[122px]`}
              >
                <Mark project={p} />
              </button>
            ))}
            {WORDS.map((w) => (
              <span
                key={w.word}
                data-toy=""
                aria-hidden="true"
                className={`toy ${physics ? 'toy-loose' : ''} h-[42px] sm:h-[54px] lg:h-[66px]`}
              >
                <span className="cap cap-word" style={{ '--face': w.face, '--side': w.side, color: w.ink } as CSSProperties}>
                  <span className="cap-face px-4 font-display text-[16px] font-bold sm:px-6 sm:text-[21px] lg:text-[24px]">{w.word}</span>
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {physics && (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:max-w-md">
          <button
            type="button"
            onClick={() => {
              askMotion();
              api.current?.shake();
            }}
            className="btn-solid min-h-[2.9rem] gap-2 px-2 text-[15px]"
          >
            <Vibrate className="h-4 w-4 shrink-0" /> Shake
          </button>
          <button
            type="button"
            onClick={() => (tidy ? api.current?.drop() : api.current?.tidy())}
            className="btn-ghost min-h-[2.9rem] gap-2 px-2 text-[15px]"
          >
            {tidy ? <ArrowDownToLine className="h-4 w-4 shrink-0" /> : <Grid3x3 className="h-4 w-4 shrink-0" />}
            {tidy ? 'Drop them' : 'Line them up'}
          </button>
        </div>
      )}
    </div>
  );
}

/** iPhones and iPads: the tilt sensor needs a tap and a yes before a page may read it. */
function motionNeedsPermission(): boolean {
  if (typeof window === 'undefined') return false;
  const DOE = window.DeviceOrientationEvent as unknown as { requestPermission?: unknown } | undefined;
  return typeof DOE?.requestPermission === 'function';
}
