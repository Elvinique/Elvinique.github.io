export type Project = {
  number: string;
  name: string;
  category: string;
  summary: string;
  contribution: string;
  stack: string[];
  status: string;
  href?: string;
  hrefLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    number: "01",
    name: "Stellar ecosystem contributions",
    category: "Open source · Web3 · Developer experience",
    summary:
      "Merged contributions across Stellar ecosystem projects, spanning wallet reliability, accessibility, automated testing, structured metadata and Testnet CI.",
    contribution:
      "Six merged pull requests across three repositories. Work includes a 60-second wallet-signing timeout, reduced-motion support, wallet-address validation coverage and a nightly Testnet integration workflow.",
    stack: ["TypeScript", "Next.js", "React", "Playwright", "Vitest", "GitHub Actions", "Stellar"],
    status: "6 merged pull requests",
    href: "https://github.com/Fundable-Protocol/stellar_client_os/pull/492",
    hrefLabel: "View featured pull request",
    secondaryHref: "https://github.com/Stellopay/stellopay-frontend/pulls?q=is%3Apr+author%3AElvinique+is%3Amerged",
    secondaryLabel: "Explore StelloPay contributions",
    featured: true,
  },
  {
    number: "02",
    name: "PaySight",
    category: "Hackathon collaboration · Fintech · AI",
    summary:
      "Contributed backend hardening and merchant-operations capabilities to a collaborative PayPal merchant command centre.",
    contribution:
      "Eight of the project's 22 commits were contributed through PR #1, including fail-closed PayPal webhook verification, atomic file-backed persistence, Budget Intelligence, a nine-tool Gemini orchestrator and nine isolated test suites.",
    stack: ["Next.js", "TypeScript", "PayPal APIs", "Gemini", "Node.js", "PostgreSQL migration"],
    status: "Team project · PR #1 merged",
    href: "https://github.com/yugomania/Paysight/pull/1",
    hrefLabel: "View my merged contribution",
    secondaryHref: "https://github.com/yugomania/Paysight",
    secondaryLabel: "View project repository",
    featured: true,
  },
  {
    number: "03",
    name: "Inspire Bible Companion",
    category: "Founder project · Web · Mobile · AI",
    summary:
      "A cross-platform Bible study product combining a Next.js web experience, Flutter mobile client, Scripture study tools and an audio-generation pipeline.",
    contribution:
      "Designed and developed a multi-client architecture using Supabase, Cloudflare R2 and a Python Kokoro-TTS/FFmpeg workflow. The web experience is publicly accessible; the mobile release remains on hold pending production-readiness work.",
    stack: ["Next.js", "TypeScript", "Flutter", "Dart", "Python", "Supabase", "Cloudflare R2", "Gemini"],
    status: "Web showcase · Mobile release on hold",
    href: "https://inspire-platform.vercel.app",
    hrefLabel: "Visit web experience",
    secondaryHref: undefined,
    secondaryLabel: undefined,
    featured: true,
  },
  {
    number: "04",
    name: "Wedding management application",
    category: "Personal project · Full-stack web",
    summary:
      "A bespoke wedding platform designed to bring invitations, guest RSVPs, QR check-in and a guestbook into one experience.",
    contribution:
      "Built a Next.js frontend and a layered Go/Fiber REST API backed by PostgreSQL, with QR pass generation, asynchronous email delivery, Docker configuration and backend test/CI scaffolding.",
    stack: ["Next.js", "React", "TypeScript", "Go", "Fiber", "PostgreSQL", "Docker", "GitHub Actions"],
    status: "Personal project · Improvement required",
    href: undefined,
    hrefLabel: undefined,
    secondaryHref: undefined,
    secondaryLabel: undefined,
    featured: false,
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["TypeScript", "React", "Next.js", "Tailwind CSS", "React Hook Form", "Zod"],
  },
  {
    title: "Backend & APIs",
    skills: ["Go", "Fiber", "Node.js", "Python", "REST APIs", "Webhook integrations"],
  },
  {
    title: "Data & infrastructure",
    skills: ["PostgreSQL", "Supabase", "Cloudflare R2", "Docker", "Vercel", "GitHub Actions"],
  },
  {
    title: "Quality & collaboration",
    skills: ["Playwright", "Vitest", "Go testing", "Accessibility testing", "Git", "Code review"],
  },
];
