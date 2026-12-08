import Image from "next/image";
import {
  siCloudflare,
  siDart,
  siDocker,
  siExpress,
  siFlask,
  siFlutter,
  siGin,
  siGit,
  siGithub,
  siGithubactions,
  siGo,
  siGooglegemini,
  siLinux,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siNvidia,
  siPaypal,
  siPostgresql,
  siPython,
  siRabbitmq,
  siReact,
  siRedis,
  siStellar,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVite,
  siVitest,
  type SimpleIcon,
} from "simple-icons";

type IconSpec = {
  icon: SimpleIcon;
  color: string;
  darkInvert?: boolean;
};

const SIMPLE_ICON_MAP: Record<string, IconSpec> = {
  TypeScript: { icon: siTypescript, color: "#3178C6" },
  "Next.js": { icon: siNextdotjs, color: "#111827", darkInvert: true },
  React: { icon: siReact, color: "#087EA4" },
  Vitest: { icon: siVitest, color: "#6E9F18" },
  "GitHub Actions": { icon: siGithubactions, color: "#2088FF" },
  Stellar: { icon: siStellar, color: "#111827", darkInvert: true },
  "PayPal APIs": { icon: siPaypal, color: "#003087" },
  Gemini: { icon: siGooglegemini, color: "#4E61D3" },
  "Node.js": { icon: siNodedotjs, color: "#3C873A" },
  "PostgreSQL migration": { icon: siPostgresql, color: "#336791" },
  PostgreSQL: { icon: siPostgresql, color: "#336791" },
  Flutter: { icon: siFlutter, color: "#02569B" },
  Dart: { icon: siDart, color: "#0175C2" },
  Python: { icon: siPython, color: "#3776AB" },
  Supabase: { icon: siSupabase, color: "#1F8A5B" },
  "Cloudflare R2": { icon: siCloudflare, color: "#E06812" },
  Go: { icon: siGo, color: "#007D9C" },
  Docker: { icon: siDocker, color: "#1D63ED" },
  Gin: { icon: siGin, color: "#008ECF" },
  Flask: { icon: siFlask, color: "#3BABC3" },
  Express: { icon: siExpress, color: "#111827", darkInvert: true },
  Redis: { icon: siRedis, color: "#FF4438" },
  RabbitMQ: { icon: siRabbitmq, color: "#FF6600" },
  MongoDB: { icon: siMongodb, color: "#47A248" },
  Git: { icon: siGit, color: "#F03C2E" },
  Linux: { icon: siLinux, color: "#D99B00" },
  "Tailwind CSS": { icon: siTailwindcss, color: "#06B6D4" },
  Vite: { icon: siVite, color: "#646CFF" },
  GitHub: { icon: siGithub, color: "#181717", darkInvert: true },
  NVIDIA: { icon: siNvidia, color: "#76B900" },
};

const FIBER_PATH =
  "M19.012 10.643c1.183 0 1.89.79 1.662 2.22l-.052.345h-2.777l-.01.05c-.083.553.167.874.685.874.345 0 .645-.153.796-.445l1.21.037c-.295.855-1.09 1.407-2.19 1.407-1.308-.002-1.976-.852-1.751-2.24.214-1.347 1.17-2.246 2.427-2.247zm-5.219.801h.028c.217-.399.65-.8 1.31-.8.871 0 1.545.7 1.3 2.232-.234 1.48-1.103 2.233-2.026 2.233-.63 0-.944-.366-1.042-.767h-.051l-.109.705H11.89l.92-5.796h1.328zm-3.245-1.055H8.097l-.185 1.189h2.21l-.186 1.142h-2.21l-.37 2.327H6.014l.923-5.796h3.795zm.88 4.658H10.1l.693-4.347h1.328l-.694 4.347zm12.208-4.406c.122.002.245.018.364.048l-.195 1.205a1.678 1.678 0 0 0-.514-.073c-.47 0-.876.348-.963.865l-.375 2.36h-1.327l.694-4.346h1.288l-.128.793h.043c.247-.575.657-.85 1.113-.85zm-9.149 1.085c-.486 0-.841.44-.95 1.15-.11.702.099 1.157.585 1.157.489 0 .837-.456.944-1.157.108-.702-.086-1.15-.579-1.15zm-8.676 1.188-.08.51-2.638.004.322-.514zm13.079-1.271c-.43 0-.81.33-.905.76h1.527c.068-.444-.188-.76-.622-.76zm-13.007.716L0 12.364l.356-.51h5.607l-.08.506zm.153-1.06-4.598.005.345-.514h4.333l-.08.51zm5.694-2.43c.373 0 .639.296.592.66-.046.364-.394.662-.768.662-.375 0-.649-.3-.598-.663a.802.802 0 0 1 .774-.659z";

/**
 * Renders the official brand logo for a technology stack item.
 */
export function TechIcon({ name, size = 20 }: { name: string; size?: number }) {
  if (name === "Playwright") {
    return (
      <Image
        src="/images/tech/playwright.svg"
        alt=""
        width={size}
        height={size}
        className="tech-icon-svg"
        style={{ width: size, height: size }}
        aria-hidden="true"
      />
    );
  }

  if (name === "Fiber") {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="#0082A8"
        className="tech-icon-svg"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        <path d={FIBER_PATH} />
      </svg>
    );
  }

  const entry = SIMPLE_ICON_MAP[name];
  if (!entry) {
    return <span className="tech-icon-fallback">{name.slice(0, 2)}</span>;
  }

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={entry.color}
      className={`tech-icon-svg ${entry.darkInvert ? "dark:fill-white" : ""}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <path d={entry.icon.path} />
    </svg>
  );
}
