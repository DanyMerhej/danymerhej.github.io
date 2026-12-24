import type { Project } from '../data/site';
import { LinkIcon } from './LinkIcon';

/** A product's social pages, side by side, each a button with its name. */
export function SocialRow({ project, className }: { project: Project; className?: string }) {
  const social = project.links.filter((l) => l.kind === 'social');
  if (!social.length) return null;
  return (
    <div className={className}>
      <p className="text-[15px] font-semibold">Follow {project.name}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {social.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${project.name} on ${l.label}`}
              className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-full bg-fg/10 px-4 text-[15px] font-semibold transition-colors hover:bg-fg/20"
            >
              <LinkIcon link={l} className="h-[18px] w-[18px]" />
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
