import { beityyFace } from '../data/beityy-face';

/**
 * Beityy's face, which is also its logo: a glossy ball at dusk with two lit
 * windows for eyes. One file serves the keypad, the mini demo and the share
 * image. The eyes carry `orb-eye`, so they blink where the page lets them.
 */
export function BeityyFace({ className = '' }: { className?: string }) {
  return <span aria-hidden="true" className={`beityy-face ${className}`} dangerouslySetInnerHTML={{ __html: beityyFace }} />;
}
