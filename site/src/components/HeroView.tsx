import { ArrowDown, ArrowRight, CarFront, Rocket, ShoppingBag } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { CSSProperties, MouseEvent, Ref } from 'react';
import type { HeroKey } from '../data/site';
import { heroKeys, profile, projects } from '../data/site';
import { WhatsAppIcon } from './Icons';

const ICONS: Record<string, LucideIcon> = {
  rentyy: CarFront,
  stackup: Rocket,
  stores: ShoppingBag,
};

/** Beityy's mark: the roof, the house and the light that is always on. */
function BeityyMark() {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
      <circle className="pad-lamp" cx="32" cy="35" r="15" fill="#72E4F7" stroke="none" />
      <path d="M8 27 32 9l24 18" />
      <path d="M15 38v9a8 8 0 0 0 8 8h18a8 8 0 0 0 8-8v-9" />
      <circle cx="32" cy="35" r="5" fill="#72E4F7" stroke="none" />
    </svg>
  );
}

/** Splittyy's mark: two people, two Ys, one high five. */
function SplittyyMark() {
  return (
    <svg viewBox="90 90 844 844" fill="none" strokeWidth="126" strokeLinecap="round">
      <path d="M168 350 340 588 512 350M340 588V776" stroke="currentColor" />
      <circle cx="340" cy="284" r="87" fill="currentColor" />
      <path d="M512 350 684 588 856 350M684 588V776" stroke="#FFF" />
      <circle cx="684" cy="284" r="87" fill="#FFF" />
      <path d="M512 458 460.9 386.9A63 63 0 1 1 563.1 386.9Z" fill="#FF6B6B" />
    </svg>
  );
}

/** A round table seen from above; the lit seat is Eventyy's amber. */
function EventyyMark() {
  return (
    <svg viewBox="6 6 52 52" fill="none">
      <circle cx="32" cy="32" r="11.1" fill="currentColor" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = ((i * 45 + 22.5) * Math.PI) / 180;
        return (
          <circle
            key={i}
            cx={(32 + 21.73 * Math.sin(a)).toFixed(2)}
            cy={(32 - 21.73 * Math.cos(a)).toFixed(2)}
            r="5.14"
            fill={i === 0 ? '#FFB938' : 'currentColor'}
          />
        );
      })}
    </svg>
  );
}

/** Salonyy's mark: a salon mirror with an S running through it. */
function SalonyyMark() {
  return (
    <svg viewBox="62 62 388 388" fill="none">
      <clipPath id="mirror">
        <path d="M116 216a140 140 0 0 1 280 0v140a80 80 0 0 1-80 80H196a80 80 0 0 1-80-80Z" />
      </clipPath>
      <g clipPath="url(#mirror)">
        <path d="M116 76h280v360H116Z" fill="currentColor" />
        <path d="M440 236C380 132 176 128 180 214C184 284 328 238 332 310C336 392 160 398 72 284V470H440Z" fill="#F2416B" />
        <path d="M440 236C380 132 176 128 180 214C184 284 328 238 332 310C336 392 160 398 72 284" stroke="var(--cap)" strokeWidth="28" />
      </g>
    </svg>
  );
}

function KeyFace({ k }: { k: HeroKey }) {
  if (k.id === 'beityy') return <BeityyMark />;
  if (k.id === 'splittyy') return <SplittyyMark />;
  if (k.id === 'eventyy') return <EventyyMark />;
  if (k.id === 'salonyy') return <SalonyyMark />;
  const Icon = ICONS[k.id];
  return Icon ? <Icon strokeWidth={2} /> : <span className="display">{k.name}</span>;
}

/**
 * The opening screen, as pure markup: the same component is rendered into
 * index.html by the build (vite.config.ts), so the name and the keypad are on
 * screen before any script has arrived, and by React once it has. Nothing in
 * here may touch the browser.
 *
 * `age` is how long the prerendered copy had been showing when React took
 * over. The keys' entrance starts that far in, so it carries on instead of
 * playing twice.
 */
export function HeroView({
  sectionRef,
  active = 0,
  age = 0,
  onPress,
  onGo,
  onHold,
}: {
  sectionRef?: Ref<HTMLElement>;
  active?: number;
  age?: number;
  onPress?: (i: number) => void;
  onGo?: (e: MouseEvent, id: string) => void;
  onHold?: () => void;
}) {
  const on = heroKeys[active];
  const live = projects.filter((p) => p.status === 'live').length;

  return (
    <section id="top" ref={sectionRef} className="relative isolate overflow-hidden">
      <div className="gutter relative z-[2] grid min-h-[100svh] grid-cols-1 content-center pb-32 pt-[4.7rem] lg:pt-20 lg:grid-cols-[1.08fr_1fr] lg:gap-x-8 lg:pb-24">
        <div className="lg:col-start-1 lg:self-end">
          <h1 className="display text-[min(27vw,15.5svh)] !leading-[0.86] lg:text-[min(13.4vw,22svh,16rem)]">
            <span className="block">{profile.first}</span> <span className="block">{profile.last}</span>
          </h1>

          <p className="display mt-5 whitespace-nowrap text-[clamp(1.45rem,7.7vw,3rem)] font-semibold !leading-tight lg:text-[clamp(2.2rem,3.4vw,3.3rem)]">
            I build{' '}
            <span key={on.id} className="hero-word" style={{ background: on.cap, color: on.ink }}>
              {on.what}
            </span>
          </p>

          <a
            href={`#${on.to}`}
            onClick={(e) => onGo?.(e, on.to)}
            onPointerEnter={onHold}
            onFocus={onHold}
            className="group mt-3 inline-flex min-h-[2.75rem] max-w-full items-center gap-2 text-[15px] font-medium sm:text-[17px]"
          >
            <span className="truncate">
              <strong className="font-bold">{on.name}</strong>
              <span className="text-fg/75">, {on.line}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-2 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-center">
          <div className="pad" role="group" aria-label="What I build, one key each">
            <div className="pad-plane">
              <ul>
                {heroKeys.map((k, i) => (
                  <li
                    key={k.id}
                    className="pad-slot"
                    data-on={i === active ? '' : undefined}
                    style={
                      {
                        '--c': k.at[0],
                        '--r': k.at[1],
                        '--w': k.span?.[0] ?? 1,
                        '--h': k.span?.[1] ?? 1,
                        '--cap': k.cap,
                        '--side': k.side,
                        '--ink': k.ink,
                        '--glow': k.glow ?? k.cap,
                        '--d': `${(0.12 + i * 0.07 - age).toFixed(3)}s`,
                        // Nearest the viewer on top: rows further down, then columns further left.
                        zIndex: (k.at[1] + (k.span?.[1] ?? 1)) * 10 - k.at[0],
                      } as CSSProperties
                    }
                  >
                    <button
                      type="button"
                      className="pad-key"
                      aria-pressed={i === active}
                      aria-label={`${k.name}: ${k.what}`}
                      onClick={() => onPress?.(i)}
                    >
                      <KeyFace k={k} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:col-start-1 lg:gap-6 lg:self-start lg:pt-5">
          <div className="order-1 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap lg:order-2">
            <a href="#products" onClick={(e) => onGo?.(e, 'products')} className="btn-solid gap-2 px-3 sm:px-7" data-cursor="Go">
              See my work
              <ArrowDown className="h-4 w-4 shrink-0" />
            </a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer noopener" className="btn-whatsapp gap-2 px-3 sm:px-7">
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              WhatsApp
            </a>
          </div>
          <div className="order-2 lg:order-1">
            <p className="pretty max-w-[38rem] text-[1.08rem] leading-[1.55] text-fg/80 sm:text-[1.2rem] sm:leading-[1.5]">
              {profile.hero} {profile.heroSub}
            </p>
            <p className="mt-2 text-[15px] font-medium text-fg/70">
              {projects.length} things built, {live} of them live right now.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
