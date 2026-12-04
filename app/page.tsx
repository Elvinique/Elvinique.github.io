import { ArrowDown, ArrowUpRight, Github, Linkedin, MoveUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { ProjectCard } from "@/components/project-card";
import { projects, skillGroups } from "@/data/projects";

const linkedin = "https://www.linkedin.com/in/emmanuel-tabah-4247721b0";
const github = "https://github.com/Elvinique";

export default function Home() {
  return (
    <main id="top">
      <div className="page-shell">
        <SiteHeader />

        <section className="hero-section">
          <div className="hero-copy">
            <div className="availability"><span className="availability-dot" /> FULL-STACK SOFTWARE ENGINEER</div>
            <h1>Building useful products.<br /><span>Solving real problems.</span></h1>
            <p className="hero-description">
              I&apos;m Emmanuel Tabah. I work across frontend, backend and product engineering —
              turning ideas into thoughtful web applications, dependable systems and practical integrations.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowDown size={16} /></a>
              <a className="button button-quiet" href={linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a>
            </div>
            <div className="hero-footnote">
              <span>Based in Nigeria</span><span className="footnote-separator">/</span><span>Open to global opportunities</span>
            </div>
          </div>
          <div className="hero-aside" aria-label="Engineering focus">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="hero-monogram">ET<span>.</span></div>
            <div className="hero-aside-note">
              <span className="note-index">01 — 04</span>
              <span>Frontend / Backend / APIs / Product</span>
            </div>
          </div>
        </section>

        <section className="proof-strip" aria-label="Portfolio highlights">
          <div><strong>06</strong><span>Merged open-source PRs</span></div>
          <div><strong>03</strong><span>Stellar ecosystem repositories</span></div>
          <div><strong>08 / 22</strong><span>PaySight commits in team PR</span></div>
          <div><strong>Full-stack</strong><span>Web and backend engineering</span></div>
        </section>

        <section className="section work-section" id="work">
          <div className="section-heading">
            <div>
              <p className="section-kicker">SELECTED WORK <span>01 — 04</span></p>
              <h2>Engineering in practice.</h2>
            </div>
            <p className="section-intro">A selection of product work and open-source contributions. Each project highlights the problem, the engineering decisions and my specific role.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
          </div>
          <p className="integrity-note"><span>Note</span> Project descriptions reflect the inspected code and contribution records. Some projects are presented with known release or remediation limitations.</p>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading">
            <div>
              <p className="section-kicker">A LITTLE ABOUT ME <span>02</span></p>
              <h2>Engineering with<br />ownership and care.</h2>
            </div>
            <div className="about-copy">
              <p>I enjoy working across the layers of a product: understanding the user problem, shaping the interface, designing the API and making sure the system behaves reliably.</p>
              <p>My experience includes independent product development, collaborative hackathon work and contributions to established open-source codebases in the Stellar ecosystem.</p>
              <a className="text-link" href={github} target="_blank" rel="noreferrer">Explore my GitHub profile <MoveUpRight size={15} /></a>
            </div>
          </div>
          <div className="principles-grid">
            <div><span>01</span><h3>Build end to end</h3><p>Connect interfaces, application logic, data and integrations into coherent product experiences.</p></div>
            <div><span>02</span><h3>Make it dependable</h3><p>Value validation, automated tests, secure defaults and clear failure handling.</p></div>
            <div><span>03</span><h3>Work in the open</h3><p>Collaborate through pull requests, technical feedback and maintainable changes.</p></div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <div>
              <p className="section-kicker">TECHNICAL TOOLKIT <span>03</span></p>
              <h2>Tools I work with.</h2>
            </div>
            <p className="section-intro">A practical toolkit demonstrated across my projects and merged contributions.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <div className="skill-group" key={group.title}>
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.title}</h3>
                <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div>
            <p className="section-kicker">HAVE A PROJECT OR OPPORTUNITY? <span>04</span></p>
            <h2>Let&apos;s build something<br /><em>that matters.</em></h2>
          </div>
          <div className="contact-action">
            <p>I&apos;m interested in meaningful engineering work, collaborative teams and opportunities to keep building.</p>
            <a className="button button-primary" href={linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a>
            <div className="contact-socials">
              <a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
              <a href={github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
            </div>
          </div>
        </section>

        <footer className="site-footer">
          <a className="wordmark" href="#top">ET<span>.</span></a>
          <span>Designed and built with care.</span>
          <span>© {new Date().getFullYear()} Emmanuel Tabah</span>
        </footer>
      </div>
    </main>
  );
}
