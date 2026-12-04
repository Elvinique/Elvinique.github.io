"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  Check,
  ChevronDown,
  Copy,
  Github,
  Linkedin,
  Mail,
  Volume2,
  VolumeX,
} from "lucide-react";
import { profile } from "@/data/portfolio";

const HERO_PROOF = [
  { value: "6 Merged PRs", label: "Stellar Ecosystem" },
  { value: "24 Translations", label: "Inspire Web & Android" },
  { value: "Top 10 Finalist", label: "GITEX Nigeria 2026" },
] as const;

/**
 * Synthesizes a subtle mechanical typewriter key click via Web Audio API.
 */
function playTypewriterKeySound(ctx: AudioContext, isSpace: boolean) {
  if (ctx.state !== "running") return;

  const now = ctx.currentTime;

  // Short filtered noise burst for crisp mechanical key strike
  const bufferSize = Math.floor(ctx.sampleRate * 0.022);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i += 1) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = isSpace ? 950 : 2100 + Math.random() * 450;
  filter.Q.value = 1.4;

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(isSpace ? 0.08 : 0.11, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.022);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noise.start(now);

  // Subtle low-mid key bottom-out thump
  const osc = ctx.createOscillator();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(isSpace ? 130 : 185 + Math.random() * 30, now);
  osc.frequency.exponentialRampToValueAtTime(55, now + 0.025);

  const oscGain = ctx.createGain();
  oscGain.gain.setValueAtTime(0.055, now);
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.026);

  osc.connect(oscGain);
  oscGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.028);
}

export function HeroSection() {
  const fullName = profile.name;
  const [typedCount, setTypedCount] = useState<number>(fullName.length);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const soundEnabledRef = useRef<boolean>(soundEnabled);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  const ensureAudioContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  // Unlock Web Audio cleanly on first user interaction so key clicks play automatically once permitted
  useEffect(() => {
    const unlock = () => {
      if (soundEnabledRef.current) {
        ensureAudioContext();
      }
    };
    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [ensureAudioContext]);

  // Typewriter loop: E -> m -> m ... -> Emmanuel Tabah -> hold -> clear -> repeat
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let timeoutId: number | undefined;
    let cancelled = false;
    let index = 0;
    let phase: "typing" | "holding" | "erasing" | "pausing" = "typing";

    const scheduleNext = () => {
      if (cancelled) return;

      if (phase === "typing") {
        if (index < fullName.length) {
          index += 1;
          setTypedCount(index);

          const typedChar = fullName[index - 1];
          if (soundEnabledRef.current && audioCtxRef.current) {
            playTypewriterKeySound(audioCtxRef.current, typedChar === " ");
          }

          const delay = typedChar === " " ? 190 : 115 + Math.floor(Math.random() * 35);
          timeoutId = window.setTimeout(scheduleNext, delay);
        } else {
          phase = "holding";
          timeoutId = window.setTimeout(scheduleNext, 3400);
        }
      } else if (phase === "holding") {
        phase = "erasing";
        timeoutId = window.setTimeout(scheduleNext, 60);
      } else if (phase === "erasing") {
        if (index > 0) {
          index -= 1;
          setTypedCount(index);
          timeoutId = window.setTimeout(scheduleNext, 42);
        } else {
          phase = "pausing";
          timeoutId = window.setTimeout(scheduleNext, 480);
        }
      } else {
        phase = "typing";
        timeoutId = window.setTimeout(scheduleNext, 120);
      }
    };

    // Start from character 1 ("E") right after mount
    const startTimer = window.setTimeout(() => {
      if (!cancelled) {
        setTypedCount(0);
        timeoutId = window.setTimeout(scheduleNext, 260);
      }
    }, 80);

    return () => {
      cancelled = true;
      window.clearTimeout(startTimer);
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [fullName]);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      const ctx = ensureAudioContext();
      if (ctx) {
        playTypewriterKeySound(ctx, false);
      }
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard access is blocked
    }
  };

  const visibleName = fullName.slice(0, typedCount);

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

          {/* Copy, typewriter name, static role subtitle, CTAs, and proof strip */}
          <div className="lg:w-2/3 text-center lg:text-left">
            <div className="hero-entrance hero-delay-1 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-gray-100/90 dark:bg-gray-800/85 border border-gray-200/80 dark:border-gray-700/80 backdrop-blur-sm shadow-2xs">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3DDC84] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#22c55e]" />
                </span>
                <span className="font-mono text-xs font-medium text-gray-700 dark:text-gray-300">
                  Open to Backend, Full-Stack &amp; Cloud Roles · Lagos / Remote
                </span>
              </div>

              <button
                type="button"
                onClick={handleToggleSound}
                aria-label={soundEnabled ? "Mute typewriter sound" : "Enable typewriter sound"}
                title={soundEnabled ? "Typewriter sound on (click to mute)" : "Typewriter sound muted"}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-gray-100/90 dark:bg-gray-800/85 border border-gray-200/80 dark:border-gray-700/80 text-gray-600 dark:text-gray-300 hover:border-[#3DDC84] dark:hover:border-[#4B8BBE] transition-colors cursor-pointer text-xs font-mono"
              >
                {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#16a34a] dark:text-[#4B8BBE]" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span className="sr-only sm:not-sr-only">{soundEnabled ? "Sound" : "Muted"}</span>
              </button>
            </div>

            {/* Typewriter animated name with zero layout shift */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-3 tracking-tight">
              <span className="sr-only">{profile.name}</span>
              <span aria-hidden="true" className="inline-grid">
                <span className="[grid-area:1/1] invisible select-none">
                  {profile.name}
                  <span className="typewriter-cursor" />
                </span>
                <span className="[grid-area:1/1]">
                  <span className="hero-name-gradient bg-clip-text text-transparent">
                    {visibleName}
                  </span>
                  <span className="typewriter-cursor" />
                </span>
              </span>
            </h1>

            <p className="hero-entrance hero-delay-2 text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-7 font-normal">
              {profile.role}
            </p>

            {/* Row 1: Primary email CTA + Copy button */}
            <div className="hero-entrance hero-delay-3 flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-4">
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
            <div className="hero-entrance hero-delay-4 flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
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
            <div className="hero-entrance hero-delay-5 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mx-auto lg:mx-0">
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
