// src/data/portfolioData.js
// Single Source of Truth for Harshit Agarwal's Executive Portfolio

// LinkedIn recommendations (Status: VISIBLE), quoted verbatim.
// Shape: { quote, name, title, company, relationship? }
export const TESTIMONIALS = [
  {
    quote:
      'I was a student mentor for Harshit Agarwal for the Product Management Certification Program with Duke ce & upGrad, He displayed commendable Product Management skills by quickly absorbing concepts to simultaneously implement them in his numerous Assignments & Industry Project , I am sure that he will make us all proud by growing to be a successful Product Leader in his career',
    name: 'Sayli Mestry - Pednekar',
    title: 'Analyst',
    company: 'JPMorganChase',
    relationship: 'LinkedIn · Feb 2021',
  },
  {
    quote:
      "He is Hard Working and Quick Lerners for sure. Harshit, being a great team member also a wonderful member. He just mixed with the team so quick as a person. As a profession, he knows about products well, he goes into the deep of Domains to come over the top of any product.  He is sincere, honest and a wonderful persona and professional to be in any one's team.  I really wish him a great future.",
    name: 'Gowrav Vishwakarma ( गौरव विश्वकर्मा )',
    title: 'Chief Technology Officer',
    company: 'Ankpal',
    relationship: 'LinkedIn · May 2020',
  },
  {
    quote:
      'Harshit is a wonderful colleague to work with, a quick learner and knows product management concepts well. He is a good team player, understands the requirements well enough and is meticulous in every task he performs. I have seen him hone his skills rapidly and with firm determination. Very few people I have worked with are as much committed to work and learning as Harshit has been. He is a rockstar product manager in the making and will surely go miles carrying the same enthusiasm forward and with the right team to work with.',
    name: 'Parth Amin',
    title: 'Senior Product Manager, Innovation',
    company: 'Cognizant',
    relationship: 'LinkedIn · May 2020',
  },
  {
    quote:
      'Harshit showed a lot of follow through and perservance in his role as our Channel Strategy and BD intern. He is a quick learner and eager to show results.',
    name: 'Shiva Venkatraman',
    title: 'CEO | Venture Building | LP | Scale up | Accelerator',
    company: 'Varidus',
    relationship: 'LinkedIn · Aug 2018',
  },
];

export const PERSONAL_INFO = {
  name: 'Harshit Agarwal',
  role: 'Product Manager · Founder · AI Builder',
  tagline: '7+ years building enterprise fintech, SaaS & AI products. Product Manager @ Tekion Corp, former product lead @ Tally Education & Shiprocket, and founder of Trippy, FixIT & Usefolio.',
  location: 'Bengaluru, Karnataka, India • Global Remote',
  email: 'hello@harshit.buzz',
  website: 'https://harshit.buzz',
  linkedin: 'https://www.linkedin.com/in/1997agarwal/',
  github: 'https://github.com/1997agarwal',
  twitter: 'https://x.com/1997agarwal',
  medium: 'https://medium.com/@1997agarwal',
  avatarUrl: '/avatar.webp',
  yearsExperience: '7+',
  usersScaled: 'Over 1M+',
  awardsCount: '7',
  venturesCount: '6',
  openSourceCount: '6',
  communityFollowers: '15K+'
};

// Content for the 7-second recruiter Quick View in the resume modal
export const QUICK_VIEW = {
  headline: 'Product Manager · Founder · AI Builder · 7+ years',
  summary: '7+ years building software for businesses: payments and collections for car dealerships at Tekion, a learning platform for 500K+ students at Tally, and my startups Trippy (Consumer AI), FixIT (B2B SaaS) & Usefolio (open-source FinEd). I also build AI tools.',
  stats: [
    { value: '500K+', label: 'students on the learning platform I launched at Tally' },
    { value: '$1.5–2M', label: 'projected yearly revenue from Tekion\'s new payments product' },
    { value: '40K+', label: 'online sellers supported at Shiprocket' },
    { value: '50→30%', label: 'checkout drop-off after my redesign at Frendy' }
  ],
  building: 'Founder of Trippy (Consumer AI) & FixIT (B2B SaaS) · Usefolio (MIT open-source FinEd, live) · 6 commercial platforms · 6 open-source AI tools (SpecForge, ContextPrism, ReverseUI) · Team hackathon: Owlditor (Dec 2026)',
  topAwards: [
    'Tekion Recognition Award (2025)',
    'Tally All Star Award (H2, Mar 2024)',
    'Top 5 Startup Ideas in India, NITI Aayog (2017)'
  ]
};

export const METRICS = [
  { label: 'Awards & Honors', value: '7', suffix: 'Accolades', desc: 'Tekion, 4 at Tally, NITI Aayog & Techfest IIT Bombay' },
  { label: 'Product Builds', value: '6', suffix: 'Platforms', desc: 'StartupOS, DupeScout, BusinessPay, CollabKaro, Housy, Hinged' },
  { label: 'Open Source AI DevTools', value: '6', suffix: 'Public Tools', desc: 'SpecForge, ContextPrism, TicTacCourt, BrainGym, RoastHub, ReverseUI' },
  { label: 'LinkedIn Community', value: '15K+', suffix: 'Followers', desc: 'Followers on LinkedIn' },
];

export const TRIPPY_FOUNDER_SPOTLIGHT = {
  name: 'Trippy',
  brandOrg: 'Nomad-Tribe',
  founderRole: 'Founder & Systems Architect',
  category: 'TravelTech AI & Social Network',
  model: 'Company · Private',
  stage: 'EARLY RELEASE',
  tagline: 'AI-Powered Solo Travel Network & Host Operating System',
  mission: 'Going solo does not mean going alone.',
  problem: 'Solo travelers face high emotional friction (loneliness, safety anxiety, and poor group chemistry), while community tour hosts, bike clubs, and hostels suffer from fragmented discovery, manual WhatsApp coordination, and high platform commissions.',
  solution: 'India-first social travel network pairing travelers on overlapping dates with multi-attribute compatibility scoring. Built as a family of specialized surfaces: Consumer Matchmaker, Motorcycle & Road Trip Live Telemetry Hub, Hostel Guest Connect, and Partner Host CRM.',
  pillars: [
    { label: 'Compatibility-Led Matching', desc: 'Travelers paired on dates, vibe and travel style' },
    { label: 'Safety by Design', desc: 'Live telemetry, SOS alerts and verified hosts' },
    { label: 'Zero-Commission Hosts', desc: 'Direct bookings, no platform fees' },
    { label: 'India-First Network', desc: 'Built for Indian routes, hostels and communities' }
  ],
  resumeSummary: 'Conceptualized and architected Trippy, an AI-powered solo travel matching & tour host CRM platform. Formulated multi-attribute compatibility scoring, motorcycle live GPS telemetry, and hostel pre-arrival connect across decoupled production surfaces. Currently in early release, ahead of corporate entity incorporation and pre-seed fundraising.',
  surfaces: [
    { name: 'Consumer Matchmaker', desc: 'Compatibility & vibe overlap scoring for solo travelers' },
    { name: 'Bike & Road Trip Hub', desc: 'Live GPS telemetry, waypoint logs & emergency SOS alerts' },
    { name: 'Hostel Group Connect', desc: 'Pre-arrival guest matching for Zostel, GoStops, & Moustache' },
    { name: 'Partner Host CRM', desc: 'Itinerary builder, direct booking lead capture & zero platform fees' },
    { name: 'Trust & Safety Admin', desc: 'Role-based access, verified host stamps, and immutable event ledger' }
  ],
  techStack: ['React 18 SPA', 'Node 22 Express', 'node:sqlite (PostgreSQL in progress)', 'Docker / Cloud Run', 'Vite Satellite'],
  liveUrl: 'https://nomad-tribe.github.io/trippy-website/'
};

export const FIXIT_FOUNDER_SPOTLIGHT = {
  name: 'FixIT',
  brandOrg: 'Technocrat-Tribe',
  founderRole: 'Founder & Systems Architect',
  category: 'B2B SaaS & Developer Reliability',
  model: 'Company · Private',
  stage: 'EARLY RELEASE',
  tagline: 'Feedback-to-Fix B2B SaaS Platform & Bounty Escrow Engine',
  mission: 'Report it once. See it fixed. Get paid for the fix.',
  problem: 'Users hit bugs and UX friction daily, venting in public app store reviews, X/Twitter, and Reddit instead of reporting them. Product teams receive noisy, non-reproducible complaints without telemetry, causing customer churn and star rating collapse. Meanwhile, external engineers and solvers have no mechanism to submit fixes and get compensated.',
  solution: 'Three-sided B2B platform connecting product teams, users, and external solvers. Combines structured user reporting (with token-cosine auto-deduplication & proof-of-work spam protection), an enterprise triage command center (priority scoring & Linear/GitHub export), and an escrow-backed bounty solution marketplace with transparent 75/10/15 revenue split.',
  pillars: [
    { label: 'Structured Ingestion', desc: 'Auto-dedup, telemetry capture & embeddable widget' },
    { label: 'Triage Command Center', desc: 'Transparent priority scores & Linear/GitHub export' },
    { label: 'Bounty Escrow Marketplace', desc: '75% solver / 10% reporter / 15% platform split' },
    { label: 'Double-Entry Balanced Ledger', desc: 'Prepaid company balance with strict escrow holds' }
  ],
  resumeSummary: 'Conceptualized and architected FixIT, a three-sided feedback-to-fix B2B SaaS platform connecting companies, reporters, and external solvers. Formulated token-cosine auto-deduplication, triage command center with priority scoring and Linear/GitHub export, and double-entry balanced escrow ledger engine with 75/10/15 revenue split. Built with React 19, Tailwind CSS v4, Express 5, and node:sqlite (78 automated tests passing). Currently in early release, ahead of pre-seed fundraising.',
  surfaces: [
    { name: 'Triage Command Center', desc: 'Ranked issue queue, status notes & Linear/GitHub sync' },
    { name: 'Reporter Feedback Portal', desc: 'Structured bug filing, auto-dedup & embeddable widget.js' },
    { name: 'Solver Bounty Marketplace', desc: 'Claim bounties, submit patches & earn a 75% share of escrowed bounties' },
    { name: 'Customer Support Desk', desc: 'Private customer conversations, overdue flags & reply templates' },
    { name: 'Fixit Ops & Ledger Console', desc: 'KYC identity reviews, double-entry ledger & dispute resolution' }
  ],
  techStack: ['React 19 SPA', 'Tailwind CSS v4', 'Express 5 API', 'node:sqlite (78 Tests)', 'TypeScript Strict'],
  liveUrl: 'https://technocrat-tribe.github.io/FixIT-Website/'
};

export const USEFOLIO_FOUNDER_SPOTLIGHT = {
  name: 'Usefolio',
  brandOrg: '1997agarwal',
  founderRole: 'Creator & Product Architect',
  category: 'Consumer FinEd & Markets',
  model: 'Open Source · MIT',
  license: 'MIT',
  stage: 'LIVE',
  tagline: 'Everyday Indian Brands to Listed Companies, in Plain English',
  mission: "Know who's behind what you use.",
  problem: 'Beginner investors hit a wall of candlesticks, jargon, and screeners full of unfamiliar tickers. Traditional finance tools push ratings and tips instead of plain-English business literacy grounded in products people already buy every day.',
  solution: 'Educational-only, MIT-licensed web app turning 56 everyday Indian brands (mapped across 89 listed companies) into plain-English business stories. Tracks PPAC fuel pump prices across 32 states/UTs plus gold/silver/crude estimates, pairs 5 interactive Decode lessons with honest metric caveats, and includes audited segment splits, ownership/pledging checks, and local-first study tools — with zero buy/sell advice.',
  pillars: [
    { label: 'Everyday-First Discovery', desc: 'Tick products from your routine to uncover 56 brands across 89 NSE companies' },
    { label: 'Plain-English Decoding', desc: '5 interactive lessons with period labels and caveats wherever ratios mislead' },
    { label: 'Automated Daily Data', desc: 'Weekday GitHub Actions pipeline fetching Yahoo Finance, PPAC fuel & NSE data' },
    { label: 'Educational & Local-First', desc: 'Guest-ready via localStorage; zero rankings, scores, or investment advice' }
  ],
  resumeSummary: 'Built and open-sourced Usefolio (MIT), a viral-focused consumer FinEd app mapping 56 everyday Indian brands across 89 listed companies with plain-English business stories, PPAC fuel prices (32 states/UTs), 5 interactive Decode lessons, audited segment splits (11 companies), and ownership/pledging checks (13 companies). Powered by React 18, TypeScript, Vite 6, Python/yfinance GitHub Actions automation, and optional Supabase auth.',
  surfaces: [
    { name: 'Your Day & Routine Builder', desc: 'No-signup onboarding mapping morning-to-night products to listed companies' },
    { name: 'Prices Around You', desc: 'Official PPAC petrol/diesel prices (32 states/UTs) plus gold, silver & crude estimates' },
    { name: 'Company Story & Decode', desc: '1M/6M/12M charts, 5 interactive lessons, side-by-side compare & caveat flags' },
    { name: 'Business & Ownership Checks', desc: 'Audited segment splits (11), shareholding & pledge checks (13), bank/insurer checks' },
    { name: 'Personal Study Tools', desc: 'Private reflection checks, notes, and non-scored tags stored locally' }
  ],
  techStack: ['React 18 SPA', 'TypeScript', 'Vite 6', 'Python / yfinance Pipeline', 'GitHub Actions', 'Supabase (optional)', '50 Tests', 'MIT License'],
  liveUrl: 'https://usefolio.harshit.buzz',
  repoUrl: 'https://github.com/1997agarwal/Usefolio'
};

export const CORPORATE_EXPERIENCE = [
  {
    id: 'tekion',
    company: 'Tekion',
    website: 'https://www.tekion.com',
    role: 'Product Manager',
    period: 'Jun 2024 – Present',
    duration: 'Current',
    location: 'Bengaluru, India',
    businessUnit: 'FinTech & Dealer Financial Operations',
    quickLine: 'B2B payments, dealer AR portals and collections workqueues; 5 dealerships live today, 200+ go-live planned, projected $1.5–2M annual revenue.',
    impact: [
      { value: '$1.5–2M', label: 'projected annual direct revenue' },
      { value: '200+', label: 'dealerships targeted at go-live (5 live today)' }
    ],
    bullets: [
      'Spearheading enterprise B2B Payments, Dealer AR Portals, and automated collection workqueues across automotive dealer networks.',
      'Built electronic invoice clearance and self-serve Promise-to-Pay (PTP) workflows, directly compressing Days Sales Outstanding (DSO).',
      'Engineered intelligent aging workqueues classifying overdue ledger accounts with automated dunning triggers and risk scoring models.',
      'Authored comprehensive PRDs, API schemas, and data contracts bridging front-office dealer workflows to enterprise accounting ledgers.',
      'Projected to generate $1.5–2M in direct annual revenue, 5 dealerships live today, with 200+ go-live planned in the initial phase.',
      'Awarded the Tekion Recognition Award (May 2025) for high-velocity payment portal delivery and seamless production rollout.'
    ],
    awards: ['Tekion Recognition Award (May 2025)'],
    techStack: ['FinTech Payments', 'Accounts Receivable (AR)', 'Automated Dunning', 'Ledger Integration', 'Enterprise PRDs']
  },
  {
    id: 'tally',
    company: 'Tally',
    website: 'https://www.tallyeducation.com',
    role: 'Product Manager',
    period: 'Apr 2021 – Jun 2024',
    duration: '3 yrs 3 mos',
    location: 'Bengaluru, India',
    businessUnit: 'Tally Education & Ecosystem Platforms',
    quickLine: 'Launched Tally LMS to 500K+ learners across 2,000+ institutes; 4 Tally awards.',
    impact: [
      { value: '19→60%', label: 'platform adoption' },
      { value: '500K+', label: 'learners' },
      { value: '5M+', label: 'proctored exams' },
      { value: '150K+', label: 'candidates on placement portal' }
    ],
    bullets: [
      'Spearheaded 0-to-1 design, architecture, and nationwide launch of Tally LMS across 2,000+ partner institutes.',
      'Scaled digital platform adoption from 19% to 60%, delivering self-paced interactive learning to 500,000+ registered candidates.',
      'Re-architected the National Skill Assessment Platform (V2), supporting concurrent execution of 5,000,000+ online proctored exams.',
      'Conceptualized and launched the 0→1 Candidate Placement Portal, connecting 150,000+ certified candidates with 1,500+ SMB employers.',
      'Led cross-functional teams of 14+ engineers, UX designers, and academic heads across 8 quarterly major release cycles.',
      'Honored with 4 Tally awards, including The All Star Award (H2, Mar 2024), 2x Annual Team of the Year, and Spot Excellence Awards.'
    ],
    awards: [
      'The All Star Award (H2, Mar 2024)',
      'Annual Team of the Year (Mahasabha 2023)',
      'Annual Team of the Year (Digisabha 2022)',
      'Excellence & Collaboration Champion — 4x Spot Awards (2023 – 2024)'
    ],
    techStack: ['EdTech LMS', 'Online Assessment V2', 'Placement Portal', 'Microservices', 'Candidate Funnels']
  },
  {
    id: 'shiprocket',
    company: 'Shiprocket',
    website: 'https://www.shiprocket.in',
    role: 'Associate Product Manager',
    period: 'Jun 2020 – Mar 2021',
    duration: '10 mos',
    location: 'Gurugram, India',
    businessUnit: 'First-Mile Operations & Seller Fulfillment',
    quickLine: 'First-mile SLAs and courier webhooks for 40K+ sellers; +12% on-time pickups.',
    impact: [
      { value: '40K+', label: 'merchants served' },
      { value: '+12%', label: 'on-time pickups' },
      { value: '+16%', label: 'escalation resolution' }
    ],
    bullets: [
      'Managed First-Mile Logistics and Seller Fulfillment operations for 40,000+ active D2C and social commerce merchants.',
      'Engineered seller pickup SLA monitoring systems, driving on-time courier pickup completion by +12%.',
      'Built automated IVR and escalation routing for non-pickup incidents, reducing support tickets and escalation resolution time by +16%.',
      'Unified courier webhook tracking schemas across Bluedart, Delhivery, and Shadowfax, eliminating tracking data discrepancies.'
    ],
    awards: ['SLA Optimization Champion (2020)'],
    techStack: ['First-Mile Logistics', 'Courier Webhooks', 'IVR Escalation Engine', 'Seller SLAs']
  },
  {
    id: 'frendy',
    company: 'Frendy',
    role: 'Junior Product Manager',
    period: '2019 – 2020',
    duration: '1 yr',
    location: 'Ahmedabad, India',
    businessUnit: 'Social Commerce & Partner Operations',
    quickLine: 'Vendor panel and checkout redesign; cart-to-payment drop-off cut from 50% to 30%.',
    impact: [
      { value: '50→30%', label: 'cart-to-payment drop-off' },
      { value: '200+', label: 'distributors onboarded' },
      { value: '45%', label: 'higher first-order completion' }
    ],
    bullets: [
      'Shipped 0-to-1 Vendor Management Panel, onboarding 200+ local FMCG distributors and automating inventory ingestion.',
      'Re-architected checkout into a single-page streamlined flow, cutting Cart-to-Payment Drop-off Rate (CPDR) from 50% to 30%.',
      'Designed vernacular mobile UI experiences (Hindi & Gujarati), driving 45% higher first-order completion rates for Tier 2/3 micro-entrepreneurs.'
    ],
    awards: ['Checkout Redesign Spotlight (2020)'],
    techStack: ['Social Commerce', 'Vernacular UX', 'Single-Page Checkout', 'Vendor Management']
  }
];

export const COMMERCIAL_VENTURES = [
  {
    id: 'startup-os',
    name: 'StartupOS',
    tagline: 'Universal 360° AI Product Incubator & Community Launchpad',
    category: 'Venture OS',
    stage: 'BETA',
    problem: '0-to-1 building is fragmented across disconnected docs, chat prompts, and unverified AI agents, leaving founders with dead prototypes.',
    solution: 'A unified operating system with a Product Hunt-style launchpad, Blueprint Studio, rule-based IdeaLab feasibility scorer, and automated 4-File Parity health auditor.',
    stack: ['React 18', 'Vite', 'Node.js', 'Multi-Realm JWT', 'JSON file store', 'AntiGravity Agentic SDK'],
    access: 'Private Commercial IP',
    demoUrl: 'https://builder-tribe.github.io/StartupOS-Website',
    resumeBlurb: 'universal founder incubator with interactive studio',
    surfaces: ['Launchpad Feed', 'Blueprint Studio', 'IdeaLab Scorer', 'LMS Hub']
  },
  {
    id: 'dupe-scout',
    name: 'DupeScout',
    tagline: 'AI Shopping OS & Multimodal Visual Similarity Engine',
    category: 'AI Vision & E-Commerce',
    stage: 'ALPHA',
    problem: 'Gen Z consumers are priced out of luxury lifestyle goods but drown in scammy or low-quality counterfeits without verifiable comparison.',
    solution: 'Shop the Look. Not the Markup. Multimodal image search powered by CLIP models and sub-second pgvector cosine similarity to find high-quality affordable alternatives.',
    stack: ['Next.js 14', 'FastAPI (Python 3.14)', 'PostgreSQL', 'pgvector', 'Redis', 'CLIP Vision', 'Chrome Extension'],
    access: 'Private Commercial IP',
    demoUrl: 'https://trend-tribe.github.io/dupescout-website',
    resumeBlurb: 'visual similarity shopping engine',
    surfaces: ['Next.js App', 'FastAPI API', 'Chrome Extension', 'Vector Pipeline']
  },
  {
    id: 'business-pay',
    name: 'BusinessPay',
    tagline: 'B2B AR Collections Accelerator & Dynamic Early Discounting Engine',
    category: 'B2B FinTech',
    stage: 'BETA',
    problem: 'B2B enterprises have millions trapped in overdue receivables; rigid payment terms cause high Days Sales Outstanding (DSO) and expensive working capital credit lines.',
    solution: 'Dynamic delinquency discounting engine calculating real-time APR discounts for immediate payment, paired with risk-scored collector workqueues and buyer self-serve portals.',
    stack: ['React 18', 'Express 4', 'node:sqlite', 'Node.js', 'Financial Discount Math'],
    access: 'Private Commercial IP',
    demoUrl: 'https://business-tribe.github.io/BusinessPay-Website',
    resumeBlurb: 'B2B dynamic discounting accelerator',
    surfaces: ['Collector Workqueue', 'Buyer Portal Simulation', 'Dynamic Discount Engine', 'Admin Analytics']
  },
  {
    id: 'collab-karo',
    name: 'CollabKaro',
    tagline: 'India-First Creator Marketplace & Milestone Payment Operating System',
    category: 'Creator Economy',
    stage: 'ALPHA',
    problem: 'Brands face unreliable deliverable completion, while Indian UGC creators suffer from delayed payments and scope creep without structured milestone protection.',
    solution: 'Two-sided creator marketplace backed by committed milestone payments (payment rail planned), verified media kit analytics, and automated deliverable sign-off workflows.',
    stack: ['React TS', 'Vite', 'Express', 'SQLite', 'Milestone Payment API', 'React Native Mobile (planned)'],
    access: 'Private Commercial IP',
    demoUrl: 'https://collab-tribe.github.io/CollabKaro-Website',
    resumeBlurb: 'creator milestone payment marketplace',
    surfaces: ['Brand & Agency Portal', 'Creator Media Kit Hub', 'Milestone Admin Console', 'Mobile App']
  },
  {
    id: 'housy',
    name: 'Housy',
    tagline: 'Managed Home Construction, Renovation & Interior Architecture OS',
    category: 'PropTech & Managed Marketplace',
    stage: 'BETA',
    problem: 'Homeowners—especially remote/NRI property owners—face chaotic contractor coordination, opaque pricing markups, zero timeline accountability, and runaway budgets with no physical oversight.',
    solution: 'End-to-end home project operating system featuring instant phase-wise estimators across 20 cities, paid on-site expert measurement visits, structural feasibility guards, and milestone payments logged to a ledger once verified photo proof is in, with a payment rail planned.',
    stack: ['Next.js 15 (App Router)', 'Tailwind CSS v4', 'TypeScript', 'Vitest (265 Tests)', 'Inline Status Guards'],
    access: 'Private Commercial IP',
    demoUrl: 'https://habitat-tribe.github.io/Housy-Website/',
    resumeBlurb: 'managed home construction & renovation OS with photo-verified milestone ledger',
    surfaces: ['Homeowner Project Portal', 'Contractor CRM & Bid Panel', 'Structural Feasibility Advisor', 'Trust & Ops Admin']
  },
  {
    id: 'hinged',
    name: 'Hinged',
    tagline: 'WhatsApp-Native Multi-Event Wedding Coordination Operating System',
    category: 'WeddingTech & Social Coordination',
    stage: 'BETA',
    problem: 'Multi-event Indian weddings (3–5 days, 4–7 functions) suffer from spreadsheet collapse, <15% email open rates on Western sites, uninvited guest overruns, and family politics when relatives snoop uninvited functions.',
    solution: 'WhatsApp-native scoped digital invitation links resolving strictly to invited ceremonies with strict household attendee limits, 3 cultural luxury themes, and coordinator dashboards with real CSV import and plate headcount analytics.',
    stack: ['Next.js 14 (App Router)', 'TypeScript', 'Tailwind CSS', 'Zod', 'node:sqlite', 'PapaParse'],
    access: 'Private Commercial IP',
    demoUrl: 'https://wedding-tribe.github.io/Hinged-Website/',
    resumeBlurb: 'WhatsApp-first multi-event wedding coordination OS with scoped RSVPs',
    surfaces: ['Scoped Guest Mobile Portal', 'Host Command Center', 'CSV Import Engine', 'WhatsApp Share Hub']
  }
];

export const OPEN_SOURCE_TOOLS = [
  {
    id: 'spec-forge',
    name: 'SpecForge',
    tagline: 'Autonomous Discovery-to-Spec Engine with 3-Agent Pipeline & Linear Sync',
    category: 'Agentic DevTools',
    description: 'Autonomous 3-stage agent pipeline converting customer discovery calls into technical PRDs, Gherkin BDD user stories, and Linear/GitHub tickets. Features 1-click Markdown/Jira export and a 3-scenario discovery switcher.',
    starsUrl: 'https://img.shields.io/github/stars/1997agarwal/SpecForge?style=social',
    repoUrl: 'https://github.com/1997agarwal/SpecForge',
    demoUrl: 'https://specforge.harshit.buzz',
    stack: ['React 18', 'TypeScript', 'Node.js', 'Linear API', 'JSON file store', 'Agentic Workflow'],
    highlights: ['1-Click PRD & Jira BDD Export', '3-Scenario Discovery Switcher', 'Autonomous 3-Agent Linear Sync'],
    license: 'MIT',
    resumeSummary: 'Productized 3-stage agent pipeline converting customer discovery calls into master PRDs, Gherkin BDD user stories, and Linear/GitHub tickets; features 1-click Markdown/Jira export & 3-scenario testing.'
  },
  {
    id: 'context-prism',
    name: 'ContextPrism',
    tagline: 'Enterprise Token FinOps Gateway & AST Context Pruner',
    category: 'AI FinOps & Compiler',
    description: 'Enterprise Token FinOps Gateway and AST context pruner supporting dual-language (TypeScript & Python) compression. Features task-aware model routing, a zero-cost semantic cache ($0, 2ms), and an interactive Token FinOps ROI Calculator cutting token counts by about 35% on its bundled samples (measured with its benchmark script).',
    starsUrl: 'https://img.shields.io/github/stars/1997agarwal/ContextPrism?style=social',
    repoUrl: 'https://github.com/1997agarwal/ContextPrism',
    demoUrl: 'https://contextprism.harshit.buzz',
    stack: ['Node.js', 'Express', 'TypeScript & Python', 'AST Parser', 'Token FinOps ROI Calculator'],
    highlights: ['Dual-Language AST Pruning (~35% measured)', 'Token FinOps ROI Calculator', 'Zero-Cost Semantic Cache ($0)'],
    license: 'MIT',
    resumeSummary: 'Enterprise token FinOps gateway with dual-language (TS & Python) AST compression, zero-cost semantic caching, and real-time ROI calculator, measured at about 35% token reduction on its bundled samples.'
  },
  {
    id: 'reverse-ui',
    name: 'ReverseUI',
    tagline: 'Zero-Server Web UI & Motion Decompiler (HTML/CSS to React + Tailwind)',
    category: 'Frontend Decompiler & DevTools',
    description: '100% client-side web application inspired by morluto/rea that deconstructs any web UI snippet, minified DOM structure, or CSS animation into clean, idiomatic React 18 + Tailwind CSS + Framer Motion components in under 5ms with zero server cost ($0/mo).',
    starsUrl: 'https://img.shields.io/github/stars/1997agarwal/ReverseUI?style=social',
    repoUrl: 'https://github.com/1997agarwal/ReverseUI',
    demoUrl: 'https://reverseui.harshit.buzz',
    stack: ['React 18', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vitest (24/24 Tests)', 'DOMParser'],
    highlights: ['Zero Server Cost ($0/mo Forever)', '4-Stage REA Decompiler Pipeline', '1-Click Click-to-Pick Bookmarklet'],
    license: 'MIT',
    resumeSummary: 'Architected 100% browser-native web decompiler converting HTML/CSS snippets, minified DOMs, and cubic-bezier curves into clean React 18 + Tailwind + Framer Motion in <5ms; features 4-stage REA pipeline and browser bookmarklet.'
  },
  {
    id: 'tictac-court',
    name: 'TicTacCourt',
    tagline: 'AI-Native Tactical Strategy Arena & Autonomous Arbiter with Zero-Draw Guarantee',
    category: 'AI Gaming & Interactive LLMs',
    description: 'An AI-native tactical strategy arena breaking the 1,000-year-old solved draw loop of Tic-Tac-Toe. Features live browser gameplay on GitHub Pages, 3 AI Arbiter personalities (Strict, Comedian, Merciful), dynamic board mutations, and an infinite Sudden Death protocol mathematically guaranteeing zero draws.',
    starsUrl: 'https://img.shields.io/github/stars/1997agarwal/TicTacCourt?style=social',
    repoUrl: 'https://github.com/1997agarwal/TicTacCourt',
    demoUrl: 'https://tictaccourt.harshit.buzz',
    stack: ['React 18', 'TypeScript', 'Gemini AI Arbiter', 'GitHub Pages Live', 'Autonomous Tool Calling'],
    highlights: ['Live Playable on GitHub Pages', '3 Arbiter Personalities (Strict/Comedian/Merciful)', 'Zero-Draw Sudden Death Protocol'],
    license: 'MIT',
    resumeSummary: 'AI-native strategy arena eliminating Tic-Tac-Toe draws via plain-English persuasion, 3 AI Arbiter personalities, and cascading Sudden Death; live playable on GitHub Pages.'
  },
  {
    id: 'brain-gym',
    name: 'BrainGym',
    tagline: 'Daily Mental Resistance Training to Counteract AI-Induced Cognitive Atrophy',
    category: 'Cognitive AI & EdTech',
    description: 'An AI-native mental workout arena engineered to preserve critical human reasoning in the generative AI era. Features Fermi estimation drills, Hallucination Hunter logic audits, spatial Memory Fortress exercises, a 15-level progression map, and offline algorithmic judges.',
    starsUrl: 'https://img.shields.io/github/stars/1997agarwal/BrainGym?style=social',
    repoUrl: 'https://github.com/1997agarwal/BrainGym',
    demoUrl: 'https://braingym.harshit.buzz',
    stack: ['React 18', 'TypeScript', 'Vite 6', 'Web Audio API', 'Node.js CLI Engine'],
    highlights: ['Live Browser Play on GitHub Pages', 'Fermi Drills & Hallucination Hunter', 'Standalone CLI Engine (npm run cli)'],
    license: 'MIT',
    resumeSummary: 'Daily mental resistance training arena counteracting AI-induced cognitive atrophy; features Fermi speed drills, lateral puzzles, architecture showdowns, and 15-level progression; live on GitHub Pages.'
  },
  {
    id: 'roast-hub',
    name: 'RoastHub',
    tagline: 'The Savage Multi-Roast Machine for Tech & Startups with Thermal Receipts',
    category: 'AI Entertainment & DevTools',
    description: 'Unapologetic, 100% client-side web application roasting startup pitches, GitHub repositories, and cloud stacks in under 3 seconds. Features a dual-engine comedy matrix (300+ procedural heuristics + optional AI Turbo Mode BYOK), high-res thermal receipt exporter with jagged edges, red rubber approval/rejection ink stamps, and 1-click viral sharing to X, LinkedIn, and Reddit.',
    starsUrl: 'https://img.shields.io/github/stars/1997agarwal/RoastHub?style=social',
    repoUrl: 'https://github.com/1997agarwal/RoastHub',
    demoUrl: 'https://roasthub.harshit.buzz',
    stack: ['React 18', 'TypeScript 5.8', 'Vite', 'Tailwind CSS', 'html-to-image', 'Canvas Confetti'],
    highlights: ['300+ Procedural Roast Heuristics ($0 Offline)', 'Thermal Receipt & VC Rejection Exporter', '1-Click X / LinkedIn / Reddit Sharing'],
    license: 'MIT',
    resumeSummary: 'Engineered viral client-side tech roaster with dual-engine comedy matrix (300+ offline heuristics + BYOK AI Turbo), commit forensics, and high-res thermal receipt PNG generation.'
  },

];

export const HACKATHON_PROJECTS = [
  {
    id: 'owlditor',
    name: 'Owlditor',
    tagline: 'No clause, no charge — contract-to-Stripe billing verification & clause-linked buyer portal',
    category: 'B2B FinTech & RevOps',
    event: 'Stripe "Make it Count" Hackathon · Dec 2026',
    role: 'Team Build · Co-built with Abhishek Yadav',
    collaborators: ['Abhishek Yadav'],
    repoUrl: 'https://github.com/ydvabhee/Owlditor',
    deckUrl: '/Owlditor-Product-Deck.pdf',
    description: 'Reads signed B2B SaaS PDF order forms with verbatim clause quote checks, compiles terms deterministically into Stripe Billing (Meters, Subscription Schedules, prepaid Credit Grants), verifies 6 usage scenarios across Stripe Test Clocks behind a Notary Gate, and exposes a clause-linked Buyer Pre-Invoice Portal (/portal/[id]) with live Stripe Credit Note issuance. Also includes the initial Operate Loop endpoints for idempotent usage ingest and failed-renewal exception tracking.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Stripe SDK 23', 'Drizzle ORM', 'SQLite / PostgreSQL', 'unpdf'],
    highlights: [
      'Notary Gate across 6 Stripe Test Clock scenarios',
      'Buyer Pre-Invoice Portal (/portal/[id]) with live Credit Notes',
      'Idempotent usage ingest & failed-renewal exception queue'
    ]
  }
];

export const CASE_STUDIES_ARCHIVE = [
  {
    category: 'Market & User Research',
    items: [
      { title: 'PharmEasy Competitor Analysis', desc: 'Comprehensive competitor benchmarking in online pharmacy logistics.', url: 'https://drive.google.com/file/d/1agL9g6hCdYGc2Jk9EwlptuZ8ljIYvgJ0/view?usp=sharing' },
      { title: 'Furniture Rental User Research', desc: 'Quantitative user research survey on subscription furniture adoption.', url: 'https://drive.google.com/file/d/1lyaYrLhEsGdLtxBMoThgn7yUt_pEVPaE/view?usp=sharing' },
      { title: 'Lyft Business Model Canvas', desc: 'Strategic BMC dissecting ridesharing unit economics and driver incentives.', url: 'https://drive.google.com/file/d/1MIDMJyevwmeY1pen9T__5Zk007bDQdlm/view?usp=sharing' },
      { title: 'Bookbazaar P2P Marketplace Study', desc: 'Market analysis and user journey for peer-to-peer textbook buying and selling.', url: 'https://drive.google.com/file/d/1FvThEgW4ZMwi-oM7IPNuSo7APp4o-YPW/view?usp=sharing' }
    ]
  },
  {
    category: 'Product Analytics, Retention & Growth',
    items: [
      { title: 'Redbus Analytics & Engagement', desc: 'Bus booking funnels, user retention levers, and drop-off analysis.', url: 'https://drive.google.com/file/d/1euNb9BQYqiguq0bp6C4AmJjg6BADqOaB/view?usp=sharing' },
      { title: 'Zoom Key Metrics Identification', desc: 'North Star metric decomposition for B2B video communication.', url: 'https://drive.google.com/file/d/1fgDAgme_a5jfSkwS_aoRljeCCSAgRHkS/view?usp=sharing' },
      { title: 'Slack Activation & Retention Workflow', desc: 'Cohort retention sheets and team activation workflow modeling.', url: 'https://docs.google.com/spreadsheets/d/17IHOPnn_eVKcOM6xj1-Yj-nExuNaSKnb/edit?usp=sharing' },
      { title: 'Snapdeal Growth Hack Teardown', desc: 'Viral referral mechanics and gamified buyer incentives.', url: 'https://drive.google.com/file/d/1YMyEjvAmyCinx_e0LxFMh06gyeqwVjz_/view?usp=sharing' },
      { title: 'EdTech Trial Class Booking Flow', desc: 'Conversion funnel optimization and UX redesign for trial class scheduling.', url: 'https://drive.google.com/file/d/17SaORT6OW1vNfL3Ldb0Mrabo-jyGlmWv/view?usp=sharing' }
    ]
  },
  {
    category: 'PRDs, Specs & Feature Teardowns',
    items: [
      { title: 'Leap Finance MVP & GTM Strategy', desc: '0-to-1 full-funnel study-abroad platform MVP, LMS backend, and revenue roadmap.', url: 'https://drive.google.com/file/d/1WWz5mKH2jUYO3qKE1ZYq2xu8qD264lpD/view?usp=sharing' },
      { title: 'Food Delivery App (Swiggy/Zomato Competitor PRD)', desc: 'Complete 10-part Master PRD with roadmaps, edge cases, and metrics.', url: 'https://drive.google.com/drive/folders/1QXaP_ZdX6-LL2pl97MFCO_swzGEbP7mf?usp=sharing' },
      { title: 'Vegan Food App & Delivery Marketplace MVP', desc: 'Aggregator discovery, consumer ordering MVP, and multi-store delivery business case.', url: 'https://drive.google.com/file/d/1yVUWkqBlsNTxFoDblEgZjl6xL6EoXG90/view?usp=sharing' },
      { title: 'In-Flight Food-Ordering App MVP', desc: 'Offline-first airline passenger ordering system and traction plan.', url: 'https://drive.google.com/file/d/1FILNWyruvOzB3AFhhVa8epkAzt1eXM8v/view?usp=sharing' },
      { title: 'Google Pay Value Enhancement Spec', desc: 'Feature specification adding high-value consumer billing workflows.', url: 'https://drive.google.com/file/d/1t8EcVLss9Sr76tfW2tePyisOVgRRo_5u/view?usp=sharing' },
      { title: 'Microsoft Teams Collaboration Enhancement', desc: 'Workflow design improving remote meeting tools and attendee engagement.', url: 'https://drive.google.com/file/d/1RZ8sVIEU5hNG2YjsmIsNylSAA2POF8FX/view?usp=share_link' },
      { title: 'AssistED Franchise Dispatch Spec', desc: 'Hyperlocal partner operations and assisted-commerce order fulfillment workflows.', url: 'https://drive.google.com/file/d/1x4PP2rSw4DtpdMoYR7gDHnTe644gWP6G/view?usp=sharing' }
    ]
  }
];

export const AWARDS_AND_EDUCATION = {
  awards: [
    { title: 'Tekion Recognition Award', org: 'Tekion Corp', date: 'May 2025', resumeNote: 'B2B Payment Portal execution', featured: true, desc: 'For rapid execution of the B2B Payment Portal and seamless transition into production engineering.' },
    { title: 'The All Star Award (H2)', org: 'Tally RnR, Tally Education', date: 'Mar 2024', resumeNote: 'Candidate Placement Portal', featured: true, desc: 'Highest individual honor for architecting and rolling out the Candidate Placement Portal.' },
    { title: 'Excellence & Collaboration Champion', org: 'Tally Education', date: 'Jan 2024', desc: '4x Spot Awards from Product Leads and Department Heads for sprint excellence across 2023–2024.' },
    { title: 'Annual Team of the Year Award', org: 'Tally Mahasabha RnR', date: 'May 2023', resumeNote: 'Learning Management System', featured: true, desc: 'For scaling the in-house Learning Management System to 500,000+ active learners.' },
    { title: 'Annual Team of the Year Award', org: 'Tally Digisabha RnR', date: 'May 2022', resumeNote: 'DigiLearn', featured: true, desc: 'For conceptualizing and launching the B2C vertical Tally DigiLearn.' },
    { title: 'Top 5 Startup Ideas in India', org: 'Niti Aayog (Govt. of India)', date: 'Apr 2017', resumeNote: 'IoT Road Safety Device', featured: true, desc: 'National recognition for IoT safety hardware device mitigating road accident after-effects.' },
    { title: 'Robotics Zonal Winner', org: 'Techfest, IIT Bombay', date: 'Oct 2016', desc: 'Winner in autonomous robotics navigation at Asia’s largest science and technology festival.' }
  ],
  education: [
    { school: 'Udacity', program: 'Nanodegree Program, Growth Product Management', period: '2021 – 2022', desc: 'Growth & acquisition strategy, activation & retention, monetization, and product-led growth (PLG).' },
    { school: 'Duke Corporate Education / Duke University', program: 'Postgraduate Certification in Product Management', period: '2020', desc: 'Business metrics, data-driven prioritization, market research, and financial modeling.' },
    { school: 'Jaypee Institute of Information Technology (JIIT, Noida)', program: 'Bachelor of Technology (B.Tech) — Electronics & Communication', period: '2015 – 2019', desc: 'Coordinator of Robotics Hub, embedded systems, microcontrollers, and digital signal processing.' }
  ],
  certifications: [
    { title: 'Growth Product Manager Nanodegree', issuer: 'Udacity', year: '2022' },
    { title: 'Startup School Program', issuer: 'Y Combinator', year: '2021' },
    { title: 'Product Management Micro-Certification', issuer: 'Product School', year: '2021' },
    { title: 'Foundations of User Experience (UX) Design', issuer: 'Google', year: '2021' },
    { title: 'Product Management Certification Program', issuer: 'Duke Corporate Education', credentialId: '26581022', year: '2020' }
  ]
};

// Aliases
export const personalInfo = {
  name: PERSONAL_INFO.name,
  title: PERSONAL_INFO.role,
  summary: PERSONAL_INFO.tagline,
  bio: "The best product managers don't just manage the backlog — they understand the system, prototype the future, and ship value.",
  status: "Product Manager @ Tekion • Founder @ Trippy, FixIT & Usefolio",
  location: PERSONAL_INFO.location,
  education: "Duke University (Postgraduate Certification in Product Management) • B.Tech (ECE)",
  email: PERSONAL_INFO.email,
  website: PERSONAL_INFO.website,
  avatar: PERSONAL_INFO.avatarUrl,
  links: {
    website: PERSONAL_INFO.website,
    linkedin: PERSONAL_INFO.linkedin,
    github: PERSONAL_INFO.github,
    twitter: PERSONAL_INFO.twitter,
    medium: PERSONAL_INFO.medium,
  }
};

export const metrics = METRICS.map(m => ({
  value: m.value,
  label: m.label,
  detail: m.desc
}));

export const experiences = CORPORATE_EXPERIENCE.map(c => ({
  company: c.company,
  website: c.website || null,
  role: c.role,
  period: c.period,
  location: c.location,
  businessUnit: c.businessUnit,
  quickLine: c.quickLine,
  impact: c.impact || [],
  highlights: c.bullets,
  awards: c.awards,
  skills: c.techStack
}));

export const ventures = COMMERCIAL_VENTURES.map(v => ({
  id: v.id,
  name: v.name,
  tagline: v.tagline,
  category: v.category,
  stage: v.stage || 'ACTIVE',
  problem: v.problem || '0-to-1 building friction',
  solution: v.solution || 'Automated architecture',
  surfaces: v.surfaces || [],
  demoUrl: v.demoUrl || null,
  resumeBlurb: v.resumeBlurb || '',
  stack: v.stack || []
}));

export const openSourceTools = OPEN_SOURCE_TOOLS;

export const caseStudies = CASE_STUDIES_ARCHIVE.flatMap(cat => 
  (cat.items || []).map((item, idx) => ({
    id: `${cat.category}-${idx}`,
    category: cat.category,
    title: item.title,
    subtitle: item.desc,
    description: item.desc,
    link: item.url
  }))
);

export function parseDateScore(d) {
  if (!d) return 0;
  const str = String(d).trim();
  const rangePart = str.includes('–')
    ? str.split('–')[1].trim()
    : str.includes('-') && !str.includes(' ')
      ? str
      : str.split('-')[1]
        ? str.split('-')[1].trim()
        : str;
  const months = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
  const mMatch = rangePart.match(/(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i);
  const yMatch = rangePart.match(/\b(19\d\d|20\d\d)\b/);
  const y = yMatch ? parseInt(yMatch[1], 10) : 0;
  const m = mMatch ? months[mMatch[1].toLowerCase()] : 12;
  return y * 100 + m;
}

export const accolades = [...AWARDS_AND_EDUCATION.awards]
  .sort((a, b) => parseDateScore(b.date) - parseDateScore(a.date))
  .map(a => ({
    title: a.title,
    issuer: a.org,
    year: a.date,
    detail: a.desc,
    featured: a.featured || false,
    resumeNote: a.resumeNote || ''
  }));

export const education = [...AWARDS_AND_EDUCATION.education]
  .sort((a, b) => parseDateScore(b.period) - parseDateScore(a.period))
  .map(e => ({
    degree: e.program,
    institution: e.school,
    period: e.period,
    program: e.program,
    desc: e.desc || ''
  }));

export const certifications = [...AWARDS_AND_EDUCATION.certifications]
  .sort((a, b) => parseDateScore(b.year) - parseDateScore(a.year))
  .map(c => ({
    name: c.title,
    issuer: c.issuer,
    credentialId: c.credentialId || null,
    year: c.year || null
  }));
