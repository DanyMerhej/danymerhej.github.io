import { AnimatePresence, motion } from 'framer-motion';
import { Check, FastForward, RotateCcw, Undo2, Wifi, WifiOff } from 'lucide-react';
import { useState } from 'react';

type Lang = 'en' | 'ar' | 'fr';
type Words = Record<Lang, string>;

/** The evening, step by step. Everyone in here is made up. */
const STEPS: { at: number; who: Words; what: Words }[] = [
  { at: 1020, who: { en: 'Rana', ar: 'رنا', fr: 'Rana' }, what: { en: 'Ceremony', ar: 'مراسم الزفاف', fr: 'La cérémonie' } },
  { at: 1080, who: { en: 'Nadine', ar: 'نادين', fr: 'Nadine' }, what: { en: 'Family photos', ar: 'صور العائلة', fr: 'Les photos de famille' } },
  { at: 1140, who: { en: 'Joe', ar: 'جو', fr: 'Joe' }, what: { en: 'Tables ready', ar: 'الطاولات جاهزة', fr: 'Tables prêtes' } },
  { at: 1170, who: { en: 'Nadine', ar: 'نادين', fr: 'Nadine' }, what: { en: 'Guests arrive', ar: 'وصول الضيوف', fr: 'Arrivée des invités' } },
  { at: 1260, who: { en: 'Rana', ar: 'رنا', fr: 'Rana' }, what: { en: 'First dance', ar: 'الرقصة الأولى', fr: 'Première danse' } },
  { at: 1280, who: { en: 'Joe', ar: 'جو', fr: 'Joe' }, what: { en: 'Dinner served', ar: 'تقديم العشاء', fr: 'Le dîner est servi' } },
  { at: 1335, who: { en: 'Rana', ar: 'رنا', fr: 'Rana' }, what: { en: 'Speeches', ar: 'كلمات الأهل', fr: 'Les discours' } },
  { at: 1380, who: { en: 'Joe', ar: 'جو', fr: 'Joe' }, what: { en: 'The cake', ar: 'قالب الحلوى', fr: 'Le gâteau' } },
];

const GUESTS: { name: Words; people: number; table: number }[] = [
  { name: { en: 'Antoine Saliba', ar: 'أنطوان صليبا', fr: 'Antoine Saliba' }, people: 2, table: 1 },
  { name: { en: 'Maya Fares', ar: 'مايا فارس', fr: 'Maya Fares' }, people: 1, table: 3 },
  { name: { en: 'Nour Khalil', ar: 'نور خليل', fr: 'Nour Khalil' }, people: 4, table: 2 },
  { name: { en: 'Bassam Aoun', ar: 'بسام عون', fr: 'Bassam Aoun' }, people: 2, table: 5 },
];
const PEOPLE = GUESTS.reduce((n, g) => n + g.people, 0);
const LATE = 15;

// The app's own words, in its three languages.
const UI = {
  en: {
    label: 'EN', full: 'English', title: 'Omar & Lina', when: 'Wedding, Sat 9 Jan', plan: 'The plan', door: 'At the door',
    now: 'Now, since', next: 'Next', of: 'of', done: 'Done', late: 'Running late?', undo: 'Undo', signal: 'Signal', noSignal: 'No signal',
    table: 'Table', missing: 'Who is missing', here: 'Here', inRoom: 'are here', everybody: 'Everybody is here', allDone: 'All done', again: 'Open again',
    hint: 'Tap Done as the evening goes.',
    stepDone: (s: string) => `${s}: done.`,
    moved: `The rest of the day moved ${LATE} min.`,
    isIn: (s: string) => `${s} is in.`,
    kept: (n: number) => (n ? `No signal. Kept on this phone: ${n}.` : 'No signal. Keep going.'),
    sent: (n: number) => (n ? `The signal is back. Sent: ${n}.` : 'The signal is back.'),
    undone: 'Undone.',
  },
  ar: {
    label: 'ع', full: 'العربية', title: 'عمر ولينا', when: 'زفاف، السبت 9 كانون الثاني', plan: 'البرنامج', door: 'عند الباب',
    now: 'الآن، منذ', next: 'التالي', of: 'من', done: 'تم', late: 'تأخّرتم؟', undo: 'تراجع', signal: 'الشبكة', noSignal: 'لا شبكة',
    table: 'طاولة', missing: 'من لم يصل', here: 'وصل', inRoom: 'وصلوا', everybody: 'وصل الجميع', allDone: 'انتهى كل شيء', again: 'من جديد',
    hint: 'اضغط «تم» مع تقدّم السهرة.',
    stepDone: (s: string) => `تم: ${s}.`,
    moved: `تأخر باقي اليوم ${LATE} د.`,
    isIn: (s: string) => `وصل: ${s}.`,
    kept: (n: number) => (n ? `لا شبكة. محفوظ على هذا الهاتف: ${n}.` : 'لا شبكة. تابع عملك.'),
    sent: (n: number) => (n ? `عادت الشبكة. أُرسل: ${n}.` : 'عادت الشبكة.'),
    undone: 'تم التراجع.',
  },
  fr: {
    label: 'FR', full: 'Français', title: 'Omar & Lina', when: 'Mariage, sam. 9 janv.', plan: 'Le programme', door: 'À l’entrée',
    now: 'Depuis', next: 'Ensuite', of: 'sur', done: 'Fait', late: 'Du retard ?', undo: 'Annuler', signal: 'Réseau', noSignal: 'Sans réseau',
    table: 'Table', missing: 'Qui manque', here: 'Est là', inRoom: 'sont là', everybody: 'Tout le monde est là', allDone: 'Tout est fait', again: 'Recommencer',
    hint: 'Touchez Fait au fil de la soirée.',
    stepDone: (s: string) => `${s} : fait.`,
    moved: `La suite est décalée de ${LATE} min.`,
    isIn: (s: string) => `${s} est là.`,
    kept: (n: number) => (n ? `Sans réseau. Gardé sur ce téléphone : ${n}.` : 'Sans réseau. Continuez.'),
    sent: (n: number) => (n ? `Le réseau est revenu. Envoyé : ${n}.` : 'Le réseau est revenu.'),
    undone: 'Annulé.',
  },
};
type Ui = (typeof UI)['en'];
type Line = (t: Ui, lang: Lang) => string;

const clock = (m: number, lang: Lang) => {
  const min = String(m % 60).padStart(2, '0');
  const h = Math.floor(m / 60) % 24;
  if (lang === 'fr') return `${String(h).padStart(2, '0')}:${min}`;
  const half = h < 12 ? ['AM', 'ص'] : ['PM', 'م'];
  return `${((h + 11) % 12) + 1}:${min} ${half[lang === 'ar' ? 1 : 0]}`;
};

/** What the buttons change, and all that Undo has to put back. */
interface Day {
  /** The step that is happening now; past the last one, the day is over. */
  step: number;
  /** Minutes added to each step. */
  shift: number[];
  here: number[];
}
const START: Day = { step: 3, shift: STEPS.map(() => 0), here: [0] };

const button = 'flex h-11 items-center justify-center gap-1.5 rounded-xl px-3 text-[12.5px] font-bold transition-transform active:scale-95';

/** The table from the app's icon: a seat lights up with each step that is done. */
function Seats({ done, label }: { done: number; label: string }) {
  return (
    <span className="relative block h-[78px] w-[78px] shrink-0">
      <svg viewBox="8 8 48 48" className="h-full w-full" aria-hidden="true">
        <circle cx="32" cy="32" r="13.6" fill="#322F85" />
        {STEPS.map((s, i) => {
          const a = ((i * 45 + 22.5) * Math.PI) / 180;
          const lit = i < done;
          return (
            <circle
              key={s.at}
              cx={32 + 20 * Math.sin(a)}
              cy={32 - 20 * Math.cos(a)}
              r={lit ? 3.7 : 3}
              fill={lit ? '#FFB938' : 'none'}
              stroke={lit ? '#FFB938' : '#8583BD'}
              strokeWidth="1.1"
              className="transition-[fill,r] duration-300"
            />
          );
        })}
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[11px] font-extrabold tabular-nums">{label}</span>
    </span>
  );
}

/**
 * Eventyy in miniature, on the evening itself: tap each step as it happens,
 * move the rest when it runs late, let people in at the door, and lose the
 * signal without losing a tap. In three languages.
 */
export function EventDemo() {
  const [lang, setLang] = useState<Lang>('en');
  const [door, setDoor] = useState(false);
  const [day, setDay] = useState(START);
  const [past, setPast] = useState<{ day: Day; kept: boolean }[]>([]);
  const [signal, setSignal] = useState(true);
  const [kept, setKept] = useState(0);
  // Kept as a sentence to be written, so it follows a change of language.
  const [note, setNote] = useState<Line>(() => (w: Ui) => w.hint);
  const say = (line: Line) => setNote(() => line);

  const t: Ui = UI[lang];
  const over = day.step >= STEPS.length;
  const at = (i: number) => clock(STEPS[i].at + day.shift[i], lang);
  const inside = GUESTS.reduce((n, g, i) => n + (day.here.includes(i) ? g.people : 0), 0);
  const missing = GUESTS.map((g, i) => ({ ...g, i })).filter((g) => !day.here.includes(g.i));

  const act = (to: Partial<Day>, line: Line) => {
    setPast((l) => [...l, { day, kept: !signal }]);
    setDay({ ...day, ...to });
    if (!signal) setKept((n) => n + 1);
    say(line);
  };

  const undo = () => {
    const last = past[past.length - 1];
    setPast(past.slice(0, -1));
    setDay(last.day);
    // Undoing a tap that never left the phone takes it off the pile; undoing one that did is a new tap.
    if (!signal) setKept((n) => (last.kept ? n - 1 : n + 1));
    say((w) => w.undone);
  };

  const toggleSignal = () => {
    if (signal) say((w) => w.kept(0));
    else {
      const n = kept;
      say((w) => w.sent(n));
      setKept(0);
      setPast((l) => l.map((p) => ({ ...p, kept: false })));
    }
    setSignal(!signal);
  };

  const again = () => {
    setDay(START);
    setPast([]);
    setKept(0);
    setSignal(true);
    say((w) => w.hint);
  };

  return (
    <div lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} className="flex h-full flex-col overflow-hidden bg-[#F5F4FA] pt-9 font-sans text-[#1A1842]">
      <div className="flex items-center justify-between gap-2 px-3.5">
        <div className="min-w-0">
          <p className="truncate text-[16px] font-extrabold leading-tight tracking-tight">{t.title}</p>
          <p className="truncate text-[10.5px] text-[#5E5B7A]">{t.when}</p>
        </div>
        <div role="group" aria-label="Language" dir="ltr" className="flex shrink-0">
          {(Object.keys(UI) as Lang[]).map((l) => (
            <button key={l} type="button" lang={l} aria-label={UI[l].full} aria-pressed={lang === l} onClick={() => setLang(l)} className="flex h-11 w-[34px] items-center justify-center">
              <span className={`flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold transition-colors ${lang === l ? 'bg-[#2F2B85] text-white' : 'text-[#5E5B7A]'}`}>
                {UI[l].label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mx-3 mt-1.5 flex rounded-2xl bg-[#E9E8F3]">
        {[false, true].map((d) => (
          <button key={String(d)} type="button" aria-pressed={door === d} onClick={() => setDoor(d)} className="h-11 flex-1 p-1">
            <span className={`flex h-full items-center justify-center rounded-xl text-[12px] font-bold transition-colors ${door === d ? 'bg-white' : 'text-[#5E5B7A]'}`}>
              {d ? t.door : t.plan}
            </span>
          </button>
        ))}
      </div>

      <div className="no-bar mt-2 min-h-0 flex-1 overflow-y-auto px-3 pb-3">
        {door ? (
          <>
            <div className="rounded-3xl bg-white p-3.5">
              <p className="flex items-baseline gap-1.5">
                <motion.span key={inside} initial={{ scale: 1.25 }} animate={{ scale: 1 }} className="text-[30px] font-extrabold leading-none tabular-nums">
                  {inside}
                </motion.span>
                <span className="text-[12px] text-[#5E5B7A]">
                  {t.of} {PEOPLE} {t.inRoom}
                </span>
              </p>
              <span className="mt-2.5 block h-2 overflow-hidden rounded-full bg-[#E6E5F7]">
                <motion.span className="block h-full rounded-full bg-[#136946]" initial={false} animate={{ width: `${(inside / PEOPLE) * 100}%` }} />
              </span>
            </div>
            <p className="mb-1.5 mt-3 px-1 text-[13px] font-bold">{missing.length ? t.missing : t.everybody}</p>
            <ul className="overflow-hidden rounded-2xl bg-white">
              <AnimatePresence initial={false}>
                {missing.map((g) => (
                  <motion.li
                    key={g.i}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex h-[54px] items-center gap-2 border-b border-[#ECEBF5] px-3 last:border-0"
                  >
                    <span className="min-w-0 flex-1 text-[12.5px] font-bold leading-tight">
                      <span className="block truncate">
                        {g.name[lang]} {g.people > 1 && <span className="text-[11px] text-[#5E5B7A]" dir="ltr">+{g.people - 1}</span>}
                      </span>
                      <span className="block text-[10.5px] font-medium text-[#5E5B7A]">
                        {t.table} {g.table}
                      </span>
                    </span>
                    <button
                      type="button"
                      aria-label={`${t.here}: ${g.name[lang]}`}
                      onClick={() => act({ here: [...day.here, g.i] }, (w, l) => w.isIn(g.name[l]))}
                      className={`${button} bg-[#E6E5F7] text-[#2F2B85]`}
                    >
                      {t.here}
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </>
        ) : (
          <>
            <div className="rounded-3xl bg-[#1C1A4F] p-3.5 text-white">
              <div className="flex min-h-[78px] items-center gap-2">
                <motion.div key={day.step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="min-w-0 flex-1">
                  {over ? (
                    <p className="text-[19px] font-extrabold leading-tight tracking-tight">{t.allDone}</p>
                  ) : (
                    <>
                      <p className="text-[10.5px] text-[#BAB8E6]">
                        {t.now} {at(day.step)}
                      </p>
                      <p className="mt-0.5 text-[18px] font-extrabold leading-[1.15] tracking-tight">{STEPS[day.step].what[lang]}</p>
                      <p className="mt-0.5 text-[10.5px] text-[#BAB8E6]">{STEPS[day.step].who[lang]}</p>
                    </>
                  )}
                </motion.div>
                <Seats done={day.step} label={`${day.step} ${t.of} ${STEPS.length}`} />
              </div>
              <button
                type="button"
                onClick={over ? again : () => act({ step: day.step + 1 }, (w, l) => w.stepDone(STEPS[day.step].what[l]))}
                className={`${button} mt-2.5 w-full bg-[#FFB938] text-[13.5px] text-[#1A1842]`}
              >
                {over ? <RotateCcw className="h-4 w-4" /> : <Check className="h-4 w-4" strokeWidth={3} />}
                {over ? t.again : t.done}
              </button>
            </div>

            {day.step < STEPS.length - 1 && (
              <>
                <div className="mt-2.5 flex items-center justify-between ps-1">
                  <p className="text-[13px] font-bold">{t.next}</p>
                  <button
                    type="button"
                    onClick={() => act({ shift: day.shift.map((s, i) => (i > day.step ? s + LATE : s)) }, (w) => w.moved)}
                    className={`${button} bg-[#E6E5F7] text-[#2F2B85]`}
                  >
                    <FastForward className="h-3.5 w-3.5 rtl:-scale-x-100" /> {t.late}
                  </button>
                </div>
                <ul className="mt-1.5 rounded-2xl bg-white px-3">
                  {STEPS.map((s, i) =>
                    i > day.step ? (
                      <li key={s.at} className="flex h-11 items-center gap-2.5 border-b border-[#ECEBF5] last:border-0">
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full border-[1.5px] border-[#8583BD]" />
                        <span className="min-w-0 flex-1 truncate text-[12.5px] font-bold">{s.what[lang]}</span>
                        <motion.span key={day.shift[i]} initial={day.shift[i] ? { scale: 1.2 } : false} animate={{ scale: 1 }} className="text-[11.5px] tabular-nums text-[#5E5B7A]">
                          {at(i)}
                        </motion.span>
                      </li>
                    ) : null,
                  )}
                </ul>
              </>
            )}
          </>
        )}
      </div>

      <div className="border-t border-[#E4E2F0] bg-white px-3 pb-4 pt-2">
        <p role="status" className="min-h-[1rem] truncate px-1 text-[11px] font-semibold leading-4 text-[#2F2B85]">
          {!signal && kept > 0 ? t.kept(kept) : note(t, lang)}
        </p>
        <div className="mt-1.5 flex gap-1.5">
          <button type="button" disabled={past.length === 0} onClick={undo} className={`${button} flex-1 bg-[#F0EFF8] disabled:text-[#77749A] disabled:active:scale-100`}>
            <Undo2 className="h-3.5 w-3.5 rtl:-scale-x-100" /> {t.undo}
          </button>
          <button
            type="button"
            onClick={toggleSignal}
            className={`${button} flex-1 ${signal ? 'bg-[#DAF2E6] text-[#136946]' : 'bg-[#FFEBC2] text-[#6B4300]'}`}
          >
            {signal ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />} {signal ? t.signal : t.noSignal}
          </button>
        </div>
      </div>
    </div>
  );
}
