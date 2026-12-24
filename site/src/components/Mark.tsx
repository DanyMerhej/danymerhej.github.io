import type { CSSProperties } from 'react';
import type { Project } from '../data/site';

/**
 * A project's mark on its own key, seen from straight above: the sides show as a
 * rim round the face. The same keys stand on the opening screen's keypad, lie in
 * the toy box and head every project page (index.css, .cap).
 *
 * Fills its parent, which sets the size.
 */
export function Mark({ project, lazy = true, size = 160 }: { project: Project; lazy?: boolean; size?: number }) {
  return (
    <span className="cap" style={{ '--face': project.cap.face, '--side': project.cap.side } as CSSProperties}>
      <span className="cap-face">
        <img
          src={project.logo}
          alt=""
          width={size}
          height={size}
          loading={lazy ? 'lazy' : undefined}
          decoding="async"
          draggable={false}
          className="pointer-events-none h-full w-full object-contain p-[9%]"
        />
      </span>
    </span>
  );
}
