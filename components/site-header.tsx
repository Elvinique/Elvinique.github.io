"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  Award,
  Briefcase,
  GraduationCap,
  Home,
  Mail,
  Menu,
  Moon,
  Sun,
  User,
  X,
} from "lucide-react";
import { useViewportMode } from "@/hooks/use-viewport-mode";

const NAV_LINKS = [
  { id: "home", href: "#home", text: "Start", Icon: Home },
  { id: "about", href: "#about", text: "About Me", Icon: User },
  { id: "projects", href: "#projects", text: "Projects", Icon: Briefcase },
  { id: "programmes", href: "#programmes", text: "Programmes", Icon: Award },
  { id: "experience", href: "#experience", text: "Education", Icon: GraduationCap },
  { id: "contact", href: "#contact", text: "Contact", Icon: Mail },
] as const;

function subscribeTheme(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  window.addEventListener("storage", callback);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("dark");
}

function getThemeServerSnapshot(): boolean {
  return false;
}

export function SiteHeader() {
  const { mode, isScrolled } = useViewportMode();
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  const isMobileMenuOpen = menuOpen && mode !== "desktop";

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.05 },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const nextDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 w-full backdrop-blur-md z-50 transition-all duration-300 ${
          isScrolled || isMobileMenuOpen
            ? "bg-white/85 dark:bg-gray-900/85 shadow-lg border-b border-gray-200/60 dark:border-gray-800/70"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="relative flex justify-between items-center h-16">
            <a
              href="#home"
              aria-label="Emmanuel Tabah home"
              onClick={() => setMenuOpen(false)}
              className="group flex items-center gap-2 flex-shrink-0"
            >
              <div className="w-10 h-10 rounded-full border-2 border-[#3DDC84] dark:border-[#4B8BBE] bg-gray-900 dark:bg-gray-950 text-white flex items-center justify-center font-bold text-sm tracking-tight shadow-sm transition-transform duration-300 group-hover:scale-105">
                ET<span className="text-[#3DDC84] dark:text-[#4B8BBE]">.</span>
              </div>
            </a>

            <div className="hidden md:flex items-center md:space-x-4 lg:space-x-7 md:absolute md:left-1/2 md:-translate-x-1/2">
              {NAV_LINKS.map(({ id, href, text, Icon }) => {
                const isActive = activeSection === id;
                return (
                  <a
                    key={id}
                    href={href}
                    className={`flex items-center gap-2 text-sm font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "text-[#16a34a] dark:text-[#4B8BBE]"
                        : "text-gray-700 dark:text-gray-300 hover:text-[#3DDC84] dark:hover:text-[#4B8BBE]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{text}</span>
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label={isMobileMenuOpen ? "Close menu" : "Toggle menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {isMobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2 border-t border-gray-200/70 dark:border-gray-800/70">
              {NAV_LINKS.map(({ id, href, text, Icon }) => (
                <a
                  key={id}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    activeSection === id
                      ? "bg-[#3DDC84]/15 dark:bg-[#4B8BBE]/20 text-gray-900 dark:text-white"
                      : "text-gray-700 dark:text-gray-300 hover:text-[#3DDC84] dark:hover:text-[#4B8BBE]"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{text}</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Mobile floating theme toggle (bottom-right when menu closed) */}
      {!isMobileMenuOpen && (
        <div className="md:hidden fixed bottom-4 right-4 z-50">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-3 rounded-lg bg-gray-100/85 dark:bg-gray-800/85 backdrop-blur-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors shadow-lg border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      )}

      {/* Desktop floating theme toggle (top-right) */}
      <div className="hidden md:block fixed top-3 right-4 z-50">
        <button
          type="button"
          onClick={toggleTheme}
          className="p-2.5 rounded-lg bg-gray-100/85 dark:bg-gray-800/85 backdrop-blur-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors shadow-lg border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </>
  );
}
