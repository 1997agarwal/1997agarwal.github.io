// Answers for the on-site profile assistant. Every answer is written from portfolioData.js
// (or from Harshit's own statements). If a fact is not here, the assistant says it does not know.
// Each item: id, questions (how visitors ask), keywords (extra matching terms), answer, and an optional
// `suggested` flag that puts the question on the starter chips.

export const KNOWLEDGE = [
  {
    id: 'who',
    questions: ['Who are you?', 'Tell me about yourself', 'What do you do?'],
    keywords: ['harshit', 'agarwal', 'background', 'summary', 'intro', 'introduce'],
    suggested: true,
    answer:
      'I am Harshit Agarwal, a Product Manager at Tekion, and founder of Trippy and FixIT. I have seven-plus years building B2B fintech, EdTech and AI products, from zero to live. I am based in Bengaluru and open to global remote roles.',
  },
  {
    id: 'roles',
    questions: ['What roles are you looking for?', 'Are you open to new opportunities?', 'Are you hiring or looking for a job?'],
    keywords: ['looking', 'hire', 'hiring', 'job', 'opportunity', 'opportunities', 'role', 'roles', 'senior', 'seeking', 'open', 'available'],
    suggested: true,
    answer:
      'I am open to Senior Product Manager roles in B2B fintech, enterprise SaaS and AI products. I am also open to co-founder roles on the products I am building.',
  },
  {
    id: 'current',
    questions: ['Where do you work now?', 'What is your current role?'],
    keywords: ['current', 'now', 'present', 'job', 'employer', 'company', 'tekion'],
    answer:
      'I am a Product Manager at Tekion (June 2024 to present). I lead B2B payments, dealer accounts-receivable portals and collections workqueues. Five dealerships are live today, with 200+ go-live planned. The projected direct revenue is $1.5–2M a year, which is a projection and not yet realised.',
  },
  {
    id: 'tally',
    questions: ['What did you do at Tally?', 'Tell me about Tally'],
    keywords: ['tally', 'lms', 'learning', 'education', 'placement', 'candidate', 'proctored', 'assessment', 'adoption'],
    suggested: true,
    answer:
      'At Tally Education (April 2021 to June 2024) I launched the Tally LMS to 500K+ learners across 2,000+ partner institutes, growing platform adoption from 19% to 60%. I re-architected the National Skill Assessment platform for 5M+ concurrent proctored exams, and launched the Candidate Placement Portal, which connects 150K+ certified candidates with 1,500+ SMB employers. I led a cross-functional team of 14+ engineers, designers and academic heads across eight quarterly releases.',
  },
  {
    id: 'shiprocket',
    questions: ['What did you do at Shiprocket?', 'Tell me about Shiprocket'],
    keywords: ['shiprocket', 'logistics', 'first-mile', 'pickup', 'sla', 'courier'],
    answer:
      'At Shiprocket (June 2020 to March 2021) I was an Associate Product Manager for first-mile operations and seller fulfilment. I served 40K+ merchants, lifted on-time courier pickups by 12%, and improved escalation resolution by 16%.',
  },
  {
    id: 'frendy',
    questions: ['What did you do at Frendy?', 'Tell me about Frendy'],
    keywords: ['frendy', 'checkout', 'vendor', 'distributor', 'vernacular', 'hindi', 'gujarati', 'drop-off', 'dropoff'],
    answer:
      'At Frendy (2019 to 2020) I was a Junior Product Manager. I built a 0-to-1 vendor panel that onboarded 200+ local FMCG distributors. I redesigned checkout into a single-page flow, cutting cart-to-payment drop-off from 50% to 30%. I also designed Hindi and Gujarati mobile screens, which gave 45% higher first-order completion for Tier 2 and Tier 3 micro-entrepreneurs.',
  },
  {
    id: 'trippy',
    questions: ['What is Trippy?', 'Tell me about Trippy'],
    keywords: ['trippy', 'travel', 'solo', 'startup', 'consumer', 'matching'],
    suggested: true,
    answer:
      'Trippy is my AI-powered solo travel network. It pairs travellers on overlapping dates using compatibility scoring, and gives hosts a CRM for direct bookings. It is in early release, with beta rollout next. I am pre-incorporation and have not published user numbers yet.',
  },
  {
    id: 'fixit',
    questions: ['What is FixIT?', 'Tell me about FixIT'],
    keywords: ['fixit', 'fix', 'feedback', 'bounty', 'escrow', 'bug', 'reports', 'saas'],
    answer:
      'FixIT is a B2B platform that turns user feedback into fixes. It has auto-deduplication, a triage command centre with Linear and GitHub export, and a bounty escrow marketplace with a 75% solver, 10% reporter and 15% platform split. It is in early release, with beta rollout next, and I am fundraising at pre-seed. I am also looking for a co-founder.',
  },
  {
    id: 'fundraising',
    questions: ['Are you fundraising?', 'Are you looking for a co-founder?', 'Are you raising money?'],
    keywords: ['fundraise', 'fundraising', 'raise', 'investor', 'invest', 'funding', 'seed', 'cofounder', 'co-founder', 'partner'],
    answer:
      'Yes. I am fundraising for Trippy and FixIT, at pre-seed for FixIT. I am also looking for a co-founder to build the products with me, and I am open to investors who want to talk.',
  },
  {
    id: 'projects',
    questions: ['What projects have you built?', 'What have you built?', 'Tell me about your projects'],
    keywords: ['projects', 'built', 'build', 'portfolio', 'platforms', 'products', 'commercial', 'ventures'],
    suggested: true,
    answer:
      'I have built six commercial platforms, which are private IP at alpha or beta stage: StartupOS, DupeScout, BusinessPay, CollabKaro, Housy and Hinged. I also have two startups (Trippy and FixIT), six open-source AI tools, and a team hackathon build, Owlditor. Each project page has the stack and status.',
  },
  {
    id: 'opensource',
    questions: ['What open-source work do you have?', 'Do you have GitHub projects?'],
    keywords: ['open', 'source', 'github', 'repo', 'specforge', 'contextprism', 'reverseui', 'tictactcourt', 'braingym', 'roasthub', 'mit'],
    answer:
      'I have six MIT-licensed open-source projects: SpecForge (discovery calls to PRDs and tickets), ContextPrism (token and cost control for LLMs), ReverseUI (turns HTML and CSS into React components), TicTacCourt, BrainGym and RoastHub. Repositories are on GitHub under 1997agarwal.',
  },
  {
    id: 'education',
    questions: ['What is your education?', 'Where did you study?'],
    keywords: ['education', 'study', 'studied', 'degree', 'university', 'college', 'duke', 'udacity', 'jiit', 'btech', 'b.tech', 'nanodegree'],
    answer:
      'I have a B.Tech in Electronics and Communication from Jaypee Institute of Information Technology, Noida (2015 to 2019). I completed the Postgraduate Certification in Product Management at Duke Corporate Education in 2020, and the Growth Product Manager Nanodegree from Udacity in 2021 to 2022.',
  },
  {
    id: 'awards',
    questions: ['What awards have you won?', 'Tell me about your awards'],
    keywords: ['award', 'awards', 'recognition', 'honour', 'honor', 'prize', 'winner', 'niti', 'techfest', 'allstar', 'all', 'star'],
    answer:
      'Tekion Recognition Award (May 2025). Tally All Star Award (H2, March 2024), plus three more Tally awards. Top 5 Startup Ideas in India from NITI Aayog (2017). Robotics Zonal Winner at Techfest, IIT Bombay (2016).',
  },
  {
    id: 'experience',
    questions: ['How much experience do you have?', 'How many years of experience?'],
    keywords: ['experience', 'years', 'year', 'career', 'history', 'timeline'],
    answer:
      'I have seven-plus years of experience, from Frendy (2019) through Shiprocket, Tally and Tekion to today. You can see the full timeline on the Experience page.',
  },
  {
    id: 'location',
    questions: ['Where are you based?', 'Are you open to remote work?'],
    keywords: ['based', 'location', 'city', 'bengaluru', 'bangalore', 'remote', 'relocate', 'relocation', 'india', 'timezone'],
    answer: 'I am based in Bengaluru, India, and open to global remote roles.',
  },
  {
    id: 'hackathon',
    questions: ['What hackathons have you done?', 'Tell me about Owlditor'],
    keywords: ['hackathon', 'owlditor', 'stripe', 'team', 'abhishek'],
    answer:
      'Owlditor was a team build for the Stripe "Make it Count" Hackathon (December 2026), co-built with Abhishek Yadav. It turns signed B2B order forms into Stripe billing, with a buyer portal and usage ingest. The project is listed on the Open Source page.',
  },
  {
    id: 'resume',
    questions: ['Can I see your resume?', 'Do you have a resume PDF?'],
    keywords: ['resume', 'cv', 'pdf', 'download'],
    suggested: true,
    answer:
      'Yes. Use "View resume" on the homepage. There is a one-page summary and a full resume, and both can be downloaded as PDFs.',
  },
  {
    id: 'contact',
    questions: ['How can I contact you?', 'What is your email?'],
    keywords: ['contact', 'email', 'reach', 'message', 'call', 'meet', 'linkedin', 'connect', 'touch', 'talk'],
    suggested: true,
    answer:
      'Use "Get in touch" on this page to send a message, or email hello@harshit.buzz. You can also connect on LinkedIn at linkedin.com/in/1997agarwal.',
  },
  {
    id: 'ai',
    questions: ['What is your AI experience?', 'Do you build AI products?'],
    keywords: ['ai', 'llm', 'agent', 'agents', 'agentic', 'prompt', 'machine', 'learning', 'tools'],
    answer:
      'I build AI tools and products: SpecForge and ContextPrism are open-source AI tools, and Trippy uses compatibility scoring. My product work includes writing PRDs, API schemas and data contracts for AI-assisted delivery.',
  },
];

export const FALLBACK =
  'I do not have an answer to that. You can ask about my experience, projects, awards, fundraising or contact details, or message me directly with "Get in touch".';

// Things the assistant deliberately does not answer, with a short reason.
export const DECLINE = [
  {
    match: ['salary', 'compensation', 'ctc', 'package', 'pay', 'expected', 'lpa', 'stipend'],
    answer: 'I do not share compensation details here. Please message me with "Get in touch" and we can discuss it directly.',
  },
  {
    match: ['phone', 'mobile', 'number', 'address', 'home', 'whatsapp', 'aadhaar', 'pan', 'passport'],
    answer: 'I keep personal contact details private. The public way to reach me is hello@harshit.buzz or the "Get in touch" form.',
  },
];
