import { animate, AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, RotateCcw, ScanLine } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

type PersonId = 'you' | 'sarah' | 'ahmad';
type Phase = 'receipt' | 'reading' | 'pick' | 'settle';

// Splittyy's own colours: a colour per person, wherever that person shows.
const PEOPLE: { id: PersonId; name: string; initials: string; colour: string; ink: string }[] = [
  { id: 'you', name: 'You', initials: 'YO', colour: '#0A6278', ink: '#FFFFFF' },
  { id: 'sarah', name: 'Sarah', initials: 'SK', colour: '#F2706F', ink: '#2B0A0A' },
  { id: 'ahmad', name: 'Ahmad', initials: 'AN', colour: '#F0A63A', ink: '#2B1A00' },
];
const FRIENDS = PEOPLE.slice(1);

/** Prices in cents, so the parts always add up to the bill. */
const ITEMS = [
  { id: 'hummus', name: 'Hummus', price: 850 },
  { id: 'fattoush', name: 'Fattoush', price: 800 },
  { id: 'taouk', name: 'Shish taouk', price: 1900 },
  { id: 'batata', name: 'Batata harra', price: 750 },
  { id: 'lemonade', name: 'Lemonade', price: 450 },
  { id: 'baklava', name: 'Baklava', price: 950 },
];
const SUBTOTAL = ITEMS.reduce((s, i) => s + i.price, 0);
/** Tax and tip together. */
const EXTRA = 0.15;
const TOTAL = Math.round(SUBTOTAL * (1 + EXTRA));

/** What the others tap on their own phones, and when. */
const THEIRS: { at: number; who: PersonId; item: string }[] = [
  { at: 700, who: 'sarah', item: 'taouk' },
  { at: 1500, who: 'ahmad', item: 'batata' },
  { at: 2400, who: 'ahmad', item: 'lemonade' },
  { at: 3300, who: 'sarah', item: 'fattoush' },
];

type Picks = Record<string, PersonId[]>;

const money = (cents: number) => (cents / 100).toFixed(2);

function partOf(who: PersonId, picks: Picks): number {
  const own = ITEMS.reduce((s, i) => {
    const had = picks[i.id] ?? [];
    return had.includes(who) ? s + i.price / had.length : s;
  }, 0);
  return Math.round(own * (1 + EXTRA));
}

/** A sum that runs to its new value. */
function Sum({ cents }: { cents: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const from = useRef(cents);
  const reduced = useReducedMotion();
  useEffect(() => {
    const c = animate(from.current, cents, {
      duration: reduced ? 0 : 0.5,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        from.current = v;
        if (ref.current) ref.current.textContent = money(v);
      },
    });
    return () => c.stop();
  }, [cents, reduced]);
  return <span ref={ref}>{money(from.current)}</span>;
}

function Face({ id, size = 28 }: { id: PersonId; size?: number }) {
  const p = PEOPLE.find((x) => x.id === id)!;
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full font-bold ring-2 ring-[#F5F8F9]"
      style={{ width: size, height: size, background: p.colour, color: p.ink, fontSize: size * 0.36 }}
    >
      {p.initials}
    </span>
  );
}

/** Splittyy's mark: two people, two Ys, one high five. */
function HighFive() {
  const y = (x: number) => `M${x - 172} 350 ${x} 588 ${x + 172} 350M${x} 588V776`;
  return (
    <svg viewBox="90 180 844 675" className="h-24 w-auto" fill="none" strokeWidth="126" strokeLinecap="round" aria-hidden="true">
      <motion.g initial={{ x: -120, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 15 }}>
        <path d={y(340)} stroke="#37D1E6" />
        <circle cx="340" cy="284" r="87" fill="#37D1E6" />
      </motion.g>
      <motion.g initial={{ x: 120, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 15 }}>
        <path d={y(684)} stroke="#FF6B6B" />
        <circle cx="684" cy="284" r="87" fill="#FF6B6B" />
      </motion.g>
      <motion.path
        d="M512 458 460.9 386.9A63 63 0 1 1 563.1 386.9Z"
        fill="#FFF0DC"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
      />
    </svg>
  );
}

const solid =
  'flex h-11 items-center justify-center gap-2 rounded-2xl bg-[#0A6278] text-[13px] font-bold text-white transition-transform active:scale-95 disabled:opacity-60';

/**
 * Splittyy in miniature: scan the receipt, tap what you had while the others
 * tap theirs, then settle up.
 */
export function SplitDemo() {
  const [phase, setPhase] = useState<Phase>('receipt');
  const [read, setRead] = useState(0);
  const [picks, setPicks] = useState<Picks>({});
  const [paid, setPaid] = useState<PersonId[]>([]);

  useEffect(() => {
    if (phase !== 'reading') return;
    const ids = ITEMS.map((_, i) => setTimeout(() => setRead(i + 1), 250 + i * 190));
    ids.push(setTimeout(() => setPhase('pick'), 250 + ITEMS.length * 190 + 350));
    return () => ids.forEach(clearTimeout);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'pick') return;
    const ids = THEIRS.map(({ at, who, item }) =>
      setTimeout(() => setPicks((p) => ({ ...p, [item]: [...(p[item] ?? []).filter((x) => x !== who), who] })), at),
    );
    return () => ids.forEach(clearTimeout);
  }, [phase]);

  const toggle = (id: string) =>
    setPicks((p) => {
      const had = p[id] ?? [];
      return { ...p, [id]: had.includes('you') ? had.filter((x) => x !== 'you') : ['you', ...had] };
    });

  const free = ITEMS.filter((i) => !picks[i.id]?.length);
  const sarah = partOf('sarah', picks);
  const ahmad = partOf('ahmad', picks);
  // Whatever is left of the bill after the others is yours, to the cent.
  const parts: Record<PersonId, number> = {
    sarah,
    ahmad,
    you: free.length ? partOf('you', picks) : TOTAL - sarah - ahmad,
  };
  const owed = FRIENDS.filter((f) => !paid.includes(f.id)).reduce((s, f) => s + parts[f.id], 0);

  /** Nobody took these: everyone shares them, as the app offers. */
  const finish = () => {
    setPicks((p) => {
      const all = { ...p };
      // Taps still on their way arrive first.
      for (const { who, item } of THEIRS) if (!all[item]?.includes(who)) all[item] = [...(all[item] ?? []), who];
      for (const i of ITEMS) if (!all[i.id]?.length) all[i.id] = PEOPLE.map((x) => x.id);
      return all;
    });
    setPhase('settle');
  };

  const again = () => {
    setPicks({});
    setPaid([]);
    setRead(0);
    setPhase('receipt');
  };

  return (
    <div className="flex h-full flex-col bg-[#F5F8F9] pt-9 font-sans text-[#0E2329]">
      <div className="flex items-center justify-between px-4">
        <div>
          <p className="text-[14px] font-extrabold tracking-tight">Zeytoun &amp; Sumac</p>
          <p className="text-[11px] text-[#566A71]">
            {phase === 'receipt' && 'A dinner for three'}
            {phase === 'reading' && `Reading the receipt, ${read} of ${ITEMS.length}`}
            {phase === 'pick' && (free.length ? `${free.length} ${free.length === 1 ? 'item' : 'items'} left to pick` : 'Everything is picked')}
            {phase === 'settle' && `You paid ${money(TOTAL)} USD`}
          </p>
        </div>
        <div className="flex -space-x-1" aria-hidden="true">
          {PEOPLE.map((p) => (
            <Face key={p.id} id={p.id} />
          ))}
        </div>
      </div>

      {(phase === 'receipt' || phase === 'reading') && (
        <div className="flex flex-1 flex-col justify-between px-4 pb-5 pt-5">
          <div className="relative m-auto w-[88%] overflow-hidden rounded-md bg-[#FFFDF7] px-4 py-5 font-mono text-[11px] shadow-[0_14px_30px_-16px_rgba(14,35,41,0.45)]">
            <p className="text-center font-semibold tracking-widest">ZEYTOUN &amp; SUMAC</p>
            <p className="mt-0.5 text-center text-[9.5px] text-black/60">TABLE 12</p>
            <ul className="mt-4 space-y-1">
              {ITEMS.map((it, i) => (
                <li
                  key={it.id}
                  className="flex justify-between rounded px-1.5 py-1 transition-colors duration-300"
                  style={{ background: read > i ? '#C9F1F7' : 'transparent' }}
                >
                  <span>{it.name.toUpperCase()}</span>
                  <span>{money(it.price)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-dashed border-black/25 px-1.5 pt-2.5">
              <p className="flex justify-between">
                <span>TAX AND TIP</span>
                <span>{money(TOTAL - SUBTOTAL)}</span>
              </p>
              <p className="mt-1 flex justify-between text-[12.5px] font-bold">
                <span>TOTAL USD</span>
                <span>{money(TOTAL)}</span>
              </p>
            </div>
            {phase === 'reading' && (
              // A full-height layer carrying a narrow band, moved by transform
              // (handed to the compositor) rather than by top.
              <motion.div
                className="pointer-events-none absolute inset-0"
                initial={{ transform: 'translateY(-25%)' }}
                animate={{ transform: 'translateY(100%)' }}
                transition={{ duration: 1.5, ease: 'easeInOut' }}
              >
                <div className="h-12 w-full" style={{ background: 'linear-gradient(to bottom, transparent, rgba(55,209,230,0.5), transparent)' }} />
              </motion.div>
            )}
          </div>
          <button type="button" onClick={() => setPhase('reading')} disabled={phase === 'reading'} className={solid}>
            <ScanLine className="h-4 w-4" /> {phase === 'reading' ? 'Reading…' : 'Scan the receipt'}
          </button>
        </div>
      )}

      {phase === 'pick' && (
        <>
          <p className="mt-4 px-4 text-[19px] font-extrabold tracking-tight">What did you have?</p>
          <ul className="mt-2.5 flex-1 space-y-1.5 px-3">
            {ITEMS.map((it) => {
              const had = picks[it.id] ?? [];
              const mine = had.includes('you');
              return (
                <li key={it.id}>
                  <button
                    type="button"
                    aria-pressed={mine}
                    onClick={() => toggle(it.id)}
                    className="flex h-11 w-full items-center gap-2.5 rounded-xl px-2.5 text-left text-[12.5px] font-semibold transition-[background-color,transform] duration-200 active:scale-[0.98]"
                    style={{ background: mine ? '#CDEBF1' : '#FFFFFF' }}
                  >
                    <span className="flex min-w-[26px] -space-x-2" aria-hidden="true">
                      {had.length === 0 && <span className="h-[24px] w-[24px] rounded-full border-2 border-dashed border-[#9FB1B7]" />}
                      <AnimatePresence initial={false}>
                        {had.map((who) => (
                          <motion.span
                            key={who}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                          >
                            <Face id={who} size={26} />
                          </motion.span>
                        ))}
                      </AnimatePresence>
                    </span>
                    <span className="min-w-0 flex-1 truncate">
                      {it.name}
                      {mine && had.length > 1 && (
                        <span className="block text-[10px] font-medium text-[#48606A]">Shared by {had.length}</span>
                      )}
                    </span>
                    <span className="tabular-nums">{money(mine ? it.price / had.length : it.price)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="rounded-t-3xl bg-white px-4 pb-5 pt-3.5 shadow-[0_-8px_24px_-14px_rgba(14,35,41,0.35)]">
            <div className="flex h-1.5 gap-0.5 overflow-hidden rounded-full bg-[#E3EAEC]" aria-hidden="true">
              {PEOPLE.map((p) => (
                <span
                  key={p.id}
                  className="h-full origin-left rounded-full transition-[flex-basis] duration-500"
                  style={{ background: p.colour, flexBasis: `${(parts[p.id] / TOTAL) * 100}%` }}
                />
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <div>
                <p className="text-[20px] font-extrabold leading-none tabular-nums">
                  <Sum cents={parts.you} /> <span className="text-[10.5px] font-semibold text-[#566A71]">USD</span>
                </p>
                <p className="mt-1 text-[10.5px] text-[#566A71]">With tax and tip</p>
              </div>
              <button type="button" onClick={finish} className={`${solid} px-3.5`}>
                That’s all I had
              </button>
            </div>
          </div>
        </>
      )}

      {phase === 'settle' && (
        <div className="flex flex-1 flex-col px-4 pb-5 pt-5">
          {owed > 0 ? (
            <>
              <p className="text-[12px] text-[#566A71]">You get back</p>
              <p className="text-[34px] font-extrabold leading-tight tracking-tight tabular-nums text-[#13795B]" aria-live="polite">
                <Sum cents={owed} /> <span className="text-[13px] font-semibold text-[#566A71]">USD</span>
              </p>
            </>
          ) : (
            <div className="flex flex-col items-center pt-1" role="status">
              <HighFive />
              <p className="mt-3 text-[20px] font-extrabold tracking-tight">All square</p>
            </div>
          )}
          <ul className="mt-5 space-y-2">
            {PEOPLE.map((p) => {
              const done = p.id === 'you' || paid.includes(p.id);
              return (
                <li key={p.id} className="flex h-[54px] items-center gap-2.5 rounded-2xl bg-white px-3">
                  <Face id={p.id} size={32} />
                  <span className="min-w-0 flex-1 text-[13px] font-bold">
                    {p.name}
                    <span className="block text-[11px] font-medium tabular-nums text-[#566A71]">
                      {p.id === 'you' ? `Your part ${money(parts.you)}` : done ? `Paid you ${money(parts[p.id])}` : `Owes you ${money(parts[p.id])}`}
                    </span>
                  </span>
                  {done ? (
                    <Check className="h-4 w-4 text-[#13795B]" aria-hidden="true" />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPaid((x) => [...x, p.id])}
                      aria-label={`Settle with ${p.name}`}
                      className="h-10 rounded-full bg-[#D9F0F5] px-4 text-[12px] font-bold text-[#0A4F61] transition-transform active:scale-95"
                    >
                      Settle
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
          <button type="button" onClick={again} className={`${solid} mt-auto`}>
            <RotateCcw className="h-4 w-4" /> Split another
          </button>
        </div>
      )}
    </div>
  );
}
