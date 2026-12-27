import { AnimatePresence, motion } from 'framer-motion';
import { Check, Moon, RotateCcw, Sun } from 'lucide-react';
import { useState } from 'react';

type Food = 'patty' | 'cheese' | 'lettuce' | 'tomato' | 'onion' | 'bun';
type Part = 'work' | 'evening' | 'night';

const pic = (name: string) => `/demo/stackup-${name}.webp`;

const FOOD: { id: Food; name: string; src: string }[] = [
  { id: 'patty', name: 'Meat', src: pic('patty') },
  { id: 'cheese', name: 'Cheese', src: pic('cheese') },
  { id: 'lettuce', name: 'Salad', src: pic('lettuce') },
  { id: 'tomato', name: 'Tomato', src: pic('tomato') },
  { id: 'onion', name: 'Onion', src: pic('onion') },
  { id: 'bun', name: 'Bun', src: pic('buntop') },
];
const named = (id: Food) => FOOD.find((f) => f.id === id)!;

/** What goes on the plate, from the bottom up. */
const TICKETS: Food[][] = [
  ['bun', 'patty', 'cheese', 'lettuce', 'bun'],
  ['bun', 'patty', 'onion', 'tomato', 'bun'],
  ['bun', 'lettuce', 'patty', 'cheese', 'tomato', 'bun'],
];

// The game's own numbers: a shift at Nino's, the bank's rate, the washing machine.
const WAGE = 92;
const TIPS = 92;
const SLIP = 23;
const RATE = 0.015;
const MACHINE = { price: 620, pays: 56 };
const START = { day: 14, cash: 300, saved: 0, machine: false };

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const button = 'flex min-h-11 items-center justify-center gap-1.5 rounded-2xl px-3 text-[13px] font-bold transition-transform active:scale-95';

/**
 * StackUp in miniature, one day at a time: cook a burger the way the ticket
 * says, decide in the evening what the pay is for, and see in the morning
 * what it did while you slept.
 */
export function StackDemo() {
  const [part, setPart] = useState<Part>('work');
  const [me, setMe] = useState(START);
  const [plate, setPlate] = useState<Food[]>([]);
  const [slips, setSlips] = useState(0);
  const [slept, setSlept] = useState({ interest: 0, machine: 0 });
  const [note, setNote] = useState('Start from the bottom of the ticket.');

  const ticket = TICKETS[(me.day - START.day) % TICKETS.length];
  const have = me.cash + me.saved;
  const short = MACHINE.price - have;

  const add = (food: Food) => {
    if (food !== ticket[plate.length]) {
      setSlips((n) => n + 1);
      setNote(`Not yet. ${named(ticket[plate.length]).name} comes next.`);
      return;
    }
    const next = [...plate, food];
    setPlate(next);
    if (next.length < ticket.length) {
      setNote(`${named(food).name}: on.`);
      return;
    }
    const pay = WAGE + Math.max(0, TIPS - slips * SLIP);
    setMe({ ...me, cash: me.cash + pay });
    setPart('evening');
    setNote(slips ? `You made ${usd(pay)}, slips and all.` : `Perfect burger. You made ${usd(pay)}.`);
  };

  const save = () => {
    setMe({ ...me, cash: 0, saved: have });
    setNote(`${usd(me.cash)} went to savings.`);
  };

  const buy = () => {
    // Pockets first, savings for the rest.
    const fromCash = Math.min(me.cash, MACHINE.price);
    setMe({ ...me, cash: me.cash - fromCash, saved: me.saved - (MACHINE.price - fromCash), machine: true });
    setNote('The washing machine is yours.');
  };

  const sleep = () => {
    const interest = Math.floor(me.saved * RATE);
    const machine = me.machine ? MACHINE.pays : 0;
    setSlept({ interest, machine });
    setMe({ ...me, day: me.day + 1, saved: me.saved + interest, cash: me.cash + machine });
    setPart('night');
    setNote(interest + machine ? 'Money that came in overnight.' : 'Nothing came in overnight.');
  };

  const morning = () => {
    setPlate([]);
    setSlips(0);
    setPart('work');
    setNote('A new ticket. Start from the bottom.');
  };

  const again = () => {
    setMe(START);
    morning();
  };

  const night = part === 'night';
  const total = slept.interest + slept.machine;

  return (
    <div className={`flex h-full flex-col overflow-hidden pt-9 font-sans transition-colors duration-500 ${night ? 'bg-[#2F2868] text-white' : 'bg-[#FFF3DC] text-[#33286B]'}`}>
      <div className="flex gap-1.5 px-3">
        <p className="flex h-9 flex-1 items-center justify-center gap-1 rounded-full bg-white text-[14px] font-extrabold tabular-nums text-[#33286B] shadow-[0_2px_0_#00000014]">
          <img src={pic('cash')} alt="Cash" width={24} height={24} />
          <motion.span key={me.cash} initial={{ scale: 1.2 }} animate={{ scale: 1 }}>
            {usd(me.cash)}
          </motion.span>
        </p>
        <p className="flex h-9 flex-1 items-center justify-center gap-1 rounded-full bg-white text-[14px] font-extrabold tabular-nums text-[#33286B] shadow-[0_2px_0_#00000014]">
          <img src={pic('pig')} alt="Savings" width={24} height={24} />
          <motion.span key={me.saved} initial={{ scale: 1.2 }} animate={{ scale: 1 }}>
            {usd(me.saved)}
          </motion.span>
        </p>
        <p className="flex h-9 items-center justify-center rounded-full bg-white px-2.5 text-[11.5px] font-bold text-[#33286B] shadow-[0_2px_0_#00000014]">Day {me.day}</p>
      </div>

      {part === 'work' && (
        <>
          <div
            className="relative mt-2.5 flex min-h-0 flex-1 items-end"
            style={{ background: 'linear-gradient(#0000 78%, #E8DCC8 78%), conic-gradient(#E4432B 25%, #F6E7D2 0 50%, #E4432B 0 75%, #F6E7D2 0) 0 0 / 44px 44px' }}
          >
            <ol className="absolute left-3 top-2.5 w-[104px] -rotate-1 rounded-xl bg-[#FFFBF2] p-1.5 shadow-[0_6px_14px_-6px_#0006]" aria-label="The ticket, top to bottom">
              {ticket
                .map((food, i) => ({ food, i }))
                .reverse()
                .map(({ food, i }) => (
                  <li
                    key={i}
                    aria-current={i === plate.length ? 'step' : undefined}
                    className={`flex h-[26px] items-center gap-1 rounded-lg px-1 text-[11.5px] font-bold ${i === plate.length ? 'bg-[#FFE08A]' : ''}`}
                  >
                    <img src={food === 'bun' && i === 0 ? pic('bunlow') : named(food).src} alt="" width={22} height={22} />
                    <span className="flex-1">{named(food).name}</span>
                    {i < plate.length && <Check aria-label="done" className="h-3.5 w-3.5 text-[#177A4C]" strokeWidth={3.5} />}
                  </li>
                ))}
            </ol>
            <img src={pic('chef_smile')} alt="Nino, the chef" width={96} height={96} className="absolute right-3 top-2.5" />
            <div className="relative mb-3 ml-auto mr-5 h-[104px] w-[120px]">
              <span className="absolute inset-x-0 bottom-0 h-5 rounded-[50%] bg-white shadow-[0_4px_0_#CFC3B0]" />
              <AnimatePresence>
                {plate.map((food, i) => (
                  <motion.img
                    key={i}
                    src={food === 'bun' && i === 0 ? pic('bunlow') : named(food).src}
                    alt=""
                    width={96}
                    height={96}
                    className="absolute left-3"
                    style={{ bottom: i * 9 - 32 }}
                    initial={{ y: -60, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                  />
                ))}
              </AnimatePresence>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1.5 px-3 pt-2.5">
            {FOOD.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => add(f.id)}
                className="flex h-[70px] flex-col items-center justify-center rounded-2xl bg-white text-[11.5px] font-bold shadow-[0_3px_0_#E3D3B8] transition-transform active:scale-95"
              >
                <img src={f.src} alt="" width={42} height={42} />
                {f.name}
              </button>
            ))}
          </div>
        </>
      )}

      {part === 'evening' && (
        <div className="flex min-h-0 flex-1 flex-col gap-2 px-3 pt-3">
          <p className="px-1 text-[17px] font-extrabold leading-tight tracking-tight">What is the money for?</p>
          <div className="rounded-3xl bg-white p-3 shadow-[0_3px_0_#E3D3B8]">
            <div className="flex items-center gap-2.5">
              <img src={pic('pig')} alt="" width={56} height={56} />
              <p className="text-[12.5px] leading-snug">
                <strong className="block text-[14px]">Savings</strong>
                Grows 1.5% every night.
              </p>
            </div>
            <button type="button" disabled={!me.cash} onClick={save} className={`${button} mt-2 w-full bg-[#A9ECC5] text-[#123F29] disabled:bg-[#EEEAF6] disabled:text-[#665E8C] disabled:active:scale-100`}>
              {me.cash ? `Save ${usd(me.cash)}` : 'All saved'}
            </button>
          </div>
          <div className="rounded-3xl bg-white p-3 shadow-[0_3px_0_#E3D3B8]">
            <div className="flex items-center gap-2.5">
              <img src={pic('washer')} alt="" width={56} height={56} />
              <p className="text-[12.5px] leading-snug">
                <strong className="block text-[14px]">Washing machine</strong>
                Pays you {usd(MACHINE.pays)} every night.
              </p>
            </div>
            <button
              type="button"
              disabled={me.machine || short > 0}
              onClick={buy}
              className={`${button} mt-2 w-full bg-[#FFCB3D] text-[#33286B] disabled:bg-[#EEEAF6] disabled:text-[#665E8C] disabled:active:scale-100`}
            >
              {me.machine ? 'Yours' : short > 0 ? `${usd(MACHINE.price)}, ${usd(short)} to go` : `Buy it for ${usd(MACHINE.price)}`}
            </button>
          </div>
          <button type="button" onClick={sleep} className={`${button} mt-auto min-h-12 w-full bg-[#6A4BD6] text-[14px] text-white`}>
            <Moon className="h-4 w-4" /> Go to sleep
          </button>
        </div>
      )}

      {night && (
        <div className="flex min-h-0 flex-1 flex-col px-3 pt-8 text-center">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-[24px] font-extrabold leading-[1.1] tracking-tight">
            {total ? `You made ${usd(total)} in your sleep.` : 'You slept. Your money did too.'}
          </motion.p>
          <ul className="mt-5 flex flex-col gap-2 text-left text-[13px] font-bold">
            {[
              { src: pic('pig'), name: 'Savings', n: slept.interest },
              ...(me.machine ? [{ src: pic('washer'), name: 'Washing machine', n: slept.machine }] : []),
            ].map((l) => (
              <li key={l.name} className="flex h-14 items-center gap-2 rounded-2xl bg-white/10 px-3">
                <img src={l.src} alt="" width={38} height={38} />
                <span className="flex-1">{l.name}</span>
                <span className="tabular-nums text-[#8BF0B7]">+{usd(l.n)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[12.5px] leading-snug text-[#D5CEFF]">
            {me.machine ? 'That is the idea of the game. Next stop: your own front door.' : 'Save tonight, or work towards the washing machine.'}
          </p>
          <div className="mt-auto flex gap-1.5">
            {me.machine && (
              <button type="button" onClick={again} className={`${button} min-h-12 bg-white/15`}>
                <RotateCcw className="h-4 w-4" /> Start over
              </button>
            )}
            <button type="button" onClick={morning} className={`${button} min-h-12 flex-1 bg-[#FFCB3D] text-[14px] text-[#33286B]`}>
              <Sun className="h-4 w-4" /> Next day
            </button>
          </div>
        </div>
      )}

      <p role="status" className={`mb-4 mt-2.5 min-h-[1rem] truncate px-3 text-center text-[11.5px] font-semibold leading-4 ${night ? 'text-[#D5CEFF]' : 'text-[#574B8C]'}`}>
        {note}
      </p>
    </div>
  );
}
