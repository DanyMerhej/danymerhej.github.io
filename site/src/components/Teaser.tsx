import type { CSSProperties } from 'react';
import type { Project } from '../data/site';
import { Badge } from './Badge';
import { Mark } from './Mark';

/** For a project with no pictures to show yet: its key, and one that says so. No screens, no promises. */
export function Teaser({ project, className }: { project: Project; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`${project.name}, ${project.badge?.toLowerCase()}`}
      className={`relative flex flex-col items-center justify-center gap-[6%] overflow-hidden [container-type:size] ${className ?? ''}`}
      style={
        {
          background: `radial-gradient(90% 90% at 50% 20%, #fff, color-mix(in srgb, ${project.world.bg}, ${project.hues[1]} 26%))`,
        } as CSSProperties
      }
    >
      <span className="block aspect-square w-[min(58cqw,52cqh)] rotate-[-7deg]">
        <Mark project={project} size={320} />
      </span>
      <span className="block h-[clamp(2.75rem,13cqh,4rem)] rotate-[4deg]">
        <Badge project={project} />
      </span>
    </div>
  );
}
