export type TechTag = {
  name: string;
  isMain: boolean;
};

export type ProjectLink = {
  label: string;
  href: string;
  kind: "code" | "demo";
};

export type ProjectEcosystemNote = {
  title: string;
  text: string;
};

export type PortfolioProject = {
  id: number;
  title: string;
  subtitle: string;
  codeBadge: string;
  accentFrom: string;
  accentTo: string;
  description: string;
  ecosystemNote?: ProjectEcosystemNote;
  technologies: TechTag[];
  links: ProjectLink[];
};

export type TechnologyProgramme = {
  id: string;
  organization: "GitHub" | "NVIDIA";
  programme: string;
  status: string;
  achievement?: string;
  year: string;
  description: string;
  officialUrl: string;
  officialLabel: string;
};

export type WorkTimelineItem = {
  kind: "work";
  position: string;
  company: string;
  period: string;
  type: string;
  iconName: string;
  achievements: string[];
};

export type EducationTimelineItem = {
  kind: "education";
  title: string;
  institution: string;
  period: string;
  badgeType: "degree" | "certification";
  highlights: string[];
};

export const profile = {
  name: "Emmanuel Tabah",
  role: "Full-Stack, Mobile & Backend Software Engineer",
  email: "emmanueltabah@gmail.com",
  github: "https://github.com/Elvinique",
  githubHandle: "@Elvinique",
  linkedin: "https://www.linkedin.com/in/emmanuel-tabah-4247721b0",
  linkedinHandle: "Emmanuel Tabah",
  cvHref: "/Emmanuel_Tabah_CV.pdf",
  headshotSrc: "/images/emmanuel-headshot.jpg",
  bio: "Software engineer building backend systems, mobile apps, and AI-powered products with Go, Python, TypeScript, and Flutter. I built and shipped Inspire, an offline-first Bible study, audio, and AI platform pitched at the Meta AI Academy Nigeria Pitchathon (GITEX Nigeria 2026), and merged 6 pull requests across 3 Stellar ecosystem repositories. My background in teaching and data analysis brings clear documentation habits and strict attention to data accuracy.",
};

export const technicalSkills = [
  "Go",
  "Python",
  "TypeScript",
  "Dart",
  "Next.js",
  "React",
  "Flutter",
  "Gin",
  "Fiber",
  "Flask",
  "Express",
  "PostgreSQL",
  "Supabase",
  "Redis",
  "RabbitMQ",
  "MongoDB",
  "Docker",
  "Cloudflare R2",
  "GitHub Actions",
  "Playwright",
  "Git",
  "Linux",
];

export const softSkills = [
  "End-to-End Ownership",
  "Clear Technical Documentation",
  "Data Accuracy & Auditing",
  "Problem Solving",
  "Open-Source Collaboration",
  "Cross-Functional Teamwork",
];

export const projects: PortfolioProject[] = [
  {
    id: 1,
    title: "Inspire – Bible Companion",
    subtitle: "Founder Project · Web + Android",
    codeBadge: "INSPIRE // 24 TRANSLATIONS",
    accentFrom: "#3DDC84",
    accentTo: "#4B8BBE",
    description:
      "Offline-first multilingual Bible study, audio, and AI platform spanning 24 translations across a Flutter Android app and Next.js 16 web app, backed by Supabase, a Kokoro-TTS/FFmpeg Cloudflare R2 audio pipeline, and resilient Gemini/Groq/Hugging Face AI fallback.",
    ecosystemNote: {
      title: "Engineering & Technology Ecosystem",
      text: "Participation in GitHub Education and acceptance into the NVIDIA 6G Developer Program support ongoing developer tooling, open-source workflow discipline, and research into low-bandwidth, AI-native mobile architectures that inform Inspire's long-term technical direction.",
    },
    technologies: [
      { name: "Next.js", isMain: true },
      { name: "TypeScript", isMain: true },
      { name: "Flutter", isMain: true },
      { name: "Python", isMain: true },
      { name: "Supabase", isMain: true },
      { name: "Dart", isMain: false },
      { name: "Cloudflare R2", isMain: false },
      { name: "Gemini", isMain: false },
    ],
    links: [{ label: "Live Demo", href: "https://inspire-platform.vercel.app", kind: "demo" }],
  },
  {
    id: 2,
    title: "BDB – Civic & Campaign Platform",
    subtitle: "Full-Stack Platform · Web + Express API",
    codeBadge: "BDB // CIVIC + RBAC + AI",
    accentFrom: "#3DDC84",
    accentTo: "#073042",
    description:
      "Digital campaign and constituency participation platform for Khana/Gokana Federal Constituency—built with React 19, Vite, Express 4, and Supabase PostgreSQL featuring 8-role RBAC, AES-256-GCM HttpOnly sessions, atomic RSVP seat RPCs, and a Gemini AI helpdesk.",
    technologies: [
      { name: "React", isMain: true },
      { name: "TypeScript", isMain: true },
      { name: "Express", isMain: true },
      { name: "Supabase", isMain: true },
      { name: "PostgreSQL", isMain: false },
      { name: "Vite", isMain: false },
      { name: "Tailwind CSS", isMain: false },
      { name: "Gemini", isMain: false },
    ],
    links: [
      { label: "Code", href: "https://github.com/Elvinique/bdb", kind: "code" },
      { label: "Live Demo", href: "https://bdb-beta.vercel.app", kind: "demo" },
    ],
  },
  {
    id: 3,
    title: "Stellar Ecosystem Contributions",
    subtitle: "Open Source · 6 Merged PRs",
    codeBadge: "STELLAR // 6 MERGED PRS",
    accentFrom: "#4B8BBE",
    accentTo: "#073042",
    description:
      "Merged 6 pull requests across StelloPay frontend, Fundable Protocol Stellar client, and Soroban Anchor Gate—including a saved-views transactions filter panel, 60-second wallet-signing timeout, Playwright E2E wallet validation tests, and nightly Stellar Testnet CI.",
    technologies: [
      { name: "TypeScript", isMain: true },
      { name: "Next.js", isMain: true },
      { name: "React", isMain: true },
      { name: "Playwright", isMain: true },
      { name: "Vitest", isMain: false },
      { name: "GitHub Actions", isMain: false },
      { name: "Stellar", isMain: false },
    ],
    links: [
      {
        label: "Featured PR",
        href: "https://github.com/Fundable-Protocol/stellar_client_os/pull/492",
        kind: "code",
      },
      {
        label: "StelloPay PRs",
        href: "https://github.com/Stellopay/stellopay-frontend/pulls?q=is%3Apr+author%3AElvinique+is%3Amerged",
        kind: "demo",
      },
    ],
  },
  {
    id: 4,
    title: "PaySight",
    subtitle: "Hackathon Team · PR #1 Merged",
    codeBadge: "PAYSIGHT // FINTECH + AI",
    accentFrom: "#306998",
    accentTo: "#3DDC84",
    description:
      "Contributed 8 of 22 commits via merged PR #1 to a PayPal merchant command center—delivering fail-closed PayPal webhook verification, atomic file-backed persistence, Budget Intelligence, a nine-tool Gemini orchestrator, and 9 isolated test suites.",
    technologies: [
      { name: "Next.js", isMain: true },
      { name: "TypeScript", isMain: true },
      { name: "Node.js", isMain: true },
      { name: "Gemini", isMain: true },
      { name: "PayPal APIs", isMain: false },
      { name: "PostgreSQL", isMain: false },
    ],
    links: [
      { label: "Code", href: "https://github.com/yugomania/Paysight", kind: "code" },
      { label: "PR #1", href: "https://github.com/yugomania/Paysight/pull/1", kind: "demo" },
    ],
  },
  {
    id: 5,
    title: "Wedding RSVP Platform",
    subtitle: "Personal Project · Full-Stack Web",
    codeBadge: "RSVP // GO + FIBER + QR",
    accentFrom: "#007D9C",
    accentTo: "#3DDC84",
    description:
      "Bespoke wedding platform uniting invitations, duplicate-safe guest RSVPs, per-guest QR tickets, and entrance verification—built with a layered Go/Fiber REST API backed by PostgreSQL, Next.js frontend, Docker, and race-detector CI tests.",
    technologies: [
      { name: "Go", isMain: true },
      { name: "Fiber", isMain: true },
      { name: "Next.js", isMain: true },
      { name: "PostgreSQL", isMain: true },
      { name: "TypeScript", isMain: false },
      { name: "React", isMain: false },
      { name: "Docker", isMain: false },
      { name: "GitHub Actions", isMain: false },
    ],
    links: [{ label: "Live Demo", href: "https://faithwedsjoe2026.com.ng", kind: "demo" }],
  },
  {
    id: 6,
    title: "Regulatory Compliance Brief",
    subtitle: "AI Verification · Austin, TX",
    codeBadge: "AUDIT // GOV SOURCE CHECK",
    accentFrom: "#4B8BBE",
    accentTo: "#3DDC84",
    description:
      "Audited AI-generated regulatory summaries for Austin, TX short-term rentals directly against primary .gov sources—catching outdated fee schedules, removed insurance rules, and quarterly tax-filing traps in a clear single-page compliance guide.",
    technologies: [
      { name: "Python", isMain: true },
      { name: "Gemini", isMain: false },
    ],
    links: [
      { label: "Code", href: "https://github.com/Elvinique/austin-str-compliance-brief", kind: "code" },
      { label: "Live Demo", href: "https://elvinique.github.io/austin-str-compliance-brief/", kind: "demo" },
    ],
  },
];

export const workTimeline: WorkTimelineItem[] = [
  {
    kind: "work",
    position: "Full-Stack & Mobile Engineer",
    company: "OpenFountain (Inspire – Bible Companion) · Lagos, Nigeria",
    period: "Jul 2026 – Present",
    type: "Founder",
    iconName: "Flutter",
    achievements: [
      "Founded OpenFountain and built Inspire, an ad-free, offline-first Bible study, audio, and AI platform pitched at the Meta AI Academy Nigeria Pitchathon (GITEX Nigeria, Sep 2026).",
      "Own the full stack: Next.js 16 and React 19 web app, Flutter Android client, Supabase backend (Auth, Postgres, offline sync), AI companion, Cloudflare R2 audio pipeline, and Flutterwave checkout.",
      "Led production readiness through a 25-report OWASP MASVS and Google Play audit (38 tracked findings, 5-stage release roadmap).",
    ],
  },
  {
    kind: "work",
    position: "Open-Source Contributor, Stellar Ecosystem",
    company: "Drips Wave",
    period: "Jul 2026 – Present",
    type: "Freelance",
    iconName: "Stellar",
    achievements: [
      "Merged 6 pull requests across StelloPay frontend, Fundable Protocol Stellar client, and Soroban Anchor Gate.",
      "Delivered saved views for a transactions filter panel, a 60-second wallet-signing timeout, Playwright E2E wallet validation tests, and a nightly Stellar Testnet integration job.",
    ],
  },
  {
    kind: "work",
    position: "Fellow, Learn2Earn NG (Cohort 1)",
    company: "Yaba HQ, Lagos",
    period: "Feb 2026 – Present",
    type: "Fellowship",
    iconName: "Python",
    achievements: [
      "Intensive software engineering fellowship covering Python (OOP, testing, typing, concurrency), Git, NumPy/Pandas/Matplotlib, AI APIs, prompt engineering, and full-stack backend/frontend tracks.",
    ],
  },
  {
    kind: "work",
    position: "Data Analyst Intern",
    company: "Lagos Waste Management Authority (LAWMA)",
    period: "Dec 2025 – Feb 2026",
    type: "Internship",
    iconName: "PostgreSQL",
    achievements: [
      "Cleaned and analyzed operational waste-management data to surface inefficiencies and support cross-department decisions.",
      "Built management KPI dashboards improving reporting accuracy and timeliness while automating routine reporting workflows.",
    ],
  },
  {
    kind: "work",
    position: "Teacher & ICT Manager",
    company: "Community Secondary School Deken",
    period: "Aug 2013 – Apr 2026",
    type: "Full-time",
    iconName: "Linux",
    achievements: [
      "Managed the school's student database, keeping bio-data and term results updated online while teaching civic education and serving as form master.",
    ],
  },
];

export const educationTimeline: EducationTimelineItem[] = [
  {
    kind: "education",
    title: "BSc Computer Science",
    institution: "University of the People",
    period: "Sep 2026 – 2030 (In Progress)",
    badgeType: "degree",
    highlights: ["Undergraduate computer science degree focused on software engineering, systems, and data structures."],
  },
  {
    kind: "education",
    title: "M.Ed, Community Development",
    institution: "University of Port Harcourt",
    period: "2014 – 2016",
    badgeType: "degree",
    highlights: ["Postgraduate research and structured analytical writing."],
  },
  {
    kind: "education",
    title: "B.Ed, Political Science and Government",
    institution: "University of Port Harcourt",
    period: "2006 – 2010",
    badgeType: "degree",
    highlights: ["Foundational degree in governance, policy analysis, and communication."],
  },
  {
    kind: "education",
    title: "Honors & Certifications",
    institution: "GITEX Nigeria · NITDA 3MTT · DataCamp · 8th Gear",
    period: "2024 – 2026",
    badgeType: "certification",
    highlights: [
      "Top 10 Startup Finalist — Meta AI Academy Nigeria Pitchathon, GITEX Nigeria (Sep 2026).",
      "Cloud Computing Certificate of Completion — NITDA 3MTT Cohort 2 (May 2024).",
      "DataCamp Scholarship Recipient via Nithub (2026) & Data Analysis Certificate — 8th Gear Hub (Feb 2026).",
      "Career Essentials in Generative AI & System Administration (Microsoft & LinkedIn).",
    ],
  },
];

export const technologyProgrammes: TechnologyProgramme[] = [
  {
    id: "github-education",
    organization: "GitHub",
    programme: "GitHub Education",
    status: "Approved",
    achievement: "Verified Student Developer",
    year: "2026",
    description:
      "Approved for GitHub Education student benefits, including access to GitHub Pro features, eligible Student Developer Pack resources and professional development tools.",
    officialUrl: "https://education.github.com/",
    officialLabel: "Official website",
  },
  {
    id: "nvidia-6g",
    organization: "NVIDIA",
    programme: "NVIDIA 6G Developer Program",
    status: "Application Approved",
    year: "2026",
    description:
      "Accepted into NVIDIA's 6G developer ecosystem, focused on next-generation wireless communications, AI-native networking and emerging 6G technologies.",
    officialUrl: "https://developer.nvidia.com/6g-program/",
    officialLabel: "Official programme page",
  },
];
