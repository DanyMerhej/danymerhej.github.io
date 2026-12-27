export type Status = 'live' | 'building' | 'delivered';

/**
 * The colours a section or product paints the whole page with while it holds
 * the middle of the screen. Hex, so they read the way a designer writes them.
 */
export interface World {
  bg: string;
  fg: string;
  accent: string;
}

/** Which playable toy sits on the back of the product's phone. */
export type DemoId = 'split' | 'event' | 'salon' | 'rent' | 'home' | 'stack';

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'site' | 'demo' | 'store' | 'code' | 'social';
  /** Which social network, for its icon. Instagram when left out. */
  network?: 'instagram' | 'tiktok' | 'youtube' | 'facebook';
  /** Which app store, for its icon. */
  store?: 'apple' | 'google';
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  /** One-line positioning shown on the card. */
  blurb: string;
  status: Status;
  year: string;
  role: string;
  /** Short, scannable feature bullets shown in the expanded view. */
  highlights: string[];
  /** The interesting engineering problem, written for a peer to read. Left out until it can be told. */
  engineering?: string;
  stack: string[];
  links: ProjectLink[];
  /** Two hues used for the card's signature gradient. */
  hues: [string, string];
  /** Brand mark in public/brand, transparent, shown on its key (Mark.tsx). */
  logo: string;
  /** The key the mark is printed on: the colour of its face, and of its sides. */
  cap: { face: string; side: string };
  /** A product I own and run, or a build for a brand. Products lead the page. */
  kind: 'product' | 'build';
  /** Short category shown as a chip: SaaS, Mobile game, Shopify storefront... */
  category: string;
  /** The colour world the page turns into for this project. */
  world: World;
  /** Real screenshots in public/shots, captured by scripts/capture-shots.mjs. */
  shots?: {
    mobile?: string;
    desktop?: string;
    /** Further phone screens, on the project's own page. */
    more?: { src: string; alt: string }[];
    /** What the pictures are of, when that needs saying. */
    note?: string;
  };
  /** A key on its card, for a project that is not open yet. */
  badge?: string;
  demo?: DemoId;
  /** The one that leads: its live demo and social pages show on the home page too. */
  featured?: boolean;
}

export const profile = {
  name: 'Danny Merhej',
  first: 'Danny',
  last: 'Merhej',
  title: 'Product Owner & Development Team Lead',
  roles: [
    'Product Owner',
    'Development Team Lead',
    'Solution Architect',
    'Full-Stack Product Builder',
    'AI Integration Engineer',
  ],
  location: 'Lebanon',
  email: 'danymerhej.work@gmail.com',
  phone: '+961 71 604 930',
  phoneHref: '+96171604930',
  /** WhatsApp is the quickest way to reach me, so it is the default everywhere. */
  whatsapp: `https://wa.me/96171604930?text=${encodeURIComponent("Hi Danny, I found you through dannymerhej.com and I'd like to talk about ")}`,
  linkedin: 'https://www.linkedin.com/in/danny-merhej',
  instagram: 'https://instagram.com/danny_merhej',
  instagramHandle: '@danny_merhej',
  portrait: '/brand/portrait.webp',
  /** The opening line. Products first: they are the work with my name on it. */
  hero: 'I design, build and ship my own products, end to end.',
  heroSub: "By day I'm a product owner, and lead the team behind IRIS, an insurance ERP that 30+ insurers run on.",
  intro:
    'I am a product owner and lead the team behind IRIS, an enterprise insurance ERP running at 30+ insurance companies across the Middle East, Africa and Europe. Outside of that, I design and ship my own products end to end: architecture, AI, backend, UI, app stores.',
  /** A short handle for each summary paragraph, so the long copy can be scanned. */
  summaryHeads: ['Where it started', 'What the day job taught me', 'The other half', 'Off the screen'],
  summary: [
    'Seven years ago I walked into Pixel Software Solutions as an intern. Today I am a product owner there, and lead the team that builds IRIS, an insurance ERP that more than 30 companies across three continents run their business on: policy administration, underwriting, claims, accounting, collections, reinsurance, reporting, broker portals and the integrations that tie them to the outside world.',
    'That work taught me the unglamorous half of engineering. Regulated domains, million-row tables, migrations that cannot fail, and clients who need a straight answer today. I own the technical conversation with them from the first requirement to the release note.',
    'The other half is mine. Nights and weekends I build complete products alone: architecture, database, security model, AI pipeline, interface, CI/CD, app store listing. Beityy, a smart home platform that runs my own house, is live and on the App Store. Splittyy, Eventyy, Salonyy and Rentyy are live as well, with Splittyy on both the App Store and Google Play. StackUp is in active development, and next to them are the storefronts and sites I build for clients. I do it because shipping something with your own name on it is the fastest way to stay sharp.',
    'Not all of it is software. I also do home automation: Sonoff and Zigbee mesh networks, a hub that runs locally, and lighting, climate, access and sensors that keep working when the internet does not. It is the same job as the rest of it. Decide what the system should do when nobody is watching, then make it do that every time.',
  ],
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Fluent' },
    { name: 'French', level: 'Conversational' },
  ],
  education: {
    degree: 'BSc, Computer Science',
    school: 'Lebanese Canadian University',
    year: 'July 2017',
  },
};

export const metrics = [
  { value: 7, suffix: '+', label: 'years building software', sub: 'intern to product owner, one company' },
  { value: 30, suffix: '+', label: 'insurance companies on IRIS', sub: 'Middle East · Africa · Europe' },
  { value: 1000, suffix: '+', label: 'tickets & requests delivered', sub: '100% on-time on key milestones' },
  { value: 1, suffix: 'TB+', label: 'production data tuned', sub: 'query time down 30%' },
];

/** The parts of IRIS my team builds, as listed in the role description. */
export const irisModules = [
  'Policy administration',
  'Underwriting',
  'Claims',
  'Accounting',
  'Collections',
  'Reinsurance',
  'Reporting',
  'Broker portals',
  'Integrations',
];

export const impactStats = [
  { value: '40%', label: 'fewer bugs', detail: 'through stronger code-review standards and quality practices' },
  { value: '25%', label: 'faster delivery', detail: 'after introducing Kanban and Jira agile flow' },
  { value: '30%', label: 'faster queries', detail: 'performance tuning across 1TB+ of production data' },
  { value: '20%', label: 'more team output', detail: 'mentoring juniors and mid-level engineers to ownership' },
];

export interface Role {
  company: string;
  title: string;
  period: string;
  place: string;
  current?: boolean;
  points: string[];
  tags?: string[];
}

export const experience: Role[] = [
  {
    company: 'Pixel Software Solutions',
    title: 'Product Owner & Development Team Lead',
    period: 'May 2024 to Present',
    place: 'Lebanon',
    current: true,
    tags: ['Product ownership', 'Leadership', 'Architecture', 'InsurTech', 'Client-facing'],
    points: [
      'Leading the team since May 2024, and now Product Owner as well: what gets built, and the people who build it.',
      'Lead a team of 2 to 3 developers across the architecture, development and delivery of IRIS, covering policy administration, underwriting, claims, accounting, collections, reporting, reinsurance, broker portals and third-party integrations, used by 30+ insurers across the Middle East, Africa and Europe.',
      'Primary technical point of contact for requirements gathering, solution design and client communication: 1,000+ tickets and requests handled with 100% on-time delivery of key milestones.',
      'Designed and integrated REST APIs connecting IRIS to external insurance systems and third-party services, strengthening platform interoperability.',
      'Cut bugs by 40% by raising code-review standards and embedding software quality practices in the team.',
      'Introduced agile delivery with Kanban and Jira, improving delivery speed and project turnaround by 25%.',
      'Led performance tuning and database optimisation across systems holding 1TB+ of data, cutting query execution time by 30%.',
      'Mentor junior and mid-level developers on architecture and engineering practice, lifting team productivity by 20%.',
    ],
  },
  {
    company: 'Pixel Software Solutions',
    title: 'Senior Software Developer',
    period: 'Feb 2019 to May 2024',
    place: 'Lebanon',
    tags: ['C#', 'VB.NET', 'SQL Server', 'Solution design'],
    points: [
      "Owned end-to-end delivery for enterprise insurance clients, from requirements and solution design through development, release and maintenance, across IRIS's policy administration, underwriting and claims modules.",
      'Architected and built solutions in C#, VB.NET and SQL Server for clients with complex regulatory, operational and integration requirements.',
      'Progressed from internship to senior engineering ownership, building the architecture and solution-design foundation for later team leadership.',
    ],
  },
  {
    company: 'Pixel Software Solutions',
    title: 'Software Developer, Internship',
    period: 'Feb 2019 to Apr 2019',
    place: 'Lebanon',
    points: [
      'First exposure to .NET and enterprise insurance software, and the start of a 7+ year run at the same company.',
    ],
  },
  {
    company: 'BESTSELLER',
    title: 'Assistant Store Manager',
    period: 'Jun 2015 to Feb 2019',
    place: 'Lebanon',
    tags: ['Before engineering'],
    points: [
      'Progressed from Sales Executive to Cashier to Visual Merchandising Coordinator to Assistant Store Manager.',
      'Exceeded sales targets by 20%, trained and mentored a team of 10, and set visual merchandising standards that improved the customer experience.',
      'Streamlined inventory management, reducing shrinkage by 15%. Recognised with Employee of the Month for leadership.',
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'beityy',
    name: 'Beityy',
    tagline: 'The whole house in one calm app',
    blurb:
      'A smart home that speaks Lebanese and is ready for power cuts. The lights, the ACs, the alarm, the cameras and the music in one app, run by a hub at home that keeps working with the internet down.',
    status: 'live',
    featured: true,
    year: '2026 to now',
    role: 'Architect & engineer',
    // ?v=2: same name, new icon, so no one is shown a saved copy of the old one.
    logo: '/brand/beityy.webp?v=2',
    cap: { face: '#0E1A33', side: '#060C1A' },
    kind: 'product',
    category: 'Smart home · iOS · Web',
    world: { bg: '#0B1324', fg: '#EEF4FF', accent: '#72E4F7' },
    shots: { mobile: '/shots/beityy-mobile.webp?v=2', desktop: '/shots/beityy-desktop.webp?v=2' },
    demo: 'home',
    hues: ['#72E4F7', '#A99BFF'],
    highlights: [
      'Ask for it the way you say it at home: in Lebanese Arabic or in English, out loud or typed, and any change can be undone in a tap',
      'Ready for power cuts: it knows the moment the power goes, tells the whole family, and does what you asked, like the water heater off first',
      'A hub at home runs the lights, the ACs, the alarm and the automations, so the house carries on with the internet down',
      'One app for many brands: Zigbee, Shelly, Hue, Midea air conditioners, cameras, TVs and speakers, with no vendor apps',
      'A live 3D model of the house, where every room glows with its real lights and people show where the sensors see them',
      'The alarm, the doors, live cameras, water leaks and smoke in one place, with camera recordings that stay in the house',
      'Automations written as sentences, scenes in one tap, wake-up alarms and a morning brief',
      'Energy against the generator limit, so the breaker never comes as a surprise',
      'Control from anywhere through a private connection that opens only after you sign in, with nothing in the house open to the internet',
    ],
    engineering:
      "The rule Beityy is built around is that the cloud is optional. A hub in the house, Docker Compose on Debian, owns the truth: one adapter per brand or protocol speaks a versioned MQTT protocol to a Fastify core, which keeps the registry, the state and an activity log in SQLite and pushes every change to the app over a WebSocket. The adapters are TypeScript where the best library is, Python where it is not, and both sides check every message against one schema, Zod on one and JSON Schema generated from it on the other, so a Python adapter cannot drift from the device model. Every change carries its reason, so the log can say whether a light went off from the app, an automation, the assistant or the wall switch. Away from home the app goes through Supabase, but the hub dials out to it rather than being reached, and nothing local waits on it. The rest is unglamorous reliability for a Lebanese house: devices that drop off the Wi-Fi, a generator with a hard amp limit, an IR blaster that needs a fresh connection for every press, and a router that has to be restarted the way its own web page does it.",
    stack: [
      'React 19',
      'TypeScript (strict)',
      'Vite',
      'Tailwind 4',
      'Radix UI',
      'Motion',
      'Three.js',
      'i18next + RTL',
      'Zustand',
      'Fastify',
      'WebSocket',
      'MQTT',
      'SQLite',
      'Zod',
      'Python',
      'Docker Compose',
      'Supabase',
      'Google Gemini',
      'iOS app',
      'PWA',
      'Playwright',
      'Cloudflare Pages',
    ],
    links: [
      { label: 'beityy.com', href: 'https://beityy.com', kind: 'site' },
      { label: 'App Store', href: 'https://apps.apple.com/app/id6834743474', kind: 'store', store: 'apple' },
      { label: 'Try the demo house', href: 'https://beityy.com/?demo', kind: 'demo' },
      { label: 'Instagram', href: 'https://www.instagram.com/heybeityy', kind: 'social', network: 'instagram' },
      { label: 'TikTok', href: 'https://www.tiktok.com/@heybeityy', kind: 'social', network: 'tiktok' },
      { label: 'YouTube', href: 'https://www.youtube.com/@heybeityy', kind: 'social', network: 'youtube' },
      { label: 'Facebook', href: 'https://www.facebook.com/heybeityy', kind: 'social', network: 'facebook' },
    ],
  },
  {
    id: 'splittyy',
    name: 'Splittyy',
    tagline: 'Tap what you had, see what you owe',
    blurb:
      'Scan the receipt, share a link, and everyone at the table picks their own items on their own phone, with no app and no account. AI reads the bill, and Splittyy remembers who owes what.',
    status: 'live',
    year: '2024 to now',
    role: 'Sole architect & engineer',
    // ?v=2: same names, new pictures, so no one is shown a saved copy of the old look.
    logo: '/brand/splittyy.webp?v=2',
    cap: { face: '#0A5163', side: '#05303C' },
    kind: 'product',
    category: 'AI · iOS · Android · Web',
    world: { bg: '#37D1E6', fg: '#06262F', accent: '#0A4F61' },
    shots: {
      mobile: '/shots/splittyy-mobile.webp?v=2',
      desktop: '/shots/splittyy-desktop.webp?v=2',
      more: [
        { src: '/shots/splittyy-items.webp', alt: 'A scanned bill in Splittyy, in dark: every item next to the person who had it' },
        { src: '/shots/splittyy-friends.webp', alt: 'Friends in Splittyy, with one balance for each person' },
        { src: '/shots/splittyy-trip.webp', alt: 'A trip in Splittyy, with its budget, its receipts and who owes what' },
      ],
      note: 'The new design, with made-up people and amounts.',
    },
    demo: 'split',
    hues: ['#0A6278', '#FF6B6B'],
    highlights: [
      'Live Split: share a link or a code, and everyone taps what they had on their own phone, with no app and no account',
      'AI receipt scanning: Gemini reads the items, prices and tax from a photo, and you check them before sharing the bill out',
      'No receipt? Type the amount, tap who was there, and it is split',
      'One balance with each friend across every bill, a tap to settle, and messages between friends inside the app',
      'A whole trip in one place, with its budget, every receipt and who owes what',
      'Two currencies on one bill, with the rate worked out from the receipt',
      'Spending by month, category and place, with export to Excel, CSV and PDF on Pro',
      'Redesigned from end to end in December 2026, in light and dark, starting with the web and Google Play',
      'One codebase on the web, the App Store and Google Play, with Capacitor carrying it to the phones',
    ],
    engineering:
      'The hard part was never the splitting maths, it was consistency. Receipts arrive as images and have to become structured data reliably enough to trust, so the Gemini pipeline runs server-side in a Deno edge function and checks what it read against the total printed on the receipt, through service charges, several taxes and two currencies on one bill. Live Split puts the same bill on several phones at once: a tap on one shows on the others straight away, and a tap made with no signal is kept and sent when the signal is back. All of it runs on Supabase and Postgres, with what you loaded cached on the phone so the app still opens offline. The December 2026 redesign was a diet as well: the first download went from 477 KB to 270 KB to open the app, and from 480 KB to 197 KB for a friend joining a bill from a link. The same TypeScript codebase ships to the browser, the App Store and Google Play.',
    stack: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind',
      'shadcn/ui',
      'Zustand',
      'TanStack Query',
      'Supabase',
      'PostgreSQL',
      'Deno Edge Functions',
      'Google Gemini',
      'Capacitor',
      'Cloudflare Pages',
    ],
    links: [
      { label: 'splittyy.com', href: 'https://splittyy.com', kind: 'site' },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/splittyy-smart-bill-splitter/id6804597421',
        kind: 'store',
        store: 'apple',
      },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.splittyy.app',
        kind: 'store',
        store: 'google',
      },
      { label: '@splittyyapp', href: 'https://instagram.com/splittyyapp', kind: 'social' },
    ],
  },
  {
    id: 'eventyy',
    name: 'Eventyy',
    tagline: 'The app for people who plan events',
    blurb:
      'Guests, suppliers, money and the day itself, on the planner’s phone. Clients follow what is shared with them, and guests answer from their own invitation.',
    status: 'live',
    year: '2025 to now',
    role: 'Architect & engineer',
    // ?v=2: same names, new pictures, so no one is shown a saved copy of the old look.
    logo: '/brand/eventyy.webp?v=2',
    cap: { face: '#2F2B85', side: '#17154A' },
    kind: 'product',
    category: 'SaaS · Web',
    world: { bg: '#2F2B85', fg: '#EFEDFF', accent: '#FFB938' },
    shots: {
      mobile: '/shots/eventyy-mobile.webp?v=2',
      desktop: '/shots/eventyy-desktop.webp?v=2',
      more: [
        { src: '/shots/eventyy-day.webp', alt: 'The day itself in Eventyy: what is happening now, what is next, and one button to say it is done' },
        { src: '/shots/eventyy-invitation.webp?v=2', alt: 'A wedding invitation in Eventyy, with paper flowers around the names and a button to answer' },
        { src: '/shots/eventyy-money.webp', alt: 'The money of an event in Eventyy, in Arabic: what is paid, what is late, and the payments to come' },
      ],
      note: 'The new design, with made-up events, planners and amounts.',
    },
    demo: 'event',
    hues: ['#6E68E8', '#FFB938'],
    highlights: [
      'A first page that shows what needs you today, each line with the button that settles it',
      'The guest list pasted in one go, then who is coming, who has not answered, and who sits where',
      'Invitations that open like a small film, with their own music, photos, map and an answer button',
      'A quotation the client approves becomes the contract, and the contract becomes the payments',
      'The day step by step on every phone: what is happening now and what is next, and the rest moves along when it runs late',
      'On the day, what you tap without signal stays on the phone and goes out when the signal is back',
      'A screen for each person: the planner sees everything, the client and each supplier only their part',
      'A public page where clients can find a planner, see their work and write to them',
      'English, Arabic and French, right to left where it should be, redesigned from end to end in December 2026',
    ],
    engineering:
      'An event is run by many people who should not all see the same things, often in a place with bad signal. Those two facts shaped Eventyy. Who sees what is decided in Postgres and not on the screen: every table belongs to one planner’s office and carries its own row rules, and dozens of pgTAP test files check that one office can’t read another, and that a client or a supplier reaches only what was shared with them. For the signal, the taps that matter on the day are written on the phone first, then sent in order. Each one says what the result should be rather than what to add, so sending it twice changes nothing, and guests are not counted twice at the door. The invitation is a small page of its own, so a guest on a slow phone does not load the whole app to say yes. The December 2026 version rebuilt every screen around what needs you now, and one TypeScript codebase serves the web and, through Capacitor, phones.',
    stack: [
      'React 18',
      'TypeScript (strict)',
      'Vite',
      'Tailwind',
      'TanStack Query',
      'Zustand',
      'Supabase',
      'Postgres RLS',
      'Edge Functions',
      'i18next + RTL',
      'Capacitor',
      'Vitest',
      'pgTAP',
      'GitHub Actions',
      'Cloudflare Pages',
    ],
    links: [
      { label: 'eventyy.com', href: 'https://eventyy.com', kind: 'site' },
      { label: '@eventyyapp', href: 'https://instagram.com/eventyyapp', kind: 'social' },
    ],
  },
  {
    id: 'salonyy',
    name: 'Salonyy',
    tagline: 'Your whole salon day on one screen',
    blurb:
      'Bookings, payments, team and stock for nails, laser, beauty and spa. Clients book by themselves from one link, and the owner sees what the salon really kept.',
    status: 'live',
    year: '2025 to now',
    role: 'Architect & engineer',
    // ?v=2: same names, new pictures, so no one is shown a saved copy of the old look.
    logo: '/brand/salonyy.webp?v=2',
    cap: { face: '#4B1139', side: '#240719' },
    kind: 'product',
    category: 'SaaS · Web',
    world: { bg: '#4B1139', fg: '#FFE1E7', accent: '#FF7D9C' },
    shots: {
      mobile: '/shots/salonyy-mobile.webp?v=2',
      desktop: '/shots/salonyy-desktop.webp?v=2',
      more: [
        { src: '/shots/salonyy-book.webp', alt: 'Booking in Salonyy: the day, the person, and only the times that are free' },
        { src: '/shots/salonyy-money.webp', alt: 'Money in Salonyy: what the salon kept this month, after commission, rent and bills, and products' },
        { src: '/shots/salonyy-online.webp', alt: 'A salon’s own booking page in Salonyy, with its services and prices' },
      ],
      note: 'The new design, with a made-up salon, people and amounts.',
    },
    demo: 'salon',
    hues: ['#F2416B', '#FFD3DB'],
    highlights: [
      'The whole day on one screen: who is late, who is in the chair, who is next, and one button for what happens now',
      'Booking in three steps, who, what and when, with only the free times on offer, or the same as last time in one tap',
      'No double bookings: two phones can ask for the same person at the same minute, and only one gets the time',
      'Payment in two taps: cash, card, wallet or a bit of each, with tips, discounts, and part now and the rest later',
      'Packages chosen while the client pays, then counted down visit by visit',
      'What the salon really kept: the money taken, less products, commission, rent and bills',
      'The team side by side, with commission and tips owed to each person, days off, and roles that decide who sees what',
      'A booking page for every salon: one link or a printed code, and clients book, move or cancel by themselves',
      'One branch or several, in light and dark, redesigned from end to end in December 2026',
    ],
    engineering:
      'Most salon software is either a pretty calendar with no accounting, or an ERP nobody wants to open. Salonyy tries to be neither. The day, the till and the books are one set of data: a payment taken on the Today screen is also the commission of whoever did the work, the products that left the shelf, and a line in what the salon kept. The last word on a free time belongs to the database. When two phones ask for the same person at once, the second waits for the first, looks again, and is told the time was just taken. Phones in salons lose their signal too, so a payment lost on its way keeps the bill, and is taken once, not twice. Who may see what comes from one permission table that shapes the screens and is enforced again by row rules in Postgres. The December 2026 redesign put all of that behind one question, what happens next, and one button to answer it. The same TypeScript codebase is built for the web and, through Capacitor, for phones, with Playwright walking through booking, paying and losing the connection.',
    stack: [
      'React 18',
      'TypeScript (strict)',
      'Vite',
      'Tailwind',
      'Radix UI',
      'TanStack Query',
      'Zustand',
      'Supabase',
      'Postgres RLS',
      'Capacitor',
      'Vitest',
      'Playwright',
      'Cloudflare Pages',
    ],
    links: [
      { label: 'salonyy.site', href: 'https://salonyy.site', kind: 'site' },
      { label: '@trysalonyy', href: 'https://instagram.com/trysalonyy', kind: 'social' },
    ],
  },
  {
    id: 'rentyy',
    name: 'Rentyy',
    tagline: 'The rental office in your pocket',
    blurb:
      'A multi-tenant rental operations platform for car rental companies: the fleet, the dates, the handover, the contract, the servicing and the money.',
    status: 'live',
    year: '2026 to now',
    role: 'Architect & engineer',
    logo: '/brand/rentyy.webp',
    cap: { face: '#E8562A', side: '#A63310' },
    kind: 'product',
    category: 'Multi-tenant SaaS',
    world: { bg: '#EE6A3F', fg: '#1A0702', accent: '#FFE2C8' },
    shots: { mobile: '/shots/rentyy-mobile.webp', desktop: '/shots/rentyy-desktop.webp' },
    demo: 'rent',
    hues: ['#E8562A', '#F0A868'],
    highlights: [
      'The fleet with its photos, papers and rate plans, where registration, insurance and inspection expiry watch themselves',
      'A timeline board of the whole fleet: what is out, what is back today, and where the gaps are',
      'Pricing as a list of periods rather than three fixed columns, with a quote engine that picks the cheapest legal combination and shows its reasoning',
      'Handover and return wizards: photos, odometer, fuel and damage pinned onto a diagram of the car, resumable if the phone rings halfway through',
      'A return that diffs itself against the handover: kilometres driven, fuel used, and every mark that was not there before',
      "Contracts printed from a template, or overlaid onto the company's own preprinted paper so only the values land in the boxes",
      'Servicing due by date or by odometer, and traffic fines that attach themselves to whoever had the keys that minute',
      'A white-labelled public page where a stranger browses the fleet for their dates with no account at all',
    ],
    engineering:
      "A rental office argues about two things: who had the car on those dates, and what it looked like when it left. Both are settled below the interface. Overlapping rentals are impossible at the database, a GiST exclusion constraint over the vehicle and the date range rather than a screen that checks first, because two agents quoting the same car for the same week is an ordinary Tuesday. Condition is captured as damage markers in normalised coordinates on a car diagram, so a mark lands in the same place on a phone and on a printed report, and every handover carries the last known condition forward instead of redrawing the car from nothing. Tenancy is RLS with a lesson attached: a policy declared for all also covers SELECT in Postgres, so gating only the membership helper had left every table readable through its own write policy. The isolation suite caught that, and a test pins it now. Nothing about the first client's business is in the code either. Currency, VAT, rate periods, deposits, fuel policy, contract wording and branding are rows, so a change of mind after a meeting is a settings screen rather than a migration.",
    stack: [
      'React 18',
      'TypeScript (strict)',
      'Vite',
      'Tailwind',
      'TanStack Query',
      'Zustand',
      'react-hook-form + zod',
      'Supabase',
      'Postgres RLS',
      'pgTAP',
      'Edge Functions',
      'Capacitor',
      'PWA',
      'Playwright',
      'Cloudflare Pages',
      'GitHub Actions',
    ],
    links: [
      { label: 'rentyy.net', href: 'https://rentyy.net', kind: 'site' },
      { label: '@rentyyapp', href: 'https://instagram.com/rentyyapp', kind: 'social' },
    ],
  },
  {
    id: 'stackup',
    name: 'StackUp: Street to Skyline',
    tagline: 'A life game about building wealth',
    blurb:
      'You start with $20 and a backpack, and work your way to a first car and a front door of your own. The first two of eight chapters are built.',
    status: 'building',
    year: '2025 to now',
    role: 'Designer & engineer',
    // ?v=2: same name, new picture, so no one is shown a saved copy of the old look.
    logo: '/brand/stackup.webp?v=2',
    cap: { face: '#4FB0FB', side: '#2270B0' },
    kind: 'product',
    category: 'Mobile game',
    world: { bg: '#74C4FF', fg: '#231A4E', accent: '#4527A8' },
    shots: {
      mobile: '/shots/stackup-mobile.webp',
      more: [
        { src: '/shots/stackup-kitchen.webp', alt: 'A shift at the burger place in StackUp: a ticket to follow, layer by layer, and meat on the grill' },
        { src: '/shots/stackup-bank.webp', alt: 'The bank in StackUp: savings of $420 that grow a little every night, loans, and a home to save for' },
        { src: '/shots/stackup-flat.webp', alt: 'Your own flat in StackUp at night, on two floors, with the furniture you bought' },
      ],
      note: 'Screens from the version in development.',
    },
    demo: 'stack',
    hues: ['#FFCB3D', '#4FB0FB'],
    highlights: [
      'A day has three parts: work in the morning, help a neighbour in the afternoon, and decide in the evening what the money is for',
      'Five jobs, each one a small game of its own: pour coffee, ride with parcels, stack a building, drive a taxi, cook burgers',
      'Ten neighbours to help out, and each one gives something back that lasts',
      'Things that earn while you sleep, from half a lemonade stand to a washing machine and a second taxi',
      'A bank that shows how money works: savings that grow every night, loans with a price, and a home loan you have to earn',
      'A surprise at night, with a choice that costs something: a lost wallet, a friend in need, an offer too good to be true',
      'A room above the corner shop, then a flat of your own, filled with the things you bought',
      'Maya, a practice rival who is after the same car and the same flat',
      'Two chapters of a planned eight can be played today, in the test version. It is not in the stores yet',
    ],
    engineering:
      'StackUp began as an idle game, and in December 2026 I started it again as a game about a life. The numbers had to teach something true: work pays, savings grow slowly, a loan costs more than it gives, and the things you own are what change your pace. So the rules live apart from the drawing, and simulated players of different skill run through them to show how many days the car and the flat really take. A second test plays whole lives through the real screens, then taps at random to look for a way to break them, and lives saved by earlier versions are opened to check that nothing is lost. The town is real 3D, drawn with three.js. Every person, building and object is modelled in code for this game, with no outside models, and the music and sounds are generated in code too. All of it packs into one page that needs no connection, inside a small Android app for testing.',
    stack: ['TypeScript', 'three.js', 'WebGL', 'Canvas 2D', 'Web Audio', 'esbuild', 'Android', 'Simulation tests'],
    links: [],
  },
  {
    id: 'alpha',
    name: 'Alpha Supplements',
    tagline: 'Custom Shopify storefront',
    blurb:
      'A bespoke dark, high-contrast commerce theme built for a gym and supplements audience.',
    status: 'delivered',
    year: '2025',
    role: 'Design & build',
    logo: '/brand/alpha.webp',
    cap: { face: '#D23B33', side: '#8A1A16' },
    kind: 'build',
    category: 'Shopify storefront',
    world: { bg: '#1A1414', fg: '#FFF1EC', accent: '#D7FF3A' },
    shots: { mobile: '/shots/alpha-mobile.webp', desktop: '/shots/alpha-desktop.webp' },
    hues: ['#FF4D4D', '#FFB020'],
    highlights: [
      'A custom "Alpha" design layer built on Shopify Dawn 15.5 as a foundation',
      'Dark, high-contrast art direction aimed squarely at a gym audience',
      'Design layer isolated from Dawn internals, so upstream theme upgrades stay tractable',
      'Two-way GitHub and Shopify sync: pushes to main deploy, theme-editor edits commit back',
      'Local development against live store data with hot reload, writing nothing to production',
    ],
    engineering:
      "The constraint here is maintenance, not looks. Forking a Shopify theme and editing it freely is how stores end up permanently stranded on an old version, so the bespoke layer sits deliberately apart from Dawn's internals and Dawn can be upgraded without unpicking the design. Deployment has no CI and no secrets: Shopify pulls from the repository directly, and the fact that theme-editor changes commit back to main is treated as expected behaviour rather than a conflict to fight.",
    stack: ['Shopify', 'Liquid', 'Dawn 15.5', 'CSS', 'JavaScript', 'Shopify CLI'],
    // Delivered work: shown with its pictures, without a link.
    links: [],
  },
  {
    id: 'hotw',
    name: 'Home of the Watches',
    tagline: 'Editorial commerce for collectors',
    blurb:
      'A luxury watch storefront for a client, where every listing is a story: provenance, condition, calibre and era.',
    status: 'live',
    year: '2025 to now',
    role: 'Design & build, client project',
    logo: '/brand/hotw.webp',
    cap: { face: '#F3E7C9', side: '#B99F63' },
    kind: 'build',
    category: 'Shopify storefront',
    world: { bg: '#2A2416', fg: '#F6ECD2', accent: '#C9A227' },
    shots: { mobile: '/shots/hotw-mobile.webp', desktop: '/shots/hotw-desktop.webp' },
    hues: ['#C9A227', '#8E7B3F'],
    highlights: [
      'An "Aged Patina" luxury design system built on Shopify Craft',
      'Editorial homepage with featured timepieces, brand story and journal',
      'Collector-grade product pages carrying reference, era, movement, case diameter and lug width',
      'A full condition report covering dial, case, crown, crystal, movement and strap, plus box and papers',
      'Historical background, restoration details and provenance for each watch',
      'Brand taxonomy mega-menu, faceted filtering, SEO and structured data',
    ],
    engineering:
      'Selling a vintage watch is selling trust, so the product page had to carry far more than a price and a photo. Every collector-grade field, from reference and calibre through condition per component to restoration history and provenance, is a Shopify metafield the template reads and hides gracefully when empty. The merchant can list a watch with three facts or with thirty, and the page stays composed either way. Brand comes from the vendor field, so the eyebrow, the cards and the mega-menu taxonomy all stay in sync from one source.',
    stack: ['Shopify', 'Liquid', 'Craft theme', 'Metafields', 'Structured data', 'CSS', 'JavaScript'],
    links: [
      {
        label: 'homeofthewatches.com',
        href: 'https://homeofthewatches.com',
        kind: 'site',
      },
    ],
  },
  {
    id: 'elastick',
    name: 'E-Lastick',
    tagline: 'Smart gear, tested before it ships',
    blurb:
      'A storefront for a gadget retailer in Lebanon: tech for the phone, the car and the home, tested before it is listed and delivered anywhere in the country.',
    status: 'delivered',
    year: '2026',
    role: 'Design & build, client project',
    logo: '/brand/elastick.webp',
    cap: { face: '#1F4687', side: '#102A56' },
    kind: 'build',
    category: 'Shopify storefront',
    world: { bg: '#193B74', fg: '#F2F6FF', accent: '#F4721D' },
    shots: { mobile: '/shots/elastick-mobile.webp', desktop: '/shots/elastick-desktop.webp' },
    hues: ['#F4721D', '#193B74'],
    highlights: [
      "A bespoke design layer over Shopify Horizon, in the brand's navy and orange",
      'Shopping by category, the way people actually shop: tech and gadgets, home essentials, kitchen and toys',
      'A statement whose words light up in turn as it scrolls into view, and that stays readable if the script never runs',
      'A header that settles into a solid bar once the page moves, with a hairline tracking how far down you are',
      'Dark sections found at runtime and given a quiet texture, even after the merchant recolours one in the editor',
      'Delivery and returns promised in the announcement bar, on the home page and again beside Add to cart',
      'A cart count that pops when it changes, so adding something registers even with the drawer closed',
    ],
    engineering:
      "Shopify's Horizon theme does not sit still. It swaps section markup on filtering, on pagination and live in the theme editor, and on a desktop the page scrolls inside a wrapper rather than the window, so a motion layer written the obvious way breaks in every one of those places. This one is written defensively instead. Nothing starts hidden: the statement's words are fully readable in the markup and only dim once an observer exists that is guaranteed to light them again, anything on screen at first paint appears at once with no fade, and a failsafe shows whatever is still hidden while it sits in view. A single frame-throttled handler drives the header state, the progress hairline and the hero parallax through two custom properties and one attribute, and it listens in the capture phase but only to the page's own scroller, so a product carousel can never move the progress bar. A tone pass reads the background colour Horizon actually computed for each section and textures only the dark ones, then runs again whenever the merchant recolours a section in the editor, so the design survives a client changing their mind.",
    stack: ['Shopify', 'Liquid', 'Horizon 4.1', 'CSS', 'JavaScript'],
    // Delivered work: shown with its pictures, without a link.
    links: [],
  },
  {
    id: 'flow',
    name: 'Flow Clothing',
    tagline: 'Quiet fronts, statement backs',
    blurb:
      'A storefront for an independent streetwear label: graphic tees, hoodies, quarter zips and matching sets, cut unisex, with the story printed on the back.',
    status: 'live',
    year: '2026 to now',
    role: 'Design & build, client project',
    logo: '/brand/flow.webp',
    cap: { face: '#2238F0', side: '#0F1C96' },
    kind: 'build',
    category: 'Shopify storefront',
    world: { bg: '#1B2FE0', fg: '#F3F5FF', accent: '#FF5A1F' },
    shots: { mobile: '/shots/flow-mobile.webp', desktop: '/shots/flow-desktop.webp' },
    hues: ['#1B2FE0', '#FF5A1F'],
    highlights: [
      "The label's electric blue carried through the colour schemes, with buttons that turn orange under the cursor",
      'Tees, hoodies, quarter zips and matching sets of tee and shorts, with unisex sizing from XXS to 3XL',
      'Collections that cut across the lines: All Black, Car Club and a Summer Capsule',
      'A hero with separate desktop and mobile crops, so the banner is composed for each screen rather than cropped by chance',
      "A ticker running the sets' mantras: No Rush, Less Noise More Life, Stay Quiet Move Sharp",
      'Product pages that describe the back as carefully as the front, since that is where the print lives',
    ],
    engineering:
      "A label this size does not need a custom theme so much as a disciplined one. The home page is assembled entirely from Horizon's own sections and blocks, configured rather than rewritten: a hero with its two crops, a ticker, product rails, a collection grid and the brand story. The identity lives in the colour schemes and in the catalogue itself, tagged by colour, cut, mood and print, and sliced into collections that cross both lines. Staying inside the theme's building blocks keeps the store in the owner's hands: a new banner, a reordered home page or a collection pushed to the front is a job for the theme editor rather than for a developer.",
    stack: ['Shopify', 'Horizon 3.5', 'Theme editor', 'Colour schemes', 'Collections', 'Product tags'],
    links: [
      {
        label: 'Flow Clothing store',
        href: 'https://zqbmay-5c.myshopify.com',
        kind: 'site',
      },
    ],
  },
  {
    id: 'bits',
    name: 'BITS Events',
    tagline: 'A catalogue that ends in a message',
    blurb:
      'A single page for an event entertainment business in Lebanon, built so a visitor pictures their own evening and then reaches for WhatsApp.',
    status: 'live',
    year: '2026',
    role: 'Design & build, client project',
    logo: '/brand/bits.webp',
    cap: { face: '#3A2E1D', side: '#1D150A' },
    kind: 'build',
    category: 'Website',
    world: { bg: '#EBDCC0', fg: '#2A2012', accent: '#8A6424' },
    shots: { mobile: '/shots/bits-mobile.webp', desktop: '/shots/bits-desktop.webp' },
    hues: ['#C2984E', '#EBDCC0'],
    highlights: [
      'One scrolling journey through five worlds: photography, stations, games, entertainment and the small details',
      'Every word on the site, and which photograph belongs to which experience, lives in one JSON file',
      'A Python pipeline rendering WebP at four widths per photograph, each with a blurred placeholder inlined so nothing pops in',
      '27 WhatsApp links, each prefilled with the experience the visitor was reading about',
      'A 48 photograph gallery in a tilted editorial masonry, with a keyboard and swipe lightbox',
      'Zero third-party requests: self-hosted subset fonts, no analytics, no embeds, no CDN',
      'Only the client\'s own photographs, several of them frames lifted from his event videos',
    ],
    engineering:
      "The brief arrived with hard rules: no prices anywhere, no cart or checkout language, and one phone number that every enquiry has to reach. Rules that live in a document get broken by the third edit, so these live in a check script that fails the build on a currency amount, a buy word, a missing alt attribute, a third-party host, or a WhatsApp link pointing anywhere but the client's number. The site itself is deliberately unfashionable: no framework, no server, no build step in CI. A Python pass turns the client's originals into responsive WebP, writes the page from that one file of copy, and the output is committed, so deploying is a file copy that cannot fail on a dependency.",
    stack: [
      'HTML',
      'CSS',
      'JavaScript',
      'Python',
      'Pillow',
      'WebP',
      'Structured data',
      'Cloudflare Pages',
    ],
    links: [
      { label: 'bitsevents.net', href: 'https://bitsevents.net', kind: 'site' },
      { label: '@bits_events.lb', href: 'https://instagram.com/bits_events.lb', kind: 'social' },
    ],
  },
  {
    id: 'mss',
    name: 'My Selling Store',
    tagline: 'A marketplace for collectibles',
    blurb: 'A marketplace I am building for a client. It is in progress, and its doors open soon.',
    status: 'building',
    year: '2026 to now',
    role: 'Design & build, client project',
    logo: '/brand/mss.webp',
    cap: { face: '#FFFDF8', side: '#C9A77C' },
    kind: 'build',
    category: 'Marketplace',
    world: { bg: '#FAF5EE', fg: '#14213D', accent: '#A81128' },
    hues: ['#A81128', '#CA9B2D'],
    badge: 'Opening soon',
    // Still closed to the public: what it does, how it is built and its address
    // go here once it opens.
    highlights: [],
    stack: [],
    links: [],
    shots: {
      mobile: '/shots/mss-mobile.webp',
      desktop: '/shots/mss-desktop.webp',
      more: [
        { src: '/shots/mss-list.webp', alt: 'A collection in My Selling Store, with its filters' },
        { src: '/shots/mss-item.webp', alt: 'One item in My Selling Store' },
      ],
      note: 'From the demo shop, with sample items.',
    },
  },
];

/** A key on the opening screen's keypad: what I build, and where to read about it. */
export interface HeroKey {
  id: string;
  name: string;
  /** Finishes the sentence "I build ...". */
  what: string;
  /** One line after the name, in the link under the sentence. */
  line: string;
  /** The section of the page that the link goes to. */
  to: string;
  /** Column and row on the keypad, and how many of each it takes. */
  at: [number, number];
  span?: [number, number];
  cap: string;
  side: string;
  ink: string;
  /** The light under the key when it is down; the cap's own colour unless given. */
  glow?: string;
}

/** The first one is the big one, and the one that the keypad rests on. */
export const heroKeys: HeroKey[] = [
  {
    id: 'beityy',
    name: 'Beityy',
    what: 'smart homes',
    line: 'the whole house in one calm app',
    to: 'work-beityy',
    at: [0, 0],
    span: [2, 2],
    cap: '#0E1A33',
    side: '#060C1A',
    ink: '#EEF4FF',
    glow: '#8F7CFF',
  },
  {
    id: 'splittyy',
    name: 'Splittyy',
    what: 'AI apps',
    line: 'tap what you had, see what you owe',
    to: 'work-splittyy',
    at: [2, 0],
    cap: '#37D1E6',
    side: '#148294',
    ink: '#06262F',
  },
  {
    id: 'eventyy',
    name: 'Eventyy',
    what: 'event platforms',
    line: 'the app for people who plan events',
    to: 'work-eventyy',
    at: [3, 0],
    cap: '#3B36A3',
    side: '#1A1756',
    ink: '#FFFFFF',
    glow: '#FFB938',
  },
  {
    id: 'salonyy',
    name: 'Salonyy',
    what: 'salon software',
    line: 'the whole salon day on one screen',
    to: 'work-salonyy',
    at: [2, 1],
    cap: '#5D1746',
    side: '#2B0920',
    ink: '#FFD3DB',
    glow: '#F2416B',
  },
  {
    id: 'rentyy',
    name: 'Rentyy',
    what: 'rental systems',
    line: 'the rental office in your pocket',
    to: 'work-rentyy',
    at: [3, 1],
    cap: '#F0673A',
    side: '#A83A16',
    ink: '#2A0A02',
  },
  {
    id: 'stackup',
    name: 'StackUp',
    what: 'life games',
    line: 'from $20 to your own front door',
    to: 'work-stackup',
    at: [0, 2],
    cap: '#FFD35C',
    side: '#BE901C',
    ink: '#2A1500',
  },
  {
    id: 'stores',
    name: 'Client builds',
    what: 'online stores',
    line: 'storefronts for brands that sell',
    to: 'builds',
    at: [1, 2],
    cap: '#4C6BFF',
    side: '#2138A8',
    ink: '#FFFFFF',
  },
  {
    id: 'iris',
    name: 'IRIS',
    what: 'insurance ERPs',
    line: 'the day job, at 30+ insurers',
    to: 'career',
    at: [2, 2],
    span: [2, 1],
    cap: '#8FE6C4',
    side: '#4A9C7C',
    ink: '#0B2C1F',
  },
];

export interface Venture {
  id: string;
  name: string;
  kind: string;
  handle: string;
  href: string;
  body: string;
  logo: string;
  hues: [string, string];
}

/** The work that is not software. */
export const ventures: Venture[] = [
  {
    id: 'lensandshot',
    name: 'Lens and Shot',
    kind: 'Photography',
    handle: '@lensandshot',
    href: 'https://instagram.com/lensandshot',
    logo: '/brand/lensandshot.webp',
    hues: ['#8FB8FF', '#C7D8F5'],
    body: 'Photography is the other way I look at things, and the one habit I have kept the longest. I shoot whenever I get the chance and publish the work at @lensandshot. Different craft, same instinct: frame it properly, wait for the moment, keep what earns its place.',
  },
  {
    id: 'ishrakati',
    name: 'Ishrakati',
    kind: 'Skincare brand',
    handle: '@ishrakati',
    href: 'https://instagram.com/ishrakati',
    logo: '/brand/ishrakati.webp',
    hues: ['#F2B8C6', '#E8D5B7'],
    body: 'Ishrakati is my own skincare brand. It is where the work is product, brand and audience instead of schema and deployment, and it keeps me close to the commercial side of building something: what people actually want, how you say it, and what makes them come back.',
  },
];

export interface Capability {
  title: string;
  body: string;
  points: string[];
  /** Which icon its key carries (Skills.tsx). */
  icon: 'blocks' | 'database' | 'layers' | 'brain' | 'panels' | 'house' | 'users';
}

export const capabilities: Capability[] = [
  {
    title: 'Product & delivery leadership',
    icon: 'users',
    body:
      'What gets built, the team that builds it, and the client conversation about both. Product Owner and Development Team Lead at once.',
    points: [
      'From requirements to release note',
      'Mentoring juniors to ownership',
      'Code review standards that cut bugs 40%',
      'Kanban / Jira agile delivery',
    ],
  },
  {
    title: 'Software & solution architecture',
    icon: 'blocks',
    body:
      'Designing systems that survive contact with real clients, real regulation and real data volumes, then explaining them to the people paying for them.',
    points: [
      'Enterprise ERP module design',
      'Multi-tenant SaaS from the schema up',
      'Domain modelling for regulated industries',
      'Requirements, solution design, release',
    ],
  },
  {
    title: 'Enterprise backend',
    icon: 'database',
    body:
      'Seven years inside an insurance ERP: policy administration, underwriting, claims, accounting, collections, reinsurance and the integrations around them.',
    points: [
      'C#, VB.NET, .NET Framework & Core',
      'SQL Server at 1TB+ scale',
      'Performance tuning & query optimisation',
      'REST APIs and third-party integrations',
    ],
  },
  {
    title: 'Full-stack product',
    icon: 'layers',
    body:
      'Complete products built alone: database, security model, API, interface, deployment, app store. Web and mobile from one codebase.',
    points: [
      'React 18 + TypeScript (strict)',
      'Supabase / PostgreSQL with RLS',
      'Capacitor & Expo for iOS + Android',
      'Cloudflare Pages, GitHub Actions, CI/CD',
    ],
  },
  {
    title: 'AI integration',
    icon: 'brain',
    body:
      'AI as an engineered layer rather than a bolt-on demo: provider abstractions, structured extraction, and a fallback for every failure mode.',
    points: [
      'Vision to structured-data pipelines',
      'Provider-agnostic gateways',
      'Prompt engineering with schemas',
      'AI-assisted development workflows',
    ],
  },
  {
    title: 'Interface & experience',
    icon: 'panels',
    body:
      'Products that feel like Linear or Stripe, not like enterprise software. Responsive, accessible, internationalised and RTL-ready.',
    points: [
      'Design systems with Tailwind + Radix',
      'Motion design with Framer Motion',
      'i18n and full RTL from day one',
      'Touch-safe, offline-capable UX',
    ],
  },
  {
    title: 'Home & building automation',
    icon: 'house',
    body:
      'The same instinct pointed at a building instead of a browser. A Zigbee mesh, a hub that keeps thinking with the internet unplugged, and a house that responds to state rather than waiting for somebody to open an app.',
    points: [
      'Sonoff & Zigbee mesh networks',
      'Local-first hubs, no cloud dependency',
      'Lighting, climate, access & sensors',
      'Scenes, schedules & presence automation',
    ],
  },
];

export const toolkit: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['C#', 'VB.NET', 'SQL', 'TypeScript', 'JavaScript'] },
  { group: 'Frameworks', items: ['.NET Framework', '.NET Core', 'ASP.NET', 'React', 'Vite', 'Expo', 'Capacitor'] },
  {
    group: 'Frontend',
    items: ['TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Radix', 'Framer Motion', 'Zustand', 'TanStack Query'],
  },
  { group: 'Backend & data', items: ['SQL Server', 'PostgreSQL', 'Supabase', 'Edge Functions', 'pgvector', 'RLS'] },
  { group: 'AI', items: ['Google Gemini', 'AI integrations', 'Prompt engineering', 'AI-assisted development'] },
  { group: 'Cloud & CI', items: ['Google Cloud', 'Cloudflare Pages', 'GitHub Actions', 'EAS Build'] },
  {
    group: 'Home automation',
    items: ['Zigbee', 'Sonoff', 'Zigbee2MQTT', 'Home Assistant', 'MQTT', 'Smart switches & sensors'],
  },
  { group: 'Reporting', items: ['Crystal Reports', 'ComponentOne', 'DevExpress'] },
  { group: 'Tools', items: ['Visual Studio', 'SSMS', 'Git', 'GitHub', 'Jira', 'Postman', 'Swagger'] },
  {
    group: 'Practice',
    items: ['REST APIs', 'Agile', 'Kanban', 'Code review', 'CI/CD', 'Solution architecture', 'Performance tuning'],
  },
];

export const marqueeItems = [
  'C#',
  '.NET',
  'SQL Server',
  'TypeScript',
  'React',
  'Supabase',
  'PostgreSQL',
  'RLS',
  'Gemini',
  'Capacitor',
  'Expo',
  'Tailwind',
  'Edge Functions',
  'Cloudflare',
  'GitHub Actions',
  'REST APIs',
  'Shopify',
  'Zigbee',
  'Home Assistant',
  'Solution Architecture',
];

export const statusLabel: Record<Status, string> = {
  live: 'Live',
  building: 'In development',
  delivered: 'Delivered',
};

/** The running order of the page, used by the dock, the index and the header. */
export const chapters = [
  { id: 'top', label: 'Hello' },
  { id: 'products', label: 'My products' },
  { id: 'builds', label: 'Client builds' },
  { id: 'career', label: 'The day job' },
  { id: 'skills', label: 'What I do' },
  { id: 'beyond', label: 'Beyond code' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

/**
 * The colour world each section turns the page into. Products and builds bring
 * their own, from the project data.
 */
export const worlds = {
  studio: { bg: '#EFEDF5', fg: '#15121F', accent: '#5B3DF5' },
  lilac: { bg: '#E4DCFF', fg: '#1B1433', accent: '#5B3DF5' },
  ink: { bg: '#15121D', fg: '#FBF4EA', accent: '#FFB020' },
  cream: { bg: '#FFF4E4', fg: '#1E1730', accent: '#B0370B' },
  mint: { bg: '#CFF3E0', fg: '#0D2A1E', accent: '#13795B' },
  midnight: { bg: '#0D1430', fg: '#EAF1FF', accent: '#FFC861' },
  sky: { bg: '#DCE8FF', fg: '#0D1A3A', accent: '#2F5BD3' },
  peach: { bg: '#FFE3D3', fg: '#2B1410', accent: '#D6336C' },
  orange: { bg: '#FF6B2C', fg: '#1C0A02', accent: '#1C0A02' },
} satisfies Record<string, World>;
