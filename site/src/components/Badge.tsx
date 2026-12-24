import type { CSSProperties } from 'react';
import type { Project } from '../data/site';

/** A word on a key in the project's own colour, such as "Opening soon". Fills the height it is given. */
export function Badge({ project }: { project: Project }) {
  const face = project.hues[0];
  return (
    <span
      className="cap cap-word"
      style={{ '--face': face, '--side': `color-mix(in srgb, ${face}, #000 45%)`, color: '#fff' } as CSSProperties}
    >
      <span className="cap-face px-[1em] font-display text-[1.02rem] font-bold">{project.badge}</span>
    </span>
  );
}
