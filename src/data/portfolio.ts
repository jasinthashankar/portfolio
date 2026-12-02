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
  projectTitle: 'JASINTHA S. — A Developer with a Creative Mind.',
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
    subtitle: 'Web Development Intern · Remote',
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
      primary: '#695CFF',
      secondary: '#B9A9FF',
      glow: 'rgba(105, 92, 255, 0.22)',
      aesthetic: 'AI Analytics Intelligence',
    },
    problemStatement:
      'Product teams drown in scattered CSV exports and raw customer feedback without tenant isolation, grounded Q&A, or reliable LLM fallbacks.',
    whatIBuilt:
      'An AI-powered customer-feedback intelligence platform engineered with multi-tenant MERN architecture, hybrid RAG Q&A, automated sentiment & theme classification, and Recharts analytics.',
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
      'Fast nearest-neighbor chunk lookup via BallTree retrieval',
      'FastAPI inference/storage service with React and TypeScript interface',
      '87.8% storage savings (8.19x compression) vs 84.5% exact deduplication in reported experiments',
      '100% bit-exact file restoration verified by a 269-test pytest suite',
    ],
    metrics: [
      { label: 'Storage Savings', value: '87.8%' },
      { label: 'Restoration', value: '100% Bit-Exact' },
      { label: 'Verification', value: '269 Pytests' },
    ],
    architectureHighlights: [
      'Implemented the research pipeline end-to-end: FastCDC boundary slicing -> contrastive Transformer embeddings -> BallTree candidate search -> delta encoding.',
      'Benchmark runs achieved 8.19x compression (87.8% savings) over 84.5% baseline exact deduplication while guaranteeing lossless bit-exact reconstruction.',
      'Validated every pipeline stage—chunking, embedding lookup, delta reconstruction, and API contracts—with 269 automated pytest tests.',
    ],
  },
  {
    id: 'vaultshare',
    number: '04',
    title: 'VaultShare',
    category: 'Full-Stack / Security',
    timeframe: 'May 2026',
    featured: true,
    theme: {
      primary: '#2EE6C5',
      secondary: '#695CFF',
      glow: 'rgba(46, 230, 197, 0.18)',
      aesthetic: 'Encrypted Digital Storage',
    },
    problemStatement:
      'Ad-hoc file sharing links lack access accountability, secure credential hygiene, and usage visibility.',
    whatIBuilt:
      'A controlled file-sharing platform featuring JWT auth, bcrypt password hashing, hardened file uploads, Supabase PostgreSQL + Storage migration, audit logging, and a Chart.js analytics dashboard deployed on Render.',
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
    featured: true,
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
    location: 'Remote',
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
    title: 'MongoDB Certified Developer Associate (C100DEV)',
    issuer: 'MongoDB',
    detail: 'Validated schema modeling, aggregation pipelines, indexing, and CRUD operations.',
    badge: 'C100DEV',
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
