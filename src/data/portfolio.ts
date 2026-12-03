export interface ProjectTheme {
  primary: string;
  secondary: string;
  glow: string;
  aesthetic: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  timeframe: string;
  featured: boolean;
  theme: ProjectTheme;
  problemStatement: string;
  whatIBuilt: string;
  architectureSummary: string;
  outcomeSummary: string;
  stack: string[];
  features: string[];
  metrics?: { label: string; value: string }[];
  liveUrl?: string;
  githubUrl?: string;
  architectureHighlights: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: { name: string; tag?: string }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  detail: string;
  badge: string;
  category: 'Certification' | 'Academic' | 'Open Source' | 'Engineering';
}

export interface CredlyBadgeItem {
  id: string;
  name: string;
  issuer: string;
  issuedAt: string;
  verifyUrl: string;
  imageUrl: string;
  featured?: boolean;
}

export interface JourneyMilestone {
  id: string;
  phase: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export interface CreativeInterest {
  id: string;
  category: string;
  title: string;
  description: string;
  accent: string;
}

export interface SnapshotItem {
  id: string;
  label: string;
  value: string;
  detail: string;
  span: 'wide' | 'tall' | 'standard';
  accent: string;
}

export const PROFILE = {
  name: 'JASINTHA S.',
  firstName: 'JASINTHA',
  lastInitial: 'S.',
  shortName: 'Jasintha S',
  professionalTitle: 'Software Developer | Full-Stack & AI Enthusiast',
  projectTitle: 'JASINTHA S. — Software Developer | Full-Stack & AI Enthusiast',
  location: 'Chennai, India',
  availability: 'OPEN TO SOFTWARE DEVELOPMENT OPPORTUNITIES',
  tagline: 'I imagine. I experiment. I build.',
  supportingHeadline: 'Turning creative ideas into intelligent digital experiences.',
  description:
    'Software developer exploring the intersection of full-stack engineering, artificial intelligence and creative problem-solving.',
  resumePath: '/Jasintha_S_Resume.pdf',
  resumeFilename: 'Jasintha_S_Resume.pdf',
  socials: {
    github: 'https://github.com/jasinthashankar',
    linkedin: 'https://www.linkedin.com/in/jasinthashankar',
    email: 'jasinthashankar@gmail.com',
  },
};

export const ABOUT = {
  heading: 'More Than Just Code.',
  paragraphs: [
    "I'm Jasintha, a Computer Science and Engineering student with a curiosity for technology and a passion for creativity.",
    'My journey started with learning how things work and gradually grew into building applications, exploring artificial intelligence, and solving real-world problems through software.',
    'I enjoy learning through experimentation, taking on new challenges, and turning ideas into something people can actually use.',
    "For me, development is not just about writing code. It's about creativity, curiosity, problem-solving, and continuous growth.",
  ],
  personalDetails: [
    { label: 'Location', value: 'Chennai, India' },
    { label: 'Institution', value: 'Anand Institute of Higher Technology' },
    { label: 'Degree', value: 'B.E. Computer Science & Engineering' },
    { label: 'Academic Standing', value: 'CGPA 8.14 / 10 (2023–2027)' },
  ],
};

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'cse-foundation',
    phase: '01',
    period: '2023 – 2027',
    title: 'Computer Science & Engineering Journey',
    subtitle: 'Anand Institute of Higher Technology, Chennai',
    description:
      'Started my B.E. in Computer Science and Engineering (CGPA: 8.14), building a disciplined foundation in Data Structures & Algorithms, OOP, Cloud Computing, Machine Learning, and Computer Networks.',
    tags: ['DSA', 'OOP', 'Cloud Computing', 'Computer Networks'],
  },
  {
    id: 'web-exploration',
    phase: '02',
    period: 'Foundations',
    title: 'Exploring Programming & Web Development',
    subtitle: 'Python · JavaScript · TypeScript · SQL',
    description:
      'Moved from understanding core programming concepts to crafting responsive, accessible web interfaces with React, HTML, CSS, Tailwind CSS, and relational/NoSQL databases.',
    tags: ['Python', 'TypeScript', 'React', 'Tailwind CSS'],
  },
  {
    id: 'fullstack-builds',
    phase: '03',
    period: 'May – July 2026',
    title: 'Developing Full-Stack Applications',
    subtitle: 'VaultShare & TableFlow',
    description:
      'Shipped production-minded full-stack platforms: VaultShare (Node.js, Express, Supabase PostgreSQL + Storage, audit analytics, deployed on Render) and TableFlow (MERN operations console with HTTP-only JWT cookies and Zod validation).',
    tags: ['MERN', 'Supabase', 'JWT Auth', 'Render'],
  },
  {
    id: 'techno-versatile',
    phase: '04',
    period: 'June – July 2026',
    title: 'Techno Versatile Internship',
    subtitle: 'Web Development Intern · Chennai, Tamil Nadu',
    description:
      'Redesigned the Nearvo Admin Portal using React, TypeScript, and Tailwind CSS breakpoints, built Framer Motion UI animations and Recharts visualizations, and shipped production features.',
    tags: ['Nearvo Admin', 'React', 'TypeScript', 'Framer Motion'],
  },
  {
    id: 'zidio-development',
    phase: '05',
    period: 'August – October 2026',
    title: 'Zidio Development Internship',
    subtitle: 'Web Development Intern · Remote',
    description:
      'Engineered LOOP, a multi-tenant AI customer-feedback intelligence platform featuring JWT RBAC, hybrid RAG Q&A (384-dim embeddings + TF-IDF) with refusal guardrails, and Claude/Gemini/local fallbacks.',
    tags: ['LOOP', 'Multi-Tenant MERN', 'Hybrid RAG', 'Recharts'],
  },
  {
    id: 'ai-research',
    phase: '06',
    period: 'June – October 2026',
    title: 'Exploring AI Applications & Research Systems',
    subtitle: 'DevFinder & DCLC',
    description:
      'Built DevFinder (FastAPI, Groq API recommendations, GitHub OAuth, Supabase RLS, deployed on Vercel) and DCLC, a research-based cloud redundancy elimination system achieving 87.8% storage savings with 100% bit-exact restoration across a 269-test pytest suite.',
    tags: ['FastAPI', 'Groq API', 'PyTorch', 'FastCDC + BallTree'],
  },
  {
    id: 'continuous-growth',
    phase: '07',
    period: 'Ongoing',
    title: 'Continuously Improving Engineering Craft',
    subtitle: 'Certifications & Open Source',
    description:
      'Earned MongoDB Certified Developer Associate (C100DEV), scored 66% (25/25 assignments) in NPTEL Cloud Computing (IIT Kanpur), completed NASSCOM & Accenture Nordics credentials, and contributed to Climate Shield in SSoC Season 6.',
    tags: ['C100DEV', 'IIT Kanpur NPTEL', 'SSoC Season 6', 'Open Source'],
  },
];

export const CREATIVE_SIDE: CreativeInterest[] = [
  {
    id: 'creativity',
    category: 'CREATIVITY',
    title: 'Drawing & Mehndi Art',
    description:
      'Freehand sketching and intricate mehndi patterns sharpen my eye for symmetry, negative space, patience, and fine visual detail—habits that naturally carry into UI composition.',
    accent: '#B9A9FF',
  },
  {
    id: 'curiosity',
    category: 'CURIOSITY',
    title: 'Exploring Technologies & Learning',
    description:
      'Whether dissecting a research paper on neural compression or testing a new inference API, I love figuring out how systems work under the hood and turning curiosity into prototypes.',
    accent: '#42D9FF',
  },
  {
    id: 'entertainment',
    category: 'ENTERTAINMENT',
    title: 'Music & Movies',
    description:
      'Good soundtracks power my late-night debugging sessions, and great cinema inspires how I think about pacing, storytelling, and emotional atmosphere in digital experiences.',
    accent: '#695CFF',
  },
  {
    id: 'sports',
    category: 'SPORTS',
    title: 'Cricket & Tennis',
    description:
      'Playing and following cricket and tennis keeps me grounded in strategy, quick reflexes, teamwork, and staying composed under pressure.',
    accent: '#2EE6C5',
  },
];

export const DEVELOPER_SNAPSHOT: SnapshotItem[] = [
  {
    id: 'degree',
    label: 'Academic Path',
    value: 'B.E. Computer Science & Engineering',
    detail: 'Anand Institute of Higher Technology, Kazhipattur, Chennai',
    span: 'wide',
    accent: '#695CFF',
  },
  {
    id: 'cgpa',
    label: 'Academic Standing',
    value: '8.14 / 10',
    detail: 'CGPA across core CS & engineering coursework',
    span: 'standard',
    accent: '#42D9FF',
  },
  {
    id: 'batch',
    label: 'Graduating Batch',
    value: '2027',
    detail: '2023–2027 Undergraduate Cohort',
    span: 'standard',
    accent: '#B9A9FF',
  },
  {
    id: 'internships',
    label: 'Industry Experience',
    value: '2 Internships',
    detail: 'Zidio Development & Techno Versatile (Remote)',
    span: 'standard',
    accent: '#42D9FF',
  },
  {
    id: 'projects',
    label: 'Shipped Systems',
    value: '5 Featured Projects',
    detail: 'LOOP, DevFinder, DCLC, VaultShare & TableFlow',
    span: 'standard',
    accent: '#2EE6C5',
  },
  {
    id: 'focus',
    label: 'Engineering Focus',
    value: 'AI & Full-Stack Development',
    detail: 'MERN, FastAPI, Hybrid RAG pipelines, and cloud-backed web architectures',
    span: 'wide',
    accent: '#B9A9FF',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages & typed foundations',
    items: [
      { name: 'Python', tag: 'AI & APIs' },
      { name: 'JavaScript', tag: 'ES6+' },
      { name: 'TypeScript', tag: 'Strict Types' },
      { name: 'SQL', tag: 'Relational' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interactive UI & motion systems',
    items: [
      { name: 'React', tag: 'Components' },
      { name: 'HTML', tag: 'Semantic' },
      { name: 'CSS', tag: 'Layout & Motion' },
      { name: 'Tailwind CSS', tag: 'Design Systems' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Scalable APIs & microservices',
    items: [
      { name: 'Node.js', tag: 'Runtime' },
      { name: 'Express', tag: 'REST APIs' },
      { name: 'FastAPI', tag: 'Async Python' },
      { name: 'Flask', tag: 'Web Services' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational, document & embedded stores',
    items: [
      { name: 'PostgreSQL', tag: 'RDBMS' },
      { name: 'Supabase', tag: 'RLS & Storage' },
      { name: 'MongoDB', tag: 'NoSQL / Atlas' },
      { name: 'SQLite', tag: 'Embedded' },
    ],
  },
  {
    id: 'aiml',
    title: 'AI/ML',
    subtitle: 'LLM orchestration, RAG & deep learning',
    items: [
      { name: 'Groq API', tag: 'Fast Inference' },
      { name: 'LangChain', tag: 'RAG Chains' },
      { name: 'ChromaDB', tag: 'Vector Store' },
      { name: 'Hugging Face', tag: 'Embeddings' },
      { name: 'PyTorch', tag: 'Neural Nets' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Auth, cloud hosting & version control',
    items: [
      { name: 'Git', tag: 'VCS' },
      { name: 'GitHub', tag: 'Workflows' },
      { name: 'Vercel', tag: 'Frontend & API' },
      { name: 'Render', tag: 'Cloud Deploy' },
      { name: 'JWT', tag: 'Stateless Auth' },
      { name: 'OAuth', tag: 'Identity' },
    ],
  },
  {
    id: 'core',
    title: 'Core Subjects',
    subtitle: 'Computer science fundamentals',
    items: [
      { name: 'Data Structures & Algorithms' },
      { name: 'OOP' },
      { name: 'Machine Learning' },
      { name: 'Cloud Computing' },
      { name: 'Computer Networks' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'loop',
    number: '01',
    title: 'LOOP',
    category: 'AI / Full-Stack Development',
    timeframe: 'Aug 2026 – Oct 2026',
    featured: true,
    theme: {
      primary: '#5245E5',
      secondary: '#B9A9FF',
      glow: 'rgba(105, 92, 255, 0.22)',
      aesthetic: 'AI Analytics Intelligence',
    },
    problemStatement:
      'Product teams drown in scattered CSV exports and raw customer feedback without tenant isolation, grounded Q&A, or reliable LLM fallbacks.',
    whatIBuilt:
      'An AI-powered customer-feedback intelligence platform engineered with multi-tenant MERN architecture, hybrid RAG Q&A, automated sentiment & theme classification, and Recharts analytics.',
    architectureSummary:
      'Multi-tenant MERN backend with workspace-scoped JWT RBAC (Admin/Analyst/Viewer), 384-d local embeddings + TF-IDF hybrid retrieval, refusal guardrails, and Claude/Gemini/local LLM fallback chain.',
    outcomeSummary:
      'Delivered as core intern build at Zidio Development with CSV ingestion, automated theme/sentiment classification, and Recharts analytics.',
    stack: [
      'MongoDB',
      'Express',
      'React',
      'Node.js',
      'JWT',
      'TF-IDF + Local Embeddings',
      'Claude / Gemini',
      'Recharts',
    ],
    features: [
      'Multi-tenant workspaces with isolated tenant data boundaries',
      'JWT authentication with Admin, Analyst, and Viewer role access control',
      'Hybrid RAG question-answering (384-dimension local embeddings + TF-IDF) with refusal guardrails',
      'Resilient multi-model inference supporting Claude, Gemini, and local model fallbacks',
      'AI sentiment & theme classification with bulk CSV data import',
      'Interactive Recharts analytics dashboard for feedback trends',
    ],
    metrics: [
      { label: 'Embedding Dim', value: '384-d' },
      { label: 'Access Tiers', value: '3 Roles' },
      { label: 'LLM Routing', value: '3 Fallbacks' },
    ],
    liveUrl: 'https://loop-project-zidio.vercel.app',
    githubUrl: 'https://github.com/jasinthashankar/Loop-project-Zidio',
    architectureHighlights: [
      'Combined dense 384-dimension local embeddings with sparse TF-IDF scoring and a refusal guardrail to minimize hallucinations on out-of-context queries.',
      'Enforced workspace-scoped JWT authorization middleware separating Admin, Analyst, and Viewer permissions across API endpoints.',
      'Designed provider fallback orchestration across Claude, Gemini, and local inference to maintain uptime during API rate limits.',
    ],
  },
  {
    id: 'devfinder',
    number: '02',
    title: 'DevFinder',
    category: 'AI / Developer Productivity',
    timeframe: 'June 2026',
    featured: true,
    theme: {
      primary: '#42D9FF',
      secondary: '#38BDF8',
      glow: 'rgba(66, 217, 255, 0.2)',
      aesthetic: 'Developer Discovery Ecosystem',
    },
    problemStatement:
      'Developers waste time checking disconnected feeds for trending open-source repositories, remote roles, and relevant internships.',
    whatIBuilt:
      'An AI-powered developer opportunity discovery platform aggregating GitHub trending repositories, remote jobs, and internships with personalized Groq API recommendations and automated email alerts.',
    architectureSummary:
      'React frontend paired with FastAPI backend, APScheduler ingestion, SlowAPI rate limiting, GitHub OAuth + JWT auth, Supabase PostgreSQL with RLS, Groq recommendations, and Resend alerts.',
    outcomeSummary:
      'Deployed live on Vercel with automated scheduled syncing, personalized AI matching, and email digest delivery.',
    stack: [
      'React',
      'FastAPI',
      'Supabase',
      'PostgreSQL (RLS)',
      'Groq API',
      'GitHub OAuth',
      'APScheduler',
      'Resend',
      'Vercel',
    ],
    features: [
      'GitHub trending repository explorer with live filtering',
      'Remote jobs and internship aggregation pipeline',
      'AI-powered personalized recommendations via Groq API',
      'GitHub OAuth authentication paired with JWT session tokens',
      'FastAPI backend with APScheduler, SlowAPI rate limiting, and Supabase RLS',
      'Automated email alerts delivered through Resend',
    ],
    metrics: [
      { label: 'Auth', value: 'GitHub OAuth' },
      { label: 'Data Security', value: 'Supabase RLS' },
      { label: 'Deployment', value: 'Vercel' },
    ],
    liveUrl: 'https://devfinder-pied-eta.vercel.app/',
    githubUrl: 'https://github.com/jasinthashankar/Devfinder',
    architectureHighlights: [
      'Built scheduled background ingestion jobs using APScheduler inside FastAPI while protecting endpoints with SlowAPI rate limiting.',
      'Configured Supabase PostgreSQL Row-Level Security (RLS) policies alongside GitHub OAuth + JWT authentication.',
      'Integrated Groq API for low-latency developer matching and Resend for automated opportunity digests.',
    ],
  },
  {
    id: 'dclc',
    number: '03',
    title: 'DCLC',
    category: 'Research / AI / Cloud Computing',
    timeframe: 'Oct 2026',
    featured: true,
    theme: {
      primary: '#B9A9FF',
      secondary: '#42D9FF',
      glow: 'rgba(185, 169, 255, 0.22)',
      aesthetic: 'Scientific Research System',
    },
    problemStatement:
      'Exact chunk deduplication misses near-identical byte sequences across cloud backups, leaving significant storage savings unrealized.',
    whatIBuilt:
      'A research-based cloud storage redundancy elimination system implementing FastCDC chunking, a Transformer encoder trained with contrastive learning, and BallTree similarity retrieval behind FastAPI and React/TypeScript interfaces.',
    architectureSummary:
      'FastCDC content-defined chunking -> PyTorch contrastive Transformer encoder -> Stream Locality & BallTree lookup -> delta encoding & FastAPI/React-TS restoration pipeline.',
    outcomeSummary:
      'Benchmarked on 464 held-out chunks (3.56 MB): achieved 87.79% savings (8.19x) with DCLC-SR Stream Locality and 87.10% (7.75x) with BallTree vs 84.45% exact SHA-256 dedup, with 100% bit-exact restoration across 269 pytest tests.',
    stack: [
      'Python',
      'PyTorch',
      'FastCDC',
      'Transformer',
      'BallTree',
      'FastAPI',
      'React',
      'TypeScript',
      'Pytest',
    ],
    features: [
      'Content-defined chunking powered by FastCDC',
      'Transformer encoder trained with contrastive learning for delta candidate matching',
      'Stream Locality (W=32) & BallTree retrieval indexing',
      'FastAPI inference/storage service with React and TypeScript interface',
      '87.79% savings (8.19x, Stream Locality), 87.68% (8.12x, MRD) & 87.10% (7.75x, BallTree) vs 84.45% exact SHA-256 dedup',
      '100% bit-exact file restoration verified by 269 automated pytest tests (0 failures)',
    ],
    metrics: [
      { label: 'Peak Savings (3A)', value: '87.79% (8.19x)' },
      { label: 'Restoration', value: '100% Bit-Exact' },
      { label: 'Verification', value: '269 Pytests' },
    ],
    githubUrl: 'https://github.com/jasinthashankar/DCLC',
    architectureHighlights: [
      'Implemented the research pipeline end-to-end: FastCDC boundary slicing -> contrastive Transformer embeddings -> Stream Locality / BallTree candidate search -> delta encoding.',
      'On 464 held-out chunks (3.56 MB logical), benchmark runs reached 87.79% savings (8.19x, Stream Locality W=32), 87.68% (8.12x, MRD W=3), and 87.10% (7.75x, BallTree) vs 84.45% (6.43x) exact SHA-256 dedup.',
      'Validated every pipeline stage—chunking, embedding lookup, delta reconstruction, and API contracts—with 269 automated pytest tests (0 failures).',
    ],
  },
  {
    id: 'vaultshare',
    number: '04',
    title: 'VaultShare',
    category: 'Secure Digital File Sharing',
    timeframe: 'May 2026',
    featured: false,
    theme: {
      primary: '#2EE6C5',
      secondary: '#B9A9FF',
      glow: 'rgba(46, 230, 197, 0.18)',
      aesthetic: 'Controlled File Sharing',
    },
    problemStatement:
      'Ad-hoc file sharing links lack access accountability, secure credential hygiene, and usage visibility.',
    whatIBuilt:
      'A controlled file-sharing platform featuring JWT auth, bcrypt password hashing, hardened file uploads, Supabase PostgreSQL + Storage migration, audit logging, and a Chart.js analytics dashboard deployed on Render.',
    architectureSummary:
      'Node.js & Express API with Multer/Helmet upload hardening, bcrypt hashing, JWT auth, Supabase PostgreSQL + Storage persistence, and Chart.js audit telemetry.',
    outcomeSummary:
      'Migrated from local SQLite to Supabase cloud persistence with full access audit logging and deployed live on Render.',
    stack: [
      'Node.js',
      'Express',
      'Supabase',
      'PostgreSQL',
      'JWT',
      'bcrypt',
      'Multer / Helmet',
      'Chart.js',
      'Render',
    ],
    features: [
      'JWT authentication and bcrypt password hashing',
      'Multer & Helmet-secured file upload pipeline',
      'Migrated persistence from SQLite to Supabase PostgreSQL + Storage',
      'Comprehensive audit logging for file access events',
      'Chart.js analytics dashboard in a responsive dark-themed UI',
    ],
    metrics: [
      { label: 'Storage', value: 'Supabase' },
      { label: 'Hardening', value: 'Helmet + bcrypt' },
      { label: 'Deploy', value: 'Render' },
    ],
    liveUrl: 'https://vaultshare-1.onrender.com/',
    githubUrl: 'https://github.com/jasinthashankar/vaultshare',
    architectureHighlights: [
      'Refactored local SQLite + disk storage into cloud-native Supabase PostgreSQL and Object Storage for production deployment on Render.',
      'Added granular audit trails and visual access analytics via Chart.js.',
    ],
  },
  {
    id: 'tableflow',
    number: '05',
    title: 'TableFlow',
    category: 'MERN Stack',
    timeframe: 'July 2026',
    featured: false,
    theme: {
      primary: '#8B7EFF',
      secondary: '#42D9FF',
      glow: 'rgba(139, 126, 255, 0.2)',
      aesthetic: 'Operations & Reservation Console',
    },
    problemStatement:
      'Hospitality operations require real-time coordination between floor tables, guest waitlists, and kitchen/service tickets with strict role separation.',
    whatIBuilt:
      'A full-stack MERN reservation and operations management platform with role-based dashboards, table CRUD, waitlist tracking, service tickets, HTTP-only cookie JWT auth, and Zod schema validation.',
    architectureSummary:
      'MERN full-stack app enforcing HTTP-only cookie JWT sessions, server-side role guards, and Zod input validation across table, waitlist, and ticket mutations.',
    outcomeSummary:
      'Delivered role-separated hospitality operations covering table CRUD, guest waitlist queues, and service ticketing.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT Cookies', 'Zod'],
    features: [
      'Role-based operational dashboards with server-side role checks',
      'Interactive table CRUD and live status management',
      'Guest waitlist management and service ticket workflows',
      'JWT authentication stored in secure HTTP-only cookies',
      'End-to-end request validation powered by Zod',
    ],
    metrics: [
      { label: 'Auth Mode', value: 'HTTP-Only JWT' },
      { label: 'Validation', value: 'Zod Schemas' },
      { label: 'Stack', value: 'MERN' },
    ],
    githubUrl: 'https://github.com/jasinthashankar/Table-flow',
    architectureHighlights: [
      'Replaced vulnerable localStorage tokens with HTTP-only cookie JWT sessions and strict server-side RBAC guards.',
      'Standardized API payload validation using Zod schemas across reservation, waitlist, and ticketing mutations.',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'zidio',
    company: 'ZIDIO DEVELOPMENT',
    role: 'Web Development Intern',
    period: 'August 2026 – October 2026',
    location: 'Remote',
    summary:
      'Architected and delivered LOOP, a multi-tenant AI customer-feedback intelligence platform from database design to RAG inference.',
    highlights: [
      'Built LOOP, an AI customer-feedback intelligence platform (MERN).',
      'Implemented multi-tenant architecture, JWT authentication, and Admin/Analyst/Viewer access control.',
      'Developed hybrid RAG question-answering (384-dimension local embeddings + TF-IDF) with refusal guardrails and Claude, Gemini, and local fallbacks.',
      'Integrated AI sentiment & theme classification, CSV import, and Recharts analytics dashboards.',
    ],
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Hybrid RAG', 'JWT', 'Recharts'],
  },
  {
    id: 'techno-versatile',
    company: 'TECHNO VERSATILE',
    role: 'Web Development Intern',
    period: 'June 2026 – July 2026',
    location: 'Chennai, Tamil Nadu',
    summary:
      'Led responsive UI modernization and interactive data visualizations for the Nearvo local business discovery platform.',
    highlights: [
      'Worked on the Nearvo Admin Portal, a JustDial-style local business discovery platform.',
      'Led responsive interface redesigns using React, TypeScript, and Tailwind CSS breakpoints.',
      'Implemented fluid UI animations with Framer Motion.',
      'Developed interactive data visualizations using Recharts for admin dashboards and shipped production features.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Recharts'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'mongodb',
    title: 'MongoDB University — Developer & AI Skill Credentials',
    issuer: 'MongoDB',
    detail:
      '19 verified Credly skill badges spanning data modeling, aggregation, indexing, CRUD, Vector Search, and AI agents (C100DEV track listed on resume).',
    badge: '19 Credly Badges',
    category: 'Certification',
  },
  {
    id: 'nptel',
    title: 'NPTEL Cloud Computing',
    issuer: 'IIT Kanpur',
    detail: 'Scored 66% overall with a 25/25 perfect score across all weekly assignments.',
    badge: '25/25 Assignments',
    category: 'Academic',
  },
  {
    id: 'nasscom',
    title: 'Data Science for Beginners (Bronze)',
    issuer: 'NASSCOM FutureSkills Prime',
    detail: 'Foundational proficiency in data exploration, statistical reasoning, and ML workflows.',
    badge: 'Bronze',
    category: 'Certification',
  },
  {
    id: 'accenture',
    title: 'Accenture Nordics Software Engineering Job Simulation',
    issuer: 'Forage',
    detail: 'Completed practical architecture, debugging, security, and agile engineering modules.',
    badge: 'Simulation',
    category: 'Engineering',
  },
  {
    id: 'ssoc',
    title: 'Open Source Contributor – SSoC Season 6',
    issuer: 'Social Summer of Code',
    detail: 'Contributed production features and collaborative pull requests for the Climate Shield project.',
    badge: 'Climate Shield',
    category: 'Open Source',
  },
  {
    id: 'deployments',
    title: 'Built and Deployed 3+ Full-Stack Applications',
    issuer: 'Production Engineering',
    detail: 'End-to-end delivery spanning MERN, FastAPI, Supabase PostgreSQL, and AI pipelines.',
    badge: '3+ Live Apps',
    category: 'Engineering',
  },
];

export const CREDLY_PROFILE_URL = 'https://www.credly.com/users/jasintha-shankar';

export const CREDLY_BADGES: CredlyBadgeItem[] = [
  {
    id: '509f33f8-da74-4918-ac00-56a2336ec88c',
    name: 'Memory for AI Applications with MongoDB',
    issuer: 'MongoDB',
    issuedAt: '2026-07-25',
    verifyUrl: 'https://www.credly.com/badges/509f33f8-da74-4918-ac00-56a2336ec88c',
    imageUrl: 'https://images.credly.com/images/205bd33f-a6e5-4f00-8d1d-9c981b68e241/blob',
    featured: true,
  },
  {
    id: 'c9d51059-0b7a-44b3-8439-283afbec848d',
    name: 'Using Voyage Models with MongoDB',
    issuer: 'MongoDB',
    issuedAt: '2026-07-25',
    verifyUrl: 'https://www.credly.com/badges/c9d51059-0b7a-44b3-8439-283afbec848d',
    imageUrl: 'https://images.credly.com/images/71458173-b969-4924-9d0e-84ae1afe5561/blob',
    featured: true,
  },
  {
    id: '142f0169-e159-4eae-8bb4-81679058aa8d',
    name: 'AWS Educate Machine Learning Foundations - Training Badge',
    issuer: 'Amazon Web Services Training and Certification',
    issuedAt: '2026-07-24',
    verifyUrl: 'https://www.credly.com/badges/142f0169-e159-4eae-8bb4-81679058aa8d',
    imageUrl: 'https://images.credly.com/images/247efe36-9fa6-4209-ad56-0fd522283872/blob',
    featured: true,
  },
  {
    id: 'df3fbafb-e722-49fe-b3d4-624ce7570daf',
    name: 'AI and Innovation: How MongoDB Enables a Resilient AI Strategy',
    issuer: 'MongoDB',
    issuedAt: '2026-07-21',
    verifyUrl: 'https://www.credly.com/badges/df3fbafb-e722-49fe-b3d4-624ce7570daf',
    imageUrl: 'https://images.credly.com/images/c8a24500-d484-4e48-825a-de40b4c5c948/blob',
    featured: true,
  },
  {
    id: 'fec84c9a-abd7-432b-8b14-acb39b95fe13',
    name: 'AWS Educate Introduction to Generative AI - Training Badge',
    issuer: 'Amazon Web Services Training and Certification',
    issuedAt: '2026-07-12',
    verifyUrl: 'https://www.credly.com/badges/fec84c9a-abd7-432b-8b14-acb39b95fe13',
    imageUrl: 'https://images.credly.com/images/e50c657a-edd9-4c93-b1cf-2b6634b54abf/blob',
    featured: true,
  },
  {
    id: '8cf571d3-dc66-4951-9d0b-5c01e1a3ac24',
    name: 'Building RAG Apps Using MongoDB',
    issuer: 'MongoDB',
    issuedAt: '2025-06-20',
    verifyUrl: 'https://www.credly.com/badges/8cf571d3-dc66-4951-9d0b-5c01e1a3ac24',
    imageUrl: 'https://images.credly.com/images/2aff887d-ee1e-479f-b26f-dcb20d647bd6/blob',
    featured: true,
  },
  {
    id: '03ae07b0-919a-4b3f-a26b-5575605b210a',
    name: 'Building AI Apps with MongoDB on AWS',
    issuer: 'MongoDB',
    issuedAt: '2025-06-22',
    verifyUrl: 'https://www.credly.com/badges/03ae07b0-919a-4b3f-a26b-5575605b210a',
    imageUrl: 'https://images.credly.com/images/f741f439-557b-4a5a-a48b-4be7fa67fe2d/blob',
  },
  {
    id: '96b597b0-1458-4cc0-bdf3-4babe0558059',
    name: 'Building AI Agents with MongoDB',
    issuer: 'MongoDB',
    issuedAt: '2025-06-20',
    verifyUrl: 'https://www.credly.com/badges/96b597b0-1458-4cc0-bdf3-4babe0558059',
    imageUrl: 'https://images.credly.com/images/252ed95c-8043-44f5-ae1f-6f5a6cf313c4/blob',
  },
  {
    id: '7613e370-9963-4273-bb0b-1064a879247e',
    name: 'Building GenAI Applications with MongoDB',
    issuer: 'MongoDB',
    issuedAt: '2025-06-20',
    verifyUrl: 'https://www.credly.com/badges/7613e370-9963-4273-bb0b-1064a879247e',
    imageUrl: 'https://images.credly.com/images/5bca6dc6-1e23-4f72-9368-dbc0cbf8b5cc/blob',
  },
  {
    id: '96e365b5-59d0-4708-bac3-b090ec050d97',
    name: 'CRUD Operations in MongoDB',
    issuer: 'MongoDB',
    issuedAt: '2025-06-20',
    verifyUrl: 'https://www.credly.com/badges/96e365b5-59d0-4708-bac3-b090ec050d97',
    imageUrl: 'https://images.credly.com/images/d8f7a9d6-dad9-40cc-b389-a343d2d72a9e/blob',
  },
  {
    id: '627067a4-3a56-403c-a4df-962fa853773b',
    name: 'Deploying and Evaluating GenAI Apps with MongoDB',
    issuer: 'MongoDB',
    issuedAt: '2025-06-20',
    verifyUrl: 'https://www.credly.com/badges/627067a4-3a56-403c-a4df-962fa853773b',
    imageUrl: 'https://images.credly.com/images/30544d11-edec-4ea2-849c-7bf742e101ef/blob',
  },
  {
    id: 'a6b376f7-e9b6-49f3-bf67-a16e5875742f',
    name: 'MongoDB Aggregation Fundamentals',
    issuer: 'MongoDB',
    issuedAt: '2025-06-20',
    verifyUrl: 'https://www.credly.com/badges/a6b376f7-e9b6-49f3-bf67-a16e5875742f',
    imageUrl: 'https://images.credly.com/images/ca2735bc-3fbb-4536-839d-90d6047585d3/blob',
  },
  {
    id: 'c4f6d272-1662-4a14-be6a-b36778271cd7',
    name: 'MongoDB Query Optimization Techniques',
    issuer: 'MongoDB',
    issuedAt: '2025-06-20',
    verifyUrl: 'https://www.credly.com/badges/c4f6d272-1662-4a14-be6a-b36778271cd7',
    imageUrl: 'https://images.credly.com/images/e3d619cf-ce1f-4b75-ad4f-78c68cbbae51/blob',
  },
  {
    id: '89fa1b23-470b-4ccd-8e1e-c584f2b5a712',
    name: 'Securing MongoDB Atlas: Authentication & Authorization',
    issuer: 'MongoDB',
    issuedAt: '2025-06-20',
    verifyUrl: 'https://www.credly.com/badges/89fa1b23-470b-4ccd-8e1e-c584f2b5a712',
    imageUrl: 'https://images.credly.com/images/464ed8fc-5af5-48d5-8cfa-33b91f0c714d/blob',
  },
  {
    id: '2cf53b9d-f266-4434-bc52-d841c11cdbb4',
    name: 'Securing MongoDB Self-Managed: Authentication & Authorization',
    issuer: 'MongoDB',
    issuedAt: '2025-06-20',
    verifyUrl: 'https://www.credly.com/badges/2cf53b9d-f266-4434-bc52-d841c11cdbb4',
    imageUrl: 'https://images.credly.com/images/0a588ba1-5414-46f4-8fb6-7f646fe363e8/blob',
  },
  {
    id: 'a8cdb268-4f8d-4091-b6ea-47848eed4940',
    name: 'Building AI-Powered Search with MongoDB Vector Search',
    issuer: 'MongoDB',
    issuedAt: '2025-06-19',
    verifyUrl: 'https://www.credly.com/badges/a8cdb268-4f8d-4091-b6ea-47848eed4940',
    imageUrl: 'https://images.credly.com/images/730e9c82-7869-4288-b580-9f8500a94465/blob',
  },
  {
    id: '64b71088-a19d-4fb9-9e15-1e1872a88a22',
    name: 'From Relational Model (SQL) to MongoDBs Document Model',
    issuer: 'MongoDB',
    issuedAt: '2025-06-18',
    verifyUrl: 'https://www.credly.com/badges/64b71088-a19d-4fb9-9e15-1e1872a88a22',
    imageUrl: 'https://images.credly.com/images/234edfc5-0177-46e7-a61a-071f060af2f6/blob',
  },
  {
    id: '3ca46f34-a5fc-40dc-a5b6-42652057aa0a',
    name: 'MongoDB Advanced Schema Design Patterns and Anti-patterns Skill Badge',
    issuer: 'MongoDB',
    issuedAt: '2025-06-18',
    verifyUrl: 'https://www.credly.com/badges/3ca46f34-a5fc-40dc-a5b6-42652057aa0a',
    imageUrl: 'https://images.credly.com/images/592afcf7-1323-4dc4-af0d-0c3cad726e95/blob',
  },
  {
    id: '47a47c14-b376-43c7-ad75-e2fdcbd329cd',
    name: 'MongoDB Basics for Students',
    issuer: 'MongoDB',
    issuedAt: '2025-06-18',
    verifyUrl: 'https://www.credly.com/badges/47a47c14-b376-43c7-ad75-e2fdcbd329cd',
    imageUrl: 'https://images.credly.com/images/08974f21-b24f-4a0e-be9d-4ae904907259/blob',
  },
  {
    id: '368a87a8-8de5-4560-b51d-77fc1e492c89',
    name: 'MongoDB Schema Design Optimization Skill Badge',
    issuer: 'MongoDB',
    issuedAt: '2025-06-18',
    verifyUrl: 'https://www.credly.com/badges/368a87a8-8de5-4560-b51d-77fc1e492c89',
    imageUrl: 'https://images.credly.com/images/9aa3a2f5-20ad-4ba3-b7ac-dbc13f4db5db/blob',
  },
  {
    id: 'b59bb51f-a812-4892-8a84-490bbb85507b',
    name: 'MongoDB Schema Design Patterns and Anti-patterns Skill Badge',
    issuer: 'MongoDB',
    issuedAt: '2025-06-18',
    verifyUrl: 'https://www.credly.com/badges/b59bb51f-a812-4892-8a84-490bbb85507b',
    imageUrl: 'https://images.credly.com/images/71a08fbf-178b-4342-9b17-a5239942846c/blob',
  },
];
