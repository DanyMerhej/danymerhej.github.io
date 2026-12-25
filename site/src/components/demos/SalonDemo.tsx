import { AnimatePresence, motion } from 'framer-motion';
import { Banknote, Check, ChevronLeft, CreditCard, Landmark, Plus, RotateCcw, Smartphone, X } from 'lucide-react';
import { useState } from 'react';
import type { ReactNode } from 'react';

type StaffId = 'ava' | 'isabella';
/** due: booked. chair: being served. pay: finished, still to pay. */
type Stage = 'due' | 'chair' | 'pay';

// Salonyy gives everyone on the team a colour, wherever their visits show.
const STAFF: Record<StaffId, { name: string; colour: string }> = {
  ava: { name: 'Ava', colour: '#B8611A' },
  isabella: { name: 'Isabella', colour: '#1F7C72' },
};

const SERVICES: { name: string; who: StaffId; price: number; mins: number }[] = [
  { name: 'Gel polish', who: 'ava', price: 45, mins: 45 },
  { name: 'Classic manicure', who: 'ava', price: 35, mins: 45 },
  { name: 'Signature facial', who: 'isabella', price: 80, mins: 60 },
  { name: 'Lash lift', who: 'isabella', price: 60, mins: 60 },
];

/** Everyone in here is made up. */
const CLIENTS = ['Zoe Carter', 'Mila Haddad', 'Chloe Reed'];

interface Visit {
  client: string;
  /** Minutes since midnight. */
  at: number;
  service: number;
  stage: Stage;
  late?: boolean;
  asked?: boolean;
}

const START: Visit[] = [
  { client: 'Emma Thompson', at: 600, service: 0, stage: 'due', late: true },
  { client: 'Harper Wilson', at: 615, service: 3, stage: 'chair' },
  { client: 'Ella Martin', at: 930, service: 2, stage: 'due', asked: true },
  { client: 'Grace Hall', at: 960, service: 1, stage: 'due' },
];

/** What the booking sheet offers, before the busy times are taken out. */
const SLOTS = [690, 720, 750, 780, 810, 840, 870, 900, 930, 960, 990, 1020];
const WAYS = [
  { name: 'Cash', Icon: Banknote },
  { name: 'Card', Icon: CreditCard },
  { name: 'Bank transfer', Icon: Landmark },
  { name: 'Wallet', Icon: Smartphone },
];
const PACK = 5;

const clock = (m: number) => `${((Math.floor(m / 60) + 11) % 12) + 1}:${String(m % 60).padStart(2, '0')}`;
const half = (m: number) => (m < 720 ? 'AM' : 'PM');
const first = (name: string) => name.split(' ')[0];
const initials = (name: string) => name.split(' ').map((w) => w[0]).join('');

const plum = 'flex h-11 items-center justify-center gap-1.5 rounded-xl bg-[#4B1139] px-3 text-[12.5px] font-bold text-white transition-transform active:scale-95';
const pink = 'flex h-11 w-full items-center justify-center rounded-xl bg-[#FFD3DB] text-[13px] font-bold text-[#4B1139] transition-transform active:scale-[0.98]';

/** The one card that asks for something: late, in the chair, or ready to pay. */
function NowCard({ visit, onNext, onMiss }: { visit: Visit; onNext: () => void; onMiss: () => void }) {
  const s = SERVICES[visit.service];
  const dark = visit.stage !== 'due';
  return (
    <motion.li
      layout="position"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.25 }}
      className={`rounded-2xl p-3 transition-colors duration-300 ${dark ? 'bg-[#4B1139] text-white' : 'bg-white'}`}
    >
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-8 shrink-0 items-center justify-center rounded-[0.8rem] bg-[#FFD3DB] text-[11px] font-bold text-[#4B1139]">
          {initials(visit.client)}
        </span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className={`block text-[10.5px] font-semibold ${dark ? 'text-[#EBCBDD]' : visit.late ? 'text-[#985200]' : 'text-[#74606C]'}`}>
            {visit.stage === 'chair' ? 'In the chair' : visit.stage === 'pay' ? 'Finished' : visit.late ? '25 min late' : `Next, at ${clock(visit.at)}`}
          </span>
          <span className="block truncate text-[14px] font-bold">{visit.client}</span>
          <span className={`block truncate text-[10.5px] ${dark ? 'text-[#EBCBDD]' : 'text-[#74606C]'}`}>
            {s.name} with {STAFF[s.who].name}
          </span>
        </span>
      </div>
      <div className="mt-2.5 flex gap-1.5">
        {dark ? (
          <button type="button" onClick={onNext} className={pink}>
            {visit.stage === 'chair' ? 'Finish the visit' : `Take payment, $${s.price}`}
          </button>
        ) : (
          <>
            <button type="button" onClick={onNext} className={`${plum} flex-1`}>
              {first(visit.client)} is here
            </button>
            <button
              type="button"
              onClick={onMiss}
              className="h-11 flex-1 rounded-xl bg-[#F0EAEE] text-[12.5px] font-bold transition-transform active:scale-95"
            >
              Didn’t come
            </button>
          </>
        )}
      </div>
    </motion.li>
  );
}

/** A sheet from the bottom of the phone, as the app opens them. */
function Sheet({ label, title, onClose, onBack, children }: { label: string; title: string; onClose: () => void; onBack?: () => void; children: ReactNode }) {
  return (
    <motion.div
      className="absolute inset-0 z-10 flex flex-col justify-end bg-[#2A1022]/50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        role="group"
        aria-label={label}
        className="rounded-t-3xl bg-[#F7F4F6] px-3.5 pb-5 pt-3"
        initial={{ y: 60 }}
        animate={{ y: 0 }}
        exit={{ y: 60 }}
        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
      >
        <div className="mb-2 flex items-center justify-between">
          {onBack ? (
            <button type="button" onClick={onBack} aria-label="Back" className="flex h-10 w-10 items-center justify-center rounded-xl bg-white">
              <ChevronLeft className="h-4 w-4" />
            </button>
          ) : (
            <span className="w-10" />
          )}
          <p className="text-[14px] font-bold">{title}</p>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-10 w-10 items-center justify-center rounded-xl bg-white">
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
}

/** One visit or a package, then how. */
function PaySheet({ visit, onClose, onPaid }: { visit: Visit; onClose: () => void; onPaid: (amount: number, line: string) => void }) {
  const [pack, setPack] = useState(false);
  const s = SERVICES[visit.service];
  const amount = pack ? s.price * (PACK - 1) : s.price;
  const options = [
    { pack: false, name: 'This visit', note: s.name, price: s.price },
    { pack: true, name: `A package of ${PACK}`, note: `${PACK - 1} for next time`, price: s.price * (PACK - 1) },
  ];
  return (
    <Sheet label="Take the payment" title={first(visit.client)} onClose={onClose}>
      <div className="space-y-1.5">
        {options.map((o) => {
          const on = o.pack === pack;
          return (
            <button
              key={o.name}
              type="button"
              aria-pressed={on}
              onClick={() => setPack(o.pack)}
              className={`flex h-[52px] w-full items-center gap-2.5 rounded-xl border-[1.5px] px-3 text-left ${on ? 'border-[#4B1139] bg-white' : 'border-transparent bg-[#EDE6EB]'}`}
            >
              <span className={`flex h-[18px] w-[18px] items-center justify-center rounded-full border-[1.5px] border-[#4B1139] ${on ? 'bg-[#4B1139] text-white' : ''}`}>
                {on && <Check className="h-3 w-3" strokeWidth={3} />}
              </span>
              <span className="min-w-0 flex-1 text-[12.5px] font-bold leading-tight">
                {o.name}
                <span className="block text-[10.5px] font-medium text-[#74606C]">{o.note}</span>
              </span>
              <span className="text-[13px] font-bold tabular-nums">${o.price}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-3 flex items-baseline justify-between px-1" aria-live="polite">
        <span className="text-[12px] font-semibold">To pay</span>
        <span className="text-[26px] font-extrabold leading-none tracking-tight tabular-nums">${amount}</span>
      </p>
      <div className="mt-3 grid grid-cols-2 gap-1.5">
        {WAYS.map(({ name, Icon }) => (
          <button
            key={name}
            type="button"
            onClick={() =>
              onPaid(
                amount,
                pack ? `${first(visit.client)} has ${PACK - 1} more visits, already paid.` : `Paid by ${name.toLowerCase()}. See you soon, ${first(visit.client)}.`,
              )
            }
            className="flex h-[54px] flex-col items-center justify-center gap-1 rounded-xl bg-[#FFE1E7] text-[11.5px] font-bold text-[#4B1139] transition-transform active:scale-95"
          >
            <Icon className="h-4 w-4" /> {name}
          </button>
        ))}
      </div>
    </Sheet>
  );
}

/** Who, what, when. Times that would clash are simply not there. */
function BookSheet({ visits, onClose, onBook }: { visits: Visit[]; onClose: () => void; onBook: (v: Visit) => void }) {
  const [client, setClient] = useState<string | null>(null);
  const [service, setService] = useState<number | null>(null);
  const step = client === null ? 0 : service === null ? 1 : 2;
  const s = service === null ? null : SERVICES[service];
  const free = s
    ? SLOTS.filter((t) =>
        visits.every((v) => {
          const o = SERVICES[v.service];
          return o.who !== s.who || t + s.mins <= v.at || t >= v.at + o.mins;
        }),
      )
    : [];
  const row = 'flex h-12 w-full items-center gap-2.5 rounded-xl bg-white px-3 text-left text-[12.5px] font-bold transition-transform active:scale-[0.98]';

  return (
    <Sheet
      label="New booking"
      title={['Who?', 'What?', 'When?'][step]}
      onClose={onClose}
      onBack={step === 0 ? undefined : () => (step === 1 ? setClient(null) : setService(null))}
    >
      <div className="mb-3 flex gap-1.5" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} className={`h-[3px] flex-1 rounded-full transition-colors duration-300 ${i <= step ? 'bg-[#4B1139]' : 'bg-[#DDD2DA]'}`} />
        ))}
      </div>
      <div className="min-h-[212px]">
        {step === 0 && (
          <div className="space-y-1.5">
            {CLIENTS.filter((c) => !visits.some((v) => v.client === c)).map((c) => (
              <button key={c} type="button" onClick={() => setClient(c)} className={row}>
                <span className="flex h-8 w-7 items-center justify-center rounded-lg bg-[#FFD3DB] text-[10px] text-[#4B1139]">{initials(c)}</span>
                {c}
              </button>
            ))}
          </div>
        )}
        {step === 1 && (
          <div className="space-y-1.5">
            {SERVICES.map((x, i) => (
              <button key={x.name} type="button" onClick={() => setService(i)} className={row}>
                <span className="h-7 w-[3px] rounded-full" style={{ background: STAFF[x.who].colour }} />
                <span className="min-w-0 flex-1 leading-tight">
                  {x.name}
                  <span className="block text-[10.5px] font-medium text-[#74606C]">with {STAFF[x.who].name}</span>
                </span>
                <span className="tabular-nums">${x.price}</span>
              </button>
            ))}
          </div>
        )}
        {step === 2 && s && client !== null && service !== null && (
          <>
            <p className="mb-2 px-1 text-[11px] text-[#74606C]">When {STAFF[s.who].name} is free today</p>
            <div className="grid grid-cols-3 gap-1.5">
              {free.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => onBook({ client, service, at: t, stage: 'due' })}
                  className="h-11 rounded-xl bg-white text-[13px] font-bold tabular-nums transition-[background-color,transform] hover:bg-[#FFE1E7] active:scale-95"
                >
                  {clock(t)}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </Sheet>
  );
}

/**
 * Salonyy in miniature, on its Today screen: say who is here, finish the
 * visit, take the payment, and book somebody new in three taps.
 */
export function SalonDemo() {
  const [visits, setVisits] = useState(START);
  const [paying, setPaying] = useState<string | null>(null);
  const [booking, setBooking] = useState(false);
  const [taken, setTaken] = useState(0);
  const [note, setNote] = useState<string | null>(null);

  const due = visits.filter((v) => v.stage === 'due' && !v.late);
  // With nobody late or in the chair, the next visit is the one that asks.
  const busy = visits.filter((v) => v.stage !== 'due' || v.late);
  const now = busy.length ? busy : due.slice(0, 1);
  const next = busy.length ? due : due.slice(1);
  const payer = visits.find((v) => v.client === paying);
  const sheet = payer !== undefined || booking;

  const change = (client: string, to: Partial<Visit>) => setVisits((l) => l.map((v) => (v.client === client ? { ...v, ...to } : v)));
  const drop = (client: string) => setVisits((l) => l.filter((v) => v.client !== client));

  const onNext = (v: Visit) => {
    setNote(null);
    if (v.stage === 'due') change(v.client, { stage: 'chair', late: false, asked: false });
    else if (v.stage === 'chair') change(v.client, { stage: 'pay' });
    else setPaying(v.client);
  };

  const again = () => {
    setVisits(START);
    setTaken(0);
    setNote(null);
  };

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[#F7F4F6] pt-10 font-sans text-[#2A1022]">
      <div className="flex min-h-0 flex-1 flex-col" {...(sheet ? { inert: '' } : {})}>
        <div className="flex items-center justify-between px-4">
          <div>
            <p className="text-[19px] font-extrabold leading-tight tracking-tight">Friday</p>
            <p className="text-[11px] text-[#74606C]">{visits.length === 0 ? 'Nobody left to see' : `${visits.length} still to see`}</p>
          </div>
          {visits.length > 0 && CLIENTS.some((c) => !visits.some((v) => v.client === c)) && (
            <button type="button" onClick={() => setBooking(true)} className={plum}>
              <Plus className="h-4 w-4" /> New
            </button>
          )}
        </div>

        <div className="no-bar mt-3 min-h-0 flex-1 overflow-y-auto px-3 pb-3">
          <ul className="space-y-2">
            <AnimatePresence initial={false} mode="popLayout">
              {now.map((v) => (
                <NowCard
                  key={v.client}
                  visit={v}
                  onNext={() => onNext(v)}
                  onMiss={() => {
                    drop(v.client);
                    setNote(`${first(v.client)} didn’t come. ${STAFF[SERVICES[v.service].who].name} is free ${v.late ? 'now' : `at ${clock(v.at)}`}.`);
                  }}
                />
              ))}
            </AnimatePresence>
          </ul>

          {next.length > 0 && (
            <>
              <p className="mb-1.5 mt-3 px-1 text-[13px] font-bold">Next</p>
              <ul className="rounded-2xl bg-white px-3">
                {next.map((v) => {
                  const s = SERVICES[v.service];
                  return (
                    <li key={v.client} className="flex h-[52px] items-center gap-2.5 border-b border-[#F0EAEE] last:border-0">
                      <span className="w-9 text-center text-[12.5px] font-bold leading-tight tabular-nums">
                        {clock(v.at)}
                        <span className="block text-[9.5px] font-medium text-[#74606C]">{half(v.at)}</span>
                      </span>
                      <span className="h-8 w-[3px] shrink-0 rounded-full" style={{ background: STAFF[s.who].colour }} />
                      <span className="min-w-0 flex-1 text-[12.5px] font-bold leading-tight">
                        <span className="block truncate">{v.client}</span>
                        <span className="block truncate text-[10.5px] font-medium text-[#74606C]">{s.name}</span>
                      </span>
                      {v.asked ? (
                        <button
                          type="button"
                          onClick={() => {
                            change(v.client, { asked: false });
                            setNote(`${first(v.client)} is confirmed for ${clock(v.at)}.`);
                          }}
                          aria-label={`Confirm ${v.client}`}
                          className="h-10 rounded-xl bg-[#FFE1E7] px-2.5 text-[11.5px] font-bold text-[#4B1139] transition-transform active:scale-95"
                        >
                          Confirm
                        </button>
                      ) : (
                        <span className="text-[12px] tabular-nums text-[#74606C]">${s.price}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </>
          )}

          {visits.length === 0 && (
            <div className="flex flex-col items-center px-4 pt-16 text-center">
              <span className="flex h-16 w-14 items-center justify-center rounded-[1.75rem_1.75rem_1rem_1rem] bg-[#F2416B] text-[#2A0A20]">
                <Check className="h-7 w-7" strokeWidth={3} />
              </span>
              <p className="mt-4 text-[20px] font-extrabold tracking-tight">That’s the day done</p>
              <button type="button" onClick={again} className={`${plum} mt-5 px-5`}>
                <RotateCcw className="h-4 w-4" /> Open again
              </button>
            </div>
          )}
        </div>

        <div className="border-t border-[#EADFE6] bg-white px-4 pb-5 pt-3">
          <p className="flex items-baseline justify-between">
            <span className="text-[11.5px] text-[#74606C]">Taken today</span>
            <motion.span
              key={taken}
              initial={taken ? { scale: 1.35 } : false}
              animate={{ scale: 1 }}
              className="origin-right text-[18px] font-extrabold leading-none tabular-nums"
            >
              ${taken}
            </motion.span>
          </p>
          <p role="status" className="mt-1.5 min-h-[1rem] text-[11px] font-semibold leading-4 text-[#8A1F43]">
            {note}
          </p>
        </div>
      </div>

      <AnimatePresence>
        {payer && (
          <PaySheet
            key="pay"
            visit={payer}
            onClose={() => setPaying(null)}
            onPaid={(amount, line) => {
              drop(payer.client);
              setPaying(null);
              setTaken((t) => t + amount);
              setNote(line);
            }}
          />
        )}
        {booking && (
          <BookSheet
            key="book"
            visits={visits}
            onClose={() => setBooking(false)}
            onBook={(v) => {
              setVisits((l) => [...l, v].sort((a, b) => a.at - b.at));
              setBooking(false);
              setNote(`Booked: ${first(v.client)}, today at ${clock(v.at)}.`);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
