"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowDown, Check, ChevronDown, Copy, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

const HERO_ROLES = [
  "Full-Stack, Mobile & Backend Software Engineer",
  "Go & Python Backend Systems Engineer",
  "Flutter & Next.js Product Engineer",
  "AI Integrations & Primary-Source Verification",
] as const;

const HERO_PROOF = [
  { value: "6 Merged PRs", label: "Stellar Ecosystem" },
  { value: "24 Translations", label: "Inspire Web & Android" },
  { value: "Top 10 Finalist", label: "GITEX Nigeria 2026" },
] as const;

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    }, 3800);

    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore if clipboard access is blocked
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 md:pt-20 overflow-hidden"
    >
      <div className="hero-dot-grid absolute inset-0 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-14">
          {/* Clean Portrait with subtle rotating gradient halo */}
          <div className="lg:w-1/3 flex justify-center hero-entrance hero-delay-1">
            <div className="relative group w-56 h-56 sm:w-64 sm:h-64">
              <div
                className="portrait-ring-spin absolute -inset-2 rounded-full bg-gradient-to-tr from-[#3DDC84] via-[#4B8BBE] to-transparent opacity-35 blur-md group-hover:opacity-60 transition duration-700"
                aria-hidden="true"
              />
              <div
                className="portrait-ring-spin absolute -inset-1 rounded-full bg-gradient-to-r from-[#3DDC84]/60 via-transparent to-[#4B8BBE]/60 opacity-75"
                aria-hidden="true"
              />

              <div className="relative w-full h-full rounded-full border-4 border-[#3DDC84] dark:border-[#4B8BBE] shadow-2xl overflow-hidden bg-white">
                <Image
                  src={profile.headshotSrc}
                  alt={profile.name}
                  width={420}
                  height={476}
                  priority
                  className="w-full h-full object-cover object-[center_14%] scale-105 transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </div>
          </div>

          {/* Copy, animated name, smooth crossfading role line, CTAs, and proof strip */}
          <div className="lg:w-2/3 text-center lg:text-left">
            <div className="hero-entrance hero-delay-1 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-gray-100/90 dark:bg-gray-800/85 border border-gray-200/80 dark:border-gray-700/80 backdrop-blur-sm mb-5 shadow-2xs">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3DDC84] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#22c55e]" />
              </span>
              <span className="font-mono text-xs font-medium text-gray-700 dark:text-gray-300">
                Open to Backend, Full-Stack &amp; Cloud Roles · Lagos / Remote
              </span>
            </div>

            {/* Word-by-word animated entrance + continuous light shimmer */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-3 tracking-tight">
              <span className="sr-only">{profile.name}</span>
              <span aria-hidden="true" className="inline-flex flex-wrap justify-center lg:justify-start gap-x-3">
                {profile.name.split(" ").map((word, wordIdx) => (
                  <span
                    key={word}
                    className="hero-letter"
                    style={{ animationDelay: `${0.08 + wordIdx * 0.14}s` }}
                  >
                    <span className="hero-name-shimmer bg-clip-text text-transparent inline-block">
                      {word}
                    </span>
                  </span>
                ))}
              </span>
            </h1>

            {/* Smooth overlapping crossfade + gentle glide for rotating specialties */}
            <div className="hero-entrance hero-delay-3 grid mb-7 items-center justify-items-center lg:justify-items-start">
              {HERO_ROLES.map((role, index) => {
                const isActive = index === roleIndex;
                return (
                  <p
                    key={role}
                    aria-hidden={!isActive}
                    className={`[grid-area:1/1] text-xl lg:text-2xl text-gray-600 dark:text-gray-300 font-normal transition-all duration-700 ease-out ${
                      isActive
                        ? "opacity-100 translate-y-0 blur-0"
                        : "opacity-0 translate-y-2 blur-[2px] pointer-events-none select-none"
                    }`}
                  >
                    {role}
                  </p>
                );
              })}
            </div>

            {/* Row 1: Primary email CTA + Copy button */}
            <div className="hero-entrance hero-delay-4 flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-4">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-gradient-to-r from-[#3DDC84] to-[#073042] dark:from-[#4B8BBE] dark:to-[#306998] text-white font-medium hover:opacity-95 transition-all duration-300 hover:scale-[1.03] shadow-md"
              >
                <Mail className="w-5 h-5" />
                <span>{profile.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className={`inline-flex items-center gap-2 px-4 py-3 rounded-lg border text-sm font-medium transition-all duration-200 cursor-pointer ${
                  copied
                    ? "bg-[#3DDC84]/15 dark:bg-[#4B8BBE]/20 border-[#3DDC84] dark:border-[#4B8BBE] text-[#15803d] dark:text-[#93c5fd]"
                    : "bg-white/80 dark:bg-gray-800/80 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:border-gray-400 dark:hover:border-gray-500"
                }`}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? "Copied!" : "Copy"}</span>
              </button>
            </div>

            {/* Row 2: GitHub, LinkedIn & Explore Projects */}
            <div className="hero-entrance hero-delay-5 flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium hover:opacity-90 transition-all duration-300 hover:scale-[1.03] shadow-sm"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0A66C2] text-white font-medium hover:opacity-90 transition-all duration-300 hover:scale-[1.03] shadow-sm"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white/75 dark:bg-gray-900/75 text-gray-800 dark:text-gray-200 font-medium hover:border-[#3DDC84] dark:hover:border-[#4B8BBE] transition-all duration-300 hover:scale-[1.03]"
              >
                <span>View Projects</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>

            {/* Credibility proof strip */}
            <div className="hero-entrance hero-delay-6 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mx-auto lg:mx-0">
              {HERO_PROOF.map((item) => (
                <div
                  key={item.value}
                  className="px-4 py-3 rounded-xl bg-white/70 dark:bg-gray-900/60 backdrop-blur-md border border-gray-200/80 dark:border-gray-800 shadow-2xs text-center lg:text-left"
                >
                  <p className="text-sm font-bold text-gray-900 dark:text-white">
                    {item.value}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Subtle scroll-down indicator on desktop */}
      <a
        href="#about"
        aria-label="Scroll to About Me"
        className="hidden lg:inline-flex items-center gap-1.5 absolute bottom-7 left-1/2 -translate-x-1/2 text-xs font-mono text-gray-500 dark:text-gray-400 hover:text-[#16a34a] dark:hover:text-[#4B8BBE] transition-colors"
      >
        <span>Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
