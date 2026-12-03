import loopLiveImg from '../assets/projects/loop-live.png';
import devfinderHomeImg from '../assets/projects/devfinder-home.png';
import devfinderReposImg from '../assets/projects/devfinder-repos.png';
import devfinderRecsImg from '../assets/projects/devfinder-recs.png';
import devfinderJobsImg from '../assets/projects/devfinder-jobs.png';
import dclcEvaluationImg from '../assets/projects/dclc-evaluation.png';
import dclcTradeoffImg from '../assets/projects/dclc-tradeoff.png';
import vaultshareLiveImg from '../assets/projects/vaultshare-live.png';

export interface ProjectTheme {
  primary: string;
  secondary: string;
  glow: string;
  aesthetic: string;
}

export interface ProjectScreenshot {
  src: string;
  label: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  track: 'ai-research' | 'full-stack';
  timeframe: string;
  featured: boolean;
  theme: ProjectTheme;
  visualMode: 'screenshot' | 'gallery' | 'schematic';
  screenshots?: ProjectScreenshot[];
  problemStatement: string;
  whatIBuilt: string;
  architectureSummary: string;
  outcomeSummary: string;
  engineeringDecisions: string[];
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

export interface ToolkitNode {
  id: string;
  name: string;
  layer: 'Languages' | 'Frameworks' | 'Data & Storage' | 'AI / ML' | 'Platforms & Auth';
  role: string;
  projects: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  detail: string;
  badge: string;
  category: 'Certification' | 'Academic' | 'Open Source' | 'Engineering';
  verificationNote?: string;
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
  issueNo: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  studioNote: string;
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
  shortName: 'Jasintha S.',
  professionalTitle: 'Software Developer | Full-Stack & AI Enthusiast',
  projectTitle: 'JASINTHA S. — Creative Developer Lab | Software Developer',
  location: 'Chennai, India',
  availability: 'CREATIVE DEVELOPER LAB · OPEN TO ROLES',
  tagline: 'Curiosity is my creative engine.',
  supportingHeadline:
    'I turn ideas into software, experiments into products, and problems into possibilities.',
  description:
    'Computer Science & Engineering student (B.E. ’27, 8.14 CGPA) building production-grade full-stack applications, hybrid RAG systems, and neural storage pipelines.',
  resumePath: '/Jasintha_S_Resume.pdf',
  resumeFilename: 'Jasintha_S_Resume.pdf',
  socials: {
    github: 'https://github.com/jasinthashankar',
    linkedin: 'https://www.linkedin.com/in/jasinthashankar',
    email: 'jasinthashankar@gmail.com',
  },
};

export const ABOUT = {
  heading: 'THE MIND BEHIND THE CODE',
  subheading: 'Story, curiosity, and the craft between experiments.',
  paragraphs: [
    "I'm Jasintha, a Computer Science and Engineering undergraduate at Anand Institute of Higher Technology, Chennai (8.14 CGPA). I didn't start coding to chase trends—I started because taking software apart and rebuilding it felt like sketching on an endless canvas.",
    'From building full-stack web apps with authentication, role permissions, and PostgreSQL/MongoDB storage to implementing research papers like neural delta deduplication in PyTorch, I learn fastest by shipping real systems and testing where they break.',
    'Two remote internships (Techno Versatile and Zidio Development) taught me how production UI details, resilient AI fallbacks, and clean team codebases actually hold together outside classrooms.',
    "Outside the editor, drawing, mehndi geometry, music, cinema, cricket, and tennis shape how I think about rhythm, symmetry, timing, and patience when solving hard engineering problems.",
  ],
  personalDetails: [
    { label: 'Location', value: 'Chennai, India' },
    { label: 'Institution', value: 'Anand Institute of Higher Technology, Kazhipattur' },
    { label: 'Degree', value: 'B.E. Computer Science & Engineering' },
    { label: 'Academic Standing', value: 'CGPA 8.14 / 10 (2023–2027)' },
  ],
};

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'cse-foundation',
    phase: '01',
    period: '2023 – 2027',
    title: 'Computer Science Foundations',
    subtitle: 'Anand Institute of Higher Technology, Chennai · CGPA 8.14',
    description:
      'Started my B.E. in Computer Science and Engineering, building disciplined fundamentals in Data Structures & Algorithms, OOP, Machine Learning, Cloud Computing, and Computer Networks.',
    tags: ['DSA', 'OOPs', 'Machine Learning', 'Cloud Computing', 'Computer Networks'],
  },
  {
    id: 'web-exploration',
    phase: '02',
    period: 'Foundations',
    title: 'Code & Web Experiments',
    subtitle: 'Python · JavaScript · TypeScript · SQL',
    description:
      'Moved from core algorithmic exercises to responsive, accessible interfaces with React, TypeScript, Tailwind CSS, and relational/NoSQL databases.',
    tags: ['Python', 'JavaScript', 'TypeScript', 'React', 'SQL'],
  },
  {
    id: 'fullstack-builds',
    phase: '03',
    period: 'May – July 2026',
    title: 'Shipping Full-Stack Systems',
    subtitle: 'VaultShare (May 2026) & TableFlow (July 2026)',
    description:
      'Engineered VaultShare (Node.js, Express, Supabase PostgreSQL + Storage, bcrypt, Multer/Helmet hardening, Chart.js audit logs on Render) and TableFlow (MERN reservations, HTTP-only cookie JWT, server-side role checks, Zod validation).',
    tags: ['Node.js', 'Express', 'Supabase', 'MERN', 'HTTP-Only JWT'],
  },
  {
    id: 'techno-versatile',
    phase: '04',
    period: 'June – July 2026',
    title: 'Techno Versatile Internship',
    subtitle: 'Web Development Intern · Remote',
    description:
      'Led a responsive redesign of the Nearvo Admin Portal in React and TypeScript using Tailwind CSS breakpoints, built Framer Motion UI animations and Recharts data visualizations, and contributed production features.',
    tags: ['Nearvo Admin', 'React', 'TypeScript', 'Framer Motion', 'Recharts'],
  },
  {
    id: 'zidio-development',
    phase: '05',
    period: 'August – October 2026',
    title: 'Zidio Development Internship',
    subtitle: 'Web Development Intern · Remote',
    description:
      'Built LOOP, a multi-tenant AI customer-feedback intelligence platform (MERN) with Admin/Analyst/Viewer JWT RBAC, hybrid RAG Q&A (384-d embeddings + TF-IDF) with refusal guardrails, Claude/Gemini/local fallbacks, CSV import, and Recharts analytics.',
    tags: ['LOOP', 'Multi-Tenant MERN', 'Hybrid RAG', '384-d Embeddings'],
  },
  {
    id: 'ai-research',
    phase: '06',
    period: 'June – October 2026',
    title: 'AI Discovery & Neural Compression Research',
    subtitle: 'DevFinder (June 2026) & DCLC (Oct 2026)',
    description:
      'Built DevFinder (FastAPI, APScheduler, Supabase RLS, GitHub OAuth, Groq recommendations, deployed on Vercel) and DCLC, achieving up to 87.8% storage savings (8.19x compression) vs 84.5% exact deduplication with 100% bit-exact restoration across a 269-test pytest suite.',
    tags: ['FastAPI', 'Groq API', 'PyTorch', 'FastCDC', 'BallTree'],
  },
  {
    id: 'continuous-growth',
    phase: '07',
    period: 'Ongoing',
    title: 'Open Source & Verified Craft',
    subtitle: 'SSoC Season 6 · IIT Kanpur NPTEL · Credly',
    description:
      'Contributed features to Climate Shield in SSoC Season 6, scored 66% (25/25 assignments) in NPTEL Cloud Computing (IIT Kanpur), completed NASSCOM & Accenture Nordics Forage credentials, and earned 21 public Credly skill badges.',
    tags: ['SSoC Season 6', 'IIT Kanpur NPTEL', 'MongoDB', 'Credly'],
  },
];

export const CREATIVE_SIDE: CreativeInterest[] = [
  {
    id: 'drawing',
    issueNo: 'NOTE 01',
    category: 'Visual Arts',
    title: 'Drawing',
    subtitle: 'Line weight, observation & negative space',
    description:
      'Sketching on paper slows my brain down after hours of debugging. Studying light, shadow, and proportion trains how I judge layout hierarchy and spacing in software interfaces.',
    studioNote: 'Focus: Pencil studies, clean silhouettes & visual restraint.',
    accent: '#D2F865',
  },
  {
    id: 'mehndi',
    issueNo: 'NOTE 02',
    category: 'Craft & Pattern',
    title: 'Mehndi Art',
    subtitle: 'Precision symmetry under a steady hand',
    description:
      'Intricate mehndi work is pure algorithmic geometry applied freehand—repeating motifs that scale cleanly from fine borders to dense mandalas without an undo button.',
    studioNote: 'Focus: Radial symmetry, patience & micro-detailing.',
    accent: '#B6A6FF',
  },
  {
    id: 'music',
    issueNo: 'NOTE 03',
    category: 'Soundtrack',
    title: 'Music',
    subtitle: 'Flow-state instrumentation & acoustic rhythm',
    description:
      'Music sets the tempo for late-night architecture sessions—helping me stay locked in while tracing async API pipelines or refining motion curves.',
    studioNote: 'Focus: Deep focus playlists & rhythmic pacing.',
    accent: '#8AF2C9',
  },
  {
    id: 'movies',
    issueNo: 'NOTE 04',
    category: 'Visual Storytelling',
    title: 'Movies',
    subtitle: 'Pacing, cinematography & narrative arcs',
    description:
      'Great cinema inspires how digital products should unfold: deliberate openings, crisp scene transitions, and atmosphere that never feels accidental.',
    studioNote: 'Focus: Frame composition, lighting & editorial storytelling.',
    accent: '#D2F865',
  },
  {
    id: 'cricket',
    issueNo: 'NOTE 05',
    category: 'Field Strategy',
    title: 'Cricket',
    subtitle: 'Reading game state & composure under pressure',
    description:
      'Following and playing cricket reinforces situational awareness—adapting tactics ball by ball, trusting teammates, and pacing a long innings steadily.',
    studioNote: 'Focus: Tactical adaptation, patience & team coordination.',
    accent: '#8AF2C9',
  },
  {
    id: 'tennis',
    issueNo: 'NOTE 06',
    category: 'Court Craft',
    title: 'Tennis',
    subtitle: 'Footwork, reflexes & precision placement',
    description:
      'Tennis strips competition down to footwork, anticipation, and split-second angle adjustments—reminding me that small directional refinements win rallies.',
    studioNote: 'Focus: Agility, precision angles & solo discipline.',
    accent: '#B6A6FF',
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

export const COURSEWORK = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'Machine Learning',
  'Cloud Computing',
  'Computer Networks',
];

export const TOOLKIT_NODES: ToolkitNode[] = [
  { id: 'python', name: 'Python', layer: 'Languages', role: 'FastAPI backends, PyTorch research pipelines & ML orchestration', projects: ['DevFinder', 'DCLC'] },
  { id: 'javascript', name: 'JavaScript', layer: 'Languages', role: 'Full-stack MERN services, REST APIs & browser clients', projects: ['LOOP', 'VaultShare', 'TableFlow'] },
  { id: 'typescript', name: 'TypeScript', layer: 'Languages', role: 'Typed React interfaces, API contracts & schema validation', projects: ['DCLC', 'Nearvo'] },
  { id: 'sql', name: 'SQL', layer: 'Languages', role: 'Relational modeling, RLS policies & audit logging queries', projects: ['DevFinder', 'VaultShare'] },
  { id: 'react', name: 'React', layer: 'Frameworks', role: 'Component architecture, dashboards & interactive state UIs', projects: ['LOOP', 'DevFinder', 'DCLC', 'TableFlow', 'Nearvo'] },
  { id: 'nodejs', name: 'Node.js', layer: 'Frameworks', role: 'Event-driven backend runtimes & file upload services', projects: ['LOOP', 'VaultShare', 'TableFlow'] },
  { id: 'express', name: 'Express', layer: 'Frameworks', role: 'Middleware chains, JWT RBAC & REST routing', projects: ['LOOP', 'VaultShare', 'TableFlow'] },
  { id: 'fastapi', name: 'FastAPI', layer: 'Frameworks', role: 'Async Python APIs, APScheduler jobs & model inference endpoints', projects: ['DevFinder', 'DCLC'] },
  { id: 'flask', name: 'Flask', layer: 'Frameworks', role: 'Lightweight Python web services & rapid prototyping', projects: ['DCLC'] },
  { id: 'mongodb', name: 'MongoDB', layer: 'Data & Storage', role: 'Multi-tenant document stores & Atlas cloud persistence', projects: ['LOOP', 'TableFlow'] },
  { id: 'supabase', name: 'Supabase', layer: 'Data & Storage', role: 'Managed PostgreSQL with RLS & cloud object storage', projects: ['DevFinder', 'VaultShare'] },
  { id: 'sqlite', name: 'SQLite', layer: 'Data & Storage', role: 'Embedded zero-config prototyping & local persistence', projects: ['VaultShare'] },
  { id: 'pytorch', name: 'PyTorch', layer: 'AI / ML', role: 'Contrastive Transformer training & chunk similarity embeddings', projects: ['DCLC'] },
  { id: 'langchain', name: 'LangChain', layer: 'AI / ML', role: 'Structured RAG retrieval flows & prompt orchestration', projects: ['LOOP'] },
  { id: 'chromadb', name: 'ChromaDB', layer: 'AI / ML', role: 'Dense 384-d vector indexing & hybrid retrieval pipelines', projects: ['LOOP'] },
  { id: 'huggingface', name: 'Hugging Face', layer: 'AI / ML', role: 'Pretrained local embeddings & transformer weights', projects: ['LOOP', 'DCLC'] },
  { id: 'groq', name: 'Groq API', layer: 'AI / ML', role: 'Low-latency personalized developer recommendation inference', projects: ['DevFinder'] },
  { id: 'git', name: 'Git', layer: 'Platforms & Auth', role: 'Branching workflows, history hygiene & collaborative PRs', projects: ['LOOP', 'DevFinder', 'DCLC', 'VaultShare', 'TableFlow'] },
  { id: 'github', name: 'GitHub', layer: 'Platforms & Auth', role: 'OAuth identity, source hosting & open-source SSoC delivery', projects: ['LOOP', 'DevFinder', 'DCLC', 'VaultShare', 'TableFlow'] },
  { id: 'vercel', name: 'Vercel', layer: 'Platforms & Auth', role: 'Production edge hosting & full-stack preview pipelines', projects: ['LOOP', 'DevFinder'] },
  { id: 'render', name: 'Render', layer: 'Platforms & Auth', role: 'Cloud container & backend service deployments', projects: ['LOOP', 'VaultShare'] },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'loop',
    number: '01',
    title: 'LOOP',
    category: 'AI Customer-Feedback Intelligence',
    track: 'ai-research',
    timeframe: 'Aug 2026 – Oct 2026',
    featured: true,
    theme: {
      primary: '#B6A6FF',
      secondary: '#D2F865',
      glow: 'rgba(182, 166, 255, 0.2)',
      aesthetic: 'Multi-Tenant Hybrid RAG',
    },
    visualMode: 'screenshot',
    screenshots: [
      {
        src: loopLiveImg,
        label: 'Live Auth Portal',
        caption: 'Captured directly from loop-project-zidio.vercel.app workspace entry',
      },
    ],
    problemStatement:
      'Product teams struggle to extract trustworthy insights from raw customer feedback CSVs without tenant data leakage or LLM hallucinations.',
    whatIBuilt:
      'Built an AI customer-feedback intelligence platform (MERN) with multi-tenant workspaces, JWT auth, Admin/Analyst/Viewer RBAC, hybrid RAG Q&A, sentiment/theme classification, CSV import, and Recharts analytics.',
    architectureSummary:
      'Multi-tenant MERN backend isolating workspace collections via JWT claims -> Hybrid RAG engine fusing 384-dimension local embeddings + TF-IDF with a refusal guardrail and Claude, Gemini & local fallbacks.',
    outcomeSummary:
      'Shipped end-to-end during my Zidio Development internship and deployed live on Vercel & Render.',
    engineeringDecisions: [
      'Combined dense 384-d local embeddings with sparse TF-IDF scoring plus a refusal guardrail so out-of-context queries safely decline instead of fabricating answers.',
      'Chained Claude, Gemini, and local fallback models to eliminate single-provider outages or rate-limit downtime.',
      'Enforced workspace-scoped JWT RBAC middleware separating Admin, Analyst, and Viewer mutations at the API layer.',
    ],
    stack: [
      'MongoDB',
      'Express',
      'React',
      'Node.js',
      'JWT RBAC',
      '384-d Embeddings + TF-IDF',
      'Claude / Gemini',
      'Recharts',
    ],
    features: [
      'Multi-tenant workspaces with JWT authentication and Admin/Analyst/Viewer roles',
      'Hybrid RAG Q&A (384-dimension local embeddings + TF-IDF) with refusal guardrail',
      'Automated sentiment & theme classification + bulk CSV ingestion',
      'Interactive Recharts analytics dashboard with resilient LLM fallback routing',
    ],
    metrics: [
      { label: 'Retrieval', value: '384-d + TF-IDF' },
      { label: 'RBAC', value: '3 Roles' },
      { label: 'LLM Routing', value: '3 Fallbacks' },
    ],
    liveUrl: 'https://loop-project-zidio.vercel.app',
    githubUrl: 'https://github.com/jasinthashankar/Loop-project-Zidio',
    architectureHighlights: [
      'Hybrid retrieval scores semantic similarity alongside exact keyword TF-IDF weights before passing context through a grounded refusal check.',
      'Resilient provider orchestration degrades gracefully across Claude, Gemini, and local fallback paths.',
      'Built during Zidio Development internship (Aug 2026 – Oct 2026).',
    ],
  },
  {
    id: 'devfinder',
    number: '02',
    title: 'DevFinder',
    category: 'AI Opportunity Discovery',
    track: 'ai-research',
    timeframe: 'June 2026',
    featured: true,
    theme: {
      primary: '#8AF2C9',
      secondary: '#D2F865',
      glow: 'rgba(138, 242, 201, 0.18)',
      aesthetic: 'Developer Signal Aggregator',
    },
    visualMode: 'gallery',
    screenshots: [
      {
        src: devfinderHomeImg,
        label: 'Home Feed',
        caption: 'DevFinder primary dashboard uniting trending repositories, remote jobs & AI digest triggers',
      },
      {
        src: devfinderReposImg,
        label: 'Repositories',
        caption: 'Live GitHub trending repositories view with language filtering and star telemetry',
      },
      {
        src: devfinderRecsImg,
        label: 'AI Picks',
        caption: 'Personalized developer recommendations generated through Groq API inference',
      },
      {
        src: devfinderJobsImg,
        label: 'Remote Jobs',
        caption: 'Curated remote engineering roles and internship listings aggregated on schedule',
      },
    ],
    problemStatement:
      'Developers juggle fragmented boards and GitHub feeds to find open-source repos to contribute to, remote roles, and internships matched to their stack.',
    whatIBuilt:
      'Built an AI-powered aggregator uniting GitHub trending repositories, remote jobs, and internships with Groq API recommendations, GitHub OAuth + JWT auth, APScheduler ingestion, SlowAPI rate limiting, Supabase RLS, and Resend alerts.',
    architectureSummary:
      'React frontend + FastAPI backend orchestrating APScheduler background ingestion, SlowAPI rate limits, Supabase PostgreSQL with Row-Level Security (RLS), GitHub OAuth, Groq inference, and Resend digests.',
    outcomeSummary:
      'Deployed on Vercel with automated scheduled refreshes, OAuth onboarding, and personalized AI rankings.',
    engineeringDecisions: [
      'Protected user feed tables at the database edge using Supabase PostgreSQL Row-Level Security (RLS) paired with stateless JWT sessions from GitHub OAuth.',
      'Offloaded periodic GitHub trending & job scraping into APScheduler background jobs with SlowAPI rate limiting so client page loads stay fast.',
      'Used Groq inference for low-latency repository & opportunity summarization and matched alert delivery via Resend.',
    ],
    stack: [
      'React',
      'FastAPI',
      'Supabase (RLS)',
      'Groq API',
      'GitHub OAuth',
      'APScheduler',
      'SlowAPI',
      'Resend',
      'Vercel',
    ],
    features: [
      'GitHub trending repository explorer, remote job board & internship discovery',
      'Groq API personalized opportunity recommendations',
      'GitHub OAuth + JWT session handling with Supabase PostgreSQL RLS',
      'APScheduler automated syncs, SlowAPI rate limiting & Resend email alerts',
    ],
    metrics: [
      { label: 'Auth', value: 'GitHub OAuth' },
      { label: 'Security', value: 'Supabase RLS' },
      { label: 'Deploy', value: 'Vercel' },
    ],
    liveUrl: 'https://devfinder-pied-eta.vercel.app/',
    githubUrl: 'https://github.com/jasinthashankar/Devfinder',
    architectureHighlights: [
      'FastAPI backend schedules background syncs via APScheduler while guarding public routes with SlowAPI rate limiting.',
      'Supabase PostgreSQL RLS policies isolate saved alerts and developer profiles by authenticated identity.',
      'Deployed live on Vercel (June 2026).',
    ],
  },
  {
    id: 'dclc',
    number: '03',
    title: 'DCLC',
    category: 'Neural Storage Compression Research',
    track: 'ai-research',
    timeframe: 'Oct 2026',
    featured: true,
    theme: {
      primary: '#B6A6FF',
      secondary: '#8AF2C9',
      glow: 'rgba(182, 166, 255, 0.2)',
      aesthetic: 'Research Systems Pipeline',
    },
    visualMode: 'gallery',
    screenshots: [
      {
        src: dclcEvaluationImg,
        label: 'Benchmark Results',
        caption: 'Storage footprint & savings chart: up to 87.8% savings (8.19x) vs 84.5% exact deduplication',
      },
      {
        src: dclcTradeoffImg,
        label: 'MRD Trade-off',
        caption: 'Candidate search reduction and multi-reference delta trade-off from DCLC evaluation suite',
      },
    ],
    problemStatement:
      'Traditional exact hash deduplication misses near-identical chunks produced by small edits or version updates across cloud backups.',
    whatIBuilt:
      'Implemented a research-paper-based cloud redundancy elimination pipeline in Python/PyTorch using FastCDC chunking, a Transformer encoder trained with contrastive learning, BallTree similarity retrieval, and FastAPI + React/TypeScript interfaces.',
    architectureSummary:
      'FastCDC content-defined slicing -> Contrastive Transformer embedding model (PyTorch) -> BallTree nearest-neighbor candidate lookup -> delta encoding & lossless byte restoration behind FastAPI & React/TS.',
    outcomeSummary:
      'Achieved up to 87.8% storage savings (8.19x compression) vs 84.5% exact deduplication with 100% bit-exact restoration verified by a 269-test pytest suite.',
    engineeringDecisions: [
      'Trained the Transformer chunk encoder with contrastive learning so minor byte shifts cluster closely in embedding space for delta matching.',
      'Paired content-defined FastCDC boundaries with BallTree nearest-neighbor candidate search to reduce delta lookup overhead while preserving 100% bit-exact recovery.',
      'Built FastAPI + React/TypeScript inspection interfaces and a 269-test pytest suite verifying chunking, encoding, restoration, and API contracts.',
    ],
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
      'FastCDC content-defined chunking and contrastive Transformer encoder',
      'BallTree nearest-neighbor candidate lookup for delta compression',
      'Up to 87.8% storage savings (8.19x) vs 84.5% exact dedup with 100% bit-exact restoration',
      'FastAPI + React/TypeScript interface backed by 269 passing pytest tests',
    ],
    metrics: [
      { label: 'Storage Savings', value: '87.8% (8.19x)' },
      { label: 'Restoration', value: '100% Bit-Exact' },
      { label: 'Test Suite', value: '269 Pytests' },
    ],
    githubUrl: 'https://github.com/jasinthashankar/DCLC',
    architectureHighlights: [
      'Resume-verified headline result: up to 87.8% storage savings (8.19x compression) vs 84.5% exact deduplication.',
      '100% bit-exact byte reconstruction verified across the 269-test automated pytest suite.',
      'End-to-end research implementation bridging PyTorch ML inference with FastAPI and React/TypeScript UI.',
    ],
  },
  {
    id: 'vaultshare',
    number: '04',
    title: 'VaultShare',
    category: 'Secure Digital File Sharing',
    track: 'full-stack',
    timeframe: 'May 2026',
    featured: false,
    theme: {
      primary: '#8AF2C9',
      secondary: '#B6A6FF',
      glow: 'rgba(138, 242, 201, 0.18)',
      aesthetic: 'Hardened Access & Telemetry',
    },
    visualMode: 'screenshot',
    screenshots: [
      {
        src: vaultshareLiveImg,
        label: 'Live Portal',
        caption: 'Captured live from vaultshare-1.onrender.com authentication interface',
      },
    ],
    problemStatement:
      'Lightweight file-sharing tools often lack hardened authentication boundaries, cloud object migration paths, and visible audit accountability.',
    whatIBuilt:
      'Built a controlled file-sharing platform using Node.js and Express with JWT auth, bcrypt hashing, Multer/Helmet-secured uploads, migration from SQLite to Supabase (PostgreSQL + Storage), and a Chart.js audit analytics dashboard deployed on Render.',
    architectureSummary:
      'Express + Helmet security middleware -> Multer upload validation -> bcrypt + JWT auth -> Supabase PostgreSQL audit logs & Object Storage -> Chart.js telemetry UI hosted on Render.',
    outcomeSummary:
      'Migrated cleanly from local SQLite to Supabase cloud persistence with full access audit logging and deployed live on Render.',
    engineeringDecisions: [
      'Migrated persistence from local SQLite + disk storage to Supabase PostgreSQL and cloud Object Storage so ephemeral Render containers never drop uploaded files.',
      'Hardened Express upload and header handling with Helmet, Multer upload checks, bcrypt credential hashing, and JWT auth.',
      'Added structured audit logging and Chart.js analytics to surface access activity clearly.',
    ],
    stack: [
      'Node.js',
      'Express',
      'Supabase',
      'PostgreSQL + Storage',
      'JWT',
      'bcrypt',
      'Multer / Helmet',
      'Chart.js',
      'Render',
    ],
    features: [
      'Controlled file-sharing with JWT authentication & bcrypt password hashing',
      'Multer & Helmet-secured file upload middleware',
      'Migrated storage from SQLite to Supabase PostgreSQL + Storage',
      'Chart.js analytics dashboard paired with file access audit logging on Render',
    ],
    metrics: [
      { label: 'Cloud Storage', value: 'Supabase' },
      { label: 'Hardening', value: 'Helmet + bcrypt' },
      { label: 'Deploy', value: 'Render' },
    ],
    liveUrl: 'https://vaultshare-1.onrender.com/',
    githubUrl: 'https://github.com/jasinthashankar/vaultshare',
    architectureHighlights: [
      'Production migration from SQLite to Supabase PostgreSQL and Object Storage.',
      'Security middleware combining Helmet headers, bcrypt password digests, Multer upload checks, and JWT access control.',
      'Deployed live on Render (May 2026).',
    ],
  },
  {
    id: 'tableflow',
    number: '05',
    title: 'TableFlow',
    category: 'MERN Reservation & Operations System',
    track: 'full-stack',
    timeframe: 'July 2026',
    featured: false,
    theme: {
      primary: '#B6A6FF',
      secondary: '#D2F865',
      glow: 'rgba(182, 166, 255, 0.16)',
      aesthetic: 'RBAC Operations Console',
    },
    visualMode: 'schematic',
    problemStatement:
      'Restaurant floor staff need synchronized table state, waitlist queues, and service ticket routing without client-side token exposure or unvalidated payloads.',
    whatIBuilt:
      'Built a MERN reservation and operations system featuring role-based dashboards, interactive table CRUD, waitlist tracking, service tickets, HTTP-only cookie JWT authentication, server-side role checks, and Zod request validation.',
    architectureSummary:
      'React role-based views -> Express API guarded by HTTP-only cookie JWT verification, server-side RBAC middleware & Zod payload schemas -> MongoDB operations collections.',
    outcomeSummary:
      'Delivered complete full-stack floor reservation, waitlist, and ticketing workflows with hardened server-side cookie sessions.',
    engineeringDecisions: [
      'Stored JWT sessions in HTTP-only cookies rather than browser localStorage to mitigate XSS token theft.',
      'Enforced server-side role checks alongside Zod runtime payload validation on every table, waitlist, and ticket mutation.',
      'Structured role-specific UI dashboards around distinct hospitality workflows (floor CRUD, queue management, and service tickets).',
    ],
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'HTTP-Only JWT', 'Zod'],
    features: [
      'Role-based operational dashboards for restaurant teams',
      'Table CRUD, live floor management, waitlist & service ticket workflows',
      'JWT authentication via secure HTTP-only cookies & server-side role checks',
      'End-to-end API input validation using Zod schemas',
    ],
    metrics: [
      { label: 'Session Auth', value: 'HTTP-Only JWT' },
      { label: 'Validation', value: 'Zod Schemas' },
      { label: 'Architecture', value: 'MERN RBAC' },
    ],
    githubUrl: 'https://github.com/jasinthashankar/Table-flow',
    architectureHighlights: [
      'Architectural schematic displayed intentionally (no hosted live demo or application screenshot exists yet).',
      'Server-side RBAC checks and Zod validation guard every database state mutation.',
      'Built across MongoDB, Express, React, and Node.js (July 2026).',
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
      'Built LOOP, an AI customer-feedback intelligence platform across multi-tenant MERN architecture, hybrid RAG, and Recharts telemetry.',
    highlights: [
      'Built LOOP, an AI customer-feedback intelligence platform (MERN) with multi-tenant workspaces, JWT authentication, and Admin/Analyst/Viewer access control.',
      'Implemented hybrid RAG Q&A (384-dimension local embeddings + TF-IDF) with a refusal guardrail and Claude, Gemini, and local fallbacks.',
      'Added AI sentiment/theme classification, CSV import, and a Recharts analytics dashboard.',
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
      'Redesigned the Nearvo Admin Portal UI and shipped animated production features for a JustDial-style local business discovery platform.',
    highlights: [
      'Led a responsive redesign of the Nearvo Admin Portal (React, TypeScript) using Tailwind CSS breakpoints.',
      'Implemented UI animations (Framer Motion) and data visualizations (Recharts) for admin dashboards.',
      'Contributed production features to Nearvo, a JustDial-style local business discovery platform.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Recharts'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'mongodb',
    title: 'MongoDB Certified Developer Associate (C100DEV)',
    issuer: 'MongoDB',
    detail:
      'Preserved exactly per resume. Schema modeling, aggregation pipelines, indexing, and CRUD operations.',
    badge: 'C100DEV',
    category: 'Certification',
    verificationNote: 'Flagged for verification: resume lists C100DEV; public Credly currently displays 19 MongoDB University badges without C100DEV exam badge.',
  },
  {
    id: 'nptel',
    title: 'NPTEL Cloud Computing',
    issuer: 'IIT Kanpur',
    detail: 'Scored 66% overall with 25/25 in assignments.',
    badge: '66% · 25/25',
    category: 'Academic',
  },
  {
    id: 'nasscom',
    title: 'Data Science for Beginners (Bronze)',
    issuer: 'NASSCOM FutureSkills Prime',
    detail: 'Foundational data science, statistical reasoning, and analytical workflows.',
    badge: 'Bronze',
    category: 'Certification',
  },
  {
    id: 'accenture',
    title: 'Accenture Nordics Software Engineering Job Simulation',
    issuer: 'Forage',
    detail: 'Architecture, debugging, security practices, and engineering lifecycle simulation.',
    badge: 'Forage',
    category: 'Engineering',
  },
  {
    id: 'ssoc',
    title: 'Open Source Contributor – SSoC Season 6',
    issuer: 'Social Summer of Code',
    detail: 'Built production features and pull requests for the Climate Shield project.',
    badge: 'Climate Shield',
    category: 'Open Source',
  },
  {
    id: 'deployments',
    title: 'Built and Deployed 3+ Full-Stack Applications',
    issuer: 'Production Engineering',
    detail: 'End-to-end delivery spanning MERN, FastAPI, Supabase, and AI technologies.',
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
