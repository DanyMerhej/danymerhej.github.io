import { useCallback, useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { heroKeys, worlds } from '../data/site';
import { useOnScreen, useWorld } from '../lib/hooks';
import { scrollToId } from '../lib/smooth';
import { HeroView } from './HeroView';

/** How long each key stays down while the keypad plays by itself. */
const BEAT = 2600;
/** A tap this soon after the keypad changed the link was meant for the one before. */
const REACTION = 450;

// Set by the prerendered page the moment it is on screen (vite.config.ts).
const shownAt = (window as unknown as { __shown?: number }).__shown;

/**
 * The opening screen: the name, and a keypad with one key for each thing I
 * build. Press a key and the sentence finishes itself.
 *
 * Left alone, the keypad types one lap by itself, so nobody has to guess that
 * it moves, then rests on Beityy for good. The first press by hand ends the lap.
 * Between key presses nothing runs: no canvas, no loop, no scroll listener.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useWorld(ref, 'top', worlds.studio);

  const [age] = useState(() => (shownAt === undefined ? 0 : (performance.now() - shownAt) / 1000));
  const [active, setActive] = useState(0);
  const [mine, setMine] = useState(false);
  const steps = useRef(0);
  const turned = useRef({ at: 0, from: '' });
  const onScreen = useOnScreen(ref, '-40% 0px');

  useEffect(() => {
    if (mine || !onScreen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      if (document.hidden) return;
      turned.current = { at: performance.now(), from: heroKeys[steps.current % heroKeys.length].to };
      steps.current += 1;
      setActive(steps.current % heroKeys.length);
      if (steps.current >= heroKeys.length) setMine(true);
    }, BEAT);
    return () => clearInterval(id);
  }, [mine, onScreen]);

  const press = useCallback((i: number) => {
    setMine(true);
    setActive(i);
    // A real key can be felt. Phones that cannot do this ignore it.
    navigator.vibrate?.(12);
  }, []);

  // Reaching for the link ends the lap, so it cannot change under the pointer.
  const hold = useCallback(() => setMine(true), []);

  const go = useCallback((e: MouseEvent, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const { at, from } = turned.current;
    const late = id !== 'products' && from && performance.now() - at < REACTION;
    turned.current = { at: 0, from: '' };
    scrollToId(late ? from : id);
  }, []);

  return <HeroView sectionRef={ref} active={active} age={age} onPress={press} onGo={go} onHold={hold} />;
}
