import { AnimatePresence, motion } from 'framer-motion';
import {
  Clapperboard,
  Fan,
  Flame,
  House,
  LampFloor,
  LayoutGrid,
  Lightbulb,
  LogOut,
  Minus,
  Moon,
  Plus,
  Shield,
  ShieldCheck,
  Workflow,
  Zap,
  ZapOff,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { LucideIcon } from 'lucide-react';

type LightId = 'living' | 'kitchen' | 'bedroom';
type ModeId = 'home' | 'movie' | 'night' | 'away';

const ROOMS: { id: LightId; name: string; icon: LucideIcon; glow: string }[] = [
  { id: 'living', name: 'Living room', icon: LampFloor, glow: '#FFC27A' },
  { id: 'kitchen', name: 'Kitchen', icon: Lightbulb, glow: '#FFF1C9' },
  { id: 'bedroom', name: 'Bedroom', icon: Lightbulb, glow: '#FFA58F' },
];

const MODES: { id: ModeId; name: string; icon: LucideIcon; on: LightId[]; say: string }[] = [
  { id: 'home', name: 'Home', icon: House, on: ['living', 'kitchen'], say: 'Welcome back. The lights you like are on.' },
  { id: 'movie', name: 'Movie', icon: Clapperboard, on: ['living'], say: 'Movie time. Only the floor lamp stays on.' },
  { id: 'night', name: 'Night', icon: Moon, on: [], say: 'Good night. Lights off, alarm on, doors watched.' },
  { id: 'away', name: 'Away', icon: LogOut, on: [], say: 'Everything is off and the alarm is on. Go, I have it.' },
];

const ASKS: { say: string; rtl?: boolean; act: 'off' | 'cool' | 'cut' | 'power' }[] = [
  { say: 'طفّي كل الضو', rtl: true, act: 'off' },
  { say: 'Living room AC to 22', act: 'cool' },
  { say: 'What’s using power?', act: 'power' },
  { say: 'What if the power goes?', act: 'cut' },
];

const glass = 'border border-white/[0.13] bg-white/[0.13]';

/** The orb, Beityy's own face: ice blue into lavender, two eyes that blink. */
function Orb({ size, busy = false }: { size: number; busy?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative flex shrink-0 items-center justify-center rounded-full ${busy ? 'pulse-soft' : ''}`}
      style={{
        width: size,
        height: size,
        gap: size * 0.13,
        background: 'radial-gradient(circle at 34% 26%, #fff 0%, #C9F3FF 24%, #9FC4FF 50%, #B98CF5 82%, #8E6BE8 100%)',
        boxShadow: `0 0 ${size * 0.5}px rgba(168,150,255,0.5)`,
      }}
    >
      {[0, 1].map((i) => (
        <span
          key={i}
          className="orb-eye rounded-full bg-[#0B1022]"
          style={{ width: size * 0.09, height: size * 0.2, transform: busy ? 'scaleY(0.4)' : undefined }}
        />
      ))}
    </span>
  );
}

/**
 * Beityy in miniature, laid out like the app's own first screen: switch the
 * rooms, cool the living room, change the mode, ask for something in Lebanese,
 * then cut the power and see what the house does about it.
 */
export function HomeDemo() {
  const [on, setOn] = useState<Set<LightId>>(new Set(['living']));
  const [ac, setAc] = useState({ on: false, target: 24 });
  const [heater, setHeater] = useState(true);
  const [mode, setMode] = useState<ModeId>('home');
  const [cut, setCut] = useState(false);
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [says, setSays] = useState('Nothing urgent. Tap a room, or tap me and ask.');
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const armed = mode === 'night' || mode === 'away';
  const kw = cut ? 0.2 + on.size * 0.02 : 0.4 + on.size * 0.06 + (ac.on ? 1.1 : 0) + (heater ? 1.5 : 0);

  const toggle = (id: LightId) => {
    const next = new Set(on);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setOn(next);
    const room = ROOMS.find((r) => r.id === id)!.name;
    setSays(`${room} light ${next.has(id) ? 'on' : 'off'}.`);
  };

  const pick = (m: (typeof MODES)[number]) => {
    setMode(m.id);
    setOn(new Set(m.on));
    if (m.id === 'away') {
      setAc((a) => ({ ...a, on: false }));
      setHeater(false);
    }
    setSays(m.say);
  };

  const cutPower = () => {
    if (cut) {
      setCut(false);
      setHeater(true);
      setSays('Power’s back. The water heater is on again.');
      return;
    }
    setCut(true);
    setHeater(false);
    setAc((a) => ({ ...a, on: false }));
    setSays('Power’s out. I turned the water heater off first and told the family.');
  };

  const ask = (a: (typeof ASKS)[number]) => {
    setAsking(false);
    setBusy(true);
    setSays('…');
    timer.current = window.setTimeout(() => {
      setBusy(false);
      if (a.act === 'off') {
        setOn(new Set());
        setSays('تم. كل الضو مطفي.');
      } else if (a.act === 'cool') {
        if (cut) setSays('Not on the battery. I’ll do it when the power is back.');
        else {
          setAc({ on: true, target: 22 });
          setSays('Cooling the living room to 22°.');
        }
      } else if (a.act === 'power') {
        setSays(
          cut
            ? 'We’re on the battery: just the hub, the Wi-Fi and the lights.'
            : heater
              ? `The water heater, mostly. ${kw.toFixed(1)} kW in all.`
              : `Not much: ${kw.toFixed(1)} kW in all.`,
        );
      } else if (!cut) cutPower();
      else setSays('It already did. I’m keeping the essentials on.');
    }, 700);
  };

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[#171a3a] px-3 pb-3 pt-9 font-sans text-white">
      {/* The app's evening sky; it dims when the power goes. */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: cut ? 0.35 : 1,
          background:
            'radial-gradient(90% 46% at 8% 12%, #5A4CD6, transparent), radial-gradient(90% 50% at 100% 34%, #1E69B4, transparent), radial-gradient(120% 52% at 60% 104%, #7E3440, transparent), linear-gradient(#3A3570, #3B2E4E)',
        }}
      />

      <div className="relative flex items-end justify-between">
        <div>
          <p className="flex items-center gap-1.5 text-[9.5px] font-medium text-white/70">
            <span className={`h-1.5 w-1.5 rounded-full ${cut ? 'bg-[#FFB547]' : 'bg-[#72E4F7]'}`} />
            Our house{cut ? ' · on battery' : ''}
          </p>
          <p className="mt-0.5 text-[22px] leading-tight tracking-tight">Good evening</p>
        </div>
        <span className="mb-1 flex items-center gap-1 text-[9.5px] font-medium text-white/75">
          {armed ? <ShieldCheck className="h-3 w-3 text-[#72E4F7]" /> : <Shield className="h-3 w-3" />}
          {armed ? 'Alarm on' : 'Alarm off'}
        </span>
      </div>

      {/* What Beityy has to say */}
      <div className={`relative mt-2 flex min-h-[50px] items-center gap-2.5 rounded-[17px] px-2.5 py-2 ${glass}`}>
        <Orb size={27} busy={busy} />
        <p aria-live="polite" dir="auto" className="flex-1 text-[11px] leading-[1.35]">
          {says}
        </p>
      </div>

      {/* The rooms, each lit by its own light */}
      <div className="relative mt-2 grid grid-cols-3 gap-2">
        {ROOMS.map((r) => {
          const lit = on.has(r.id);
          const Icon = r.icon;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => toggle(r.id)}
              aria-pressed={lit}
              className={`relative flex h-[84px] flex-col justify-between overflow-hidden rounded-[17px] p-2.5 text-left transition-transform duration-200 active:scale-95 ${glass}`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 transition-opacity duration-500"
                style={{ opacity: lit ? 1 : 0, background: `linear-gradient(160deg, ${r.glow}, color-mix(in srgb, ${r.glow}, #ff8a3c 34%))` }}
              />
              <Icon className={`relative h-[18px] w-[18px] transition-colors duration-500 ${lit ? 'text-[#2A1606]' : 'text-white/80'}`} />
              <span className={`relative transition-colors duration-500 ${lit ? 'text-[#2A1606]' : ''}`}>
                <span className="block text-[10.5px] font-semibold leading-tight">{r.name}</span>
                <span className="block text-[9px] opacity-75">{lit ? 'On' : 'Off'}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* The AC and the power */}
      <div className="relative mt-2 grid grid-cols-2 gap-2">
        <div className={`relative overflow-hidden rounded-[17px] p-2.5 ${glass}`}>
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#CBE6FF] to-[#86C4FF] transition-opacity duration-500"
            style={{ opacity: ac.on ? 1 : 0 }}
          />
          <div className={`relative transition-colors duration-500 ${ac.on ? 'text-[#0B1C3A]' : ''}`}>
            <button
              type="button"
              onClick={() => {
                if (cut) return setSays('Not on the battery. I’ll do it when the power is back.');
                setAc((a) => ({ ...a, on: !a.on }));
                setSays(ac.on ? 'The AC is off.' : `Cooling the living room to ${ac.target}°.`);
              }}
              aria-pressed={ac.on}
              aria-label="Living room AC"
              className="flex w-full items-center gap-1.5 text-left"
            >
              <Fan className={`h-4 w-4 shrink-0 ${ac.on ? 'animate-[spin_2.4s_linear_infinite]' : ''}`} />
              <span className="text-[10.5px] font-semibold">AC</span>
              <span className="ml-auto text-[9px] opacity-75">{ac.on ? 'Cooling' : 'Off'}</span>
            </button>
            <div className="mt-1.5 flex items-center justify-between">
              <Step icon={Minus} label="Cooler" onClick={() => setAc((a) => ({ ...a, target: Math.max(16, a.target - 1) }))} />
              <span className="text-[19px] leading-none tabular-nums tracking-tight">{ac.target}°</span>
              <Step icon={Plus} label="Warmer" onClick={() => setAc((a) => ({ ...a, target: Math.min(30, a.target + 1) }))} />
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={cutPower}
          aria-pressed={cut}
          className="relative overflow-hidden rounded-[17px] p-2.5 text-left transition-transform duration-200 active:scale-95"
          style={{
            background: cut ? 'rgba(255,255,255,0.1)' : 'linear-gradient(150deg, #FFD3A3, #FFAC63)',
            color: cut ? '#FFD59B' : '#2A1606',
          }}
        >
          <span className="flex items-center gap-1.5">
            {cut ? <ZapOff className="h-4 w-4" /> : <Zap className="h-4 w-4" />}
            <span className="text-[10.5px] font-semibold">{cut ? 'Battery' : 'Power'}</span>
            <Flame className={`ml-auto h-3.5 w-3.5 transition-opacity duration-500 ${heater ? '' : 'opacity-25'}`} />
          </span>
          <span className="mt-1.5 block text-[19px] leading-none tabular-nums tracking-tight">
            {kw.toFixed(2)} <span className="text-[10px]">kW</span>
          </span>
          <span className="mt-1 block text-[9px] font-semibold opacity-80">{cut ? 'Bring it back' : 'Tap to cut the power'}</span>
        </button>
      </div>

      {/* Modes */}
      <div className={`relative mt-2 grid grid-cols-4 rounded-[17px] py-2 ${glass}`}>
        {MODES.map((m) => {
          const Icon = m.icon;
          const now = mode === m.id;
          return (
            <button key={m.id} type="button" onClick={() => pick(m)} aria-pressed={now} className="flex flex-col items-center gap-1">
              <span
                className={`flex h-[30px] w-[30px] items-center justify-center rounded-full transition-colors duration-300 ${
                  now ? 'bg-[#72E4F7]/35 text-[#A9F1FF]' : 'text-white/80'
                }`}
              >
                <Icon className="h-[15px] w-[15px]" />
              </span>
              <span className="text-[9.5px] font-medium">{m.name}</span>
            </button>
          );
        })}
      </div>

      {/* The bar, with the orb in the middle of it */}
      <div className={`relative mt-auto flex h-[46px] items-center justify-around rounded-full px-2 ${glass}`}>
        <LayoutGrid className="h-[15px] w-[15px] text-[#72E4F7]" aria-hidden="true" />
        <House className="h-[15px] w-[15px] text-white/65" aria-hidden="true" />
        <button
          type="button"
          onClick={() => setAsking((a) => !a)}
          aria-label="Ask Beityy"
          aria-expanded={asking}
          className="-mt-5 rounded-full transition-transform duration-200 active:scale-90"
        >
          <Orb size={48} busy={busy} />
        </button>
        <Shield className="h-[15px] w-[15px] text-white/65" aria-hidden="true" />
        <Workflow className="h-[15px] w-[15px] text-white/65" aria-hidden="true" />
      </div>

      <AnimatePresence>
        {asking && (
          <motion.div
            className="absolute inset-x-3 bottom-[74px] rounded-[20px] border border-white/15 bg-[#23234d] p-3 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.6)]"
            initial={{ opacity: 0, transform: 'translateY(16px) scale(0.96)' }}
            animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
            exit={{ opacity: 0, transform: 'translateY(10px) scale(0.98)' }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[10px] font-medium text-white/65">Ask in Lebanese or English</p>
            <div className="mt-2 grid gap-1.5">
              {ASKS.map((a) => (
                <button
                  key={a.say}
                  type="button"
                  dir={a.rtl ? 'rtl' : undefined}
                  lang={a.rtl ? 'ar' : undefined}
                  onClick={() => ask(a)}
                  className="rounded-[12px] bg-white/[0.1] px-3 py-2 text-start text-[12px] font-medium transition-colors active:bg-white/25"
                >
                  {a.say}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Step({ icon: Icon, label, onClick }: { icon: LucideIcon; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-7 w-7 items-center justify-center rounded-full bg-black/10 transition-transform active:scale-90"
    >
      <Icon className="h-3.5 w-3.5" />
    </button>
  );
}
