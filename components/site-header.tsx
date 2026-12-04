import Link from "next/link";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";

const linkedin = "https://www.linkedin.com/in/emmanuel-tabah-4247721b0";
const github = "https://github.com/Elvinique";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="#top" aria-label="Emmanuel Tabah home">
        ET<span>.</span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <Link href="#work">Work</Link>
        <Link href="#about">About</Link>
        <Link href="#skills">Skills</Link>
      </nav>
      <div className="header-actions">
        <a className="icon-link" href={github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <Github size={17} />
        </a>
        <a className="icon-link" href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <Linkedin size={17} />
        </a>
        <a className="header-cta" href={linkedin} target="_blank" rel="noreferrer">
          Let&apos;s connect <ArrowUpRight size={14} />
        </a>
      </div>
    </header>
  );
}
