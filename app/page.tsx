import Image from "next/image";
import {
  Award,
  Briefcase,
  Building2,
  Check,
  Clock,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  User,
  Wrench,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Reveal } from "@/components/reveal";
import { ProjectsSection } from "@/components/projects-section";
import { TechIcon } from "@/components/tech-icon";
import {
  educationTimeline,
  profile,
  softSkills,
  technicalSkills,
  workTimeline,
} from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <div className="ambient-glow" aria-hidden="true">
        <div className="ambient-glow-one" />
        <div className="ambient-glow-two" />
      </div>

      <SiteHeader />

      <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 1. Hero Section */}
        <section
          id="home"
          className="min-h-screen flex items-center justify-center pt-24 pb-12 md:pt-16"
        >
          <div className="max-w-5xl mx-auto px-4 w-full">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/3 relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#3DDC84] to-[#4B8BBE] rounded-full blur-md opacity-35 group-hover:opacity-60 transition duration-1000" />
                <div className="relative aspect-square w-56 sm:w-64 mx-auto rounded-full border-4 border-[#3DDC84] dark:border-[#4B8BBE] shadow-xl overflow-hidden bg-white">
                  <Image
                    src={profile.headshotSrc}
                    alt={profile.name}
                    width={420}
                    height={476}
                    priority
                    className="w-full h-full object-cover object-[center_14%] scale-105"
                  />
                </div>
              </div>

              <div className="lg:w-2/3 text-center lg:text-left">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 tracking-tight bg-gradient-to-r from-[#3DDC84] to-[#4B8BBE] bg-clip-text text-transparent">
                  {profile.name}
                </h1>
                <p className="text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-8 font-normal">
                  {profile.role}
                </p>

                <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-5">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-gradient-to-r from-[#3DDC84] to-[#073042] dark:from-[#4B8BBE] dark:to-[#306998] text-white font-medium hover:opacity-95 transition-all duration-300 hover:scale-105 shadow-md"
                  >
                    <Mail className="w-5 h-5" />
                    <span>{profile.email}</span>
                  </a>
                </div>

                <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-sm"
                  >
                    <Github className="w-5 h-5" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0A66C2] text-white font-medium hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-sm"
                  >
                    <Linkedin className="w-5 h-5" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. About Me & Skills Section */}
        <Reveal>
          <section id="about" className="py-20 scroll-mt-16">
            <div className="max-w-4xl mx-auto px-4">
              <div className="flex items-center gap-3 mb-8 justify-center">
                <User className="w-7 h-7 text-[#3DDC84] dark:text-[#4B8BBE]" />
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                  About Me
                </h2>
              </div>

              <div className="max-w-none mb-12">
                <p className="text-lg text-gray-700 dark:text-gray-300 text-center leading-relaxed">
                  {profile.bio}
                </p>
                <div className="flex justify-center mt-8">
                  <a
                    href={profile.cvHref}
                    download="Emmanuel_Tabah_CV.pdf"
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 hover:scale-105 border border-gray-200/70 dark:border-gray-700/70 shadow-sm"
                  >
                    <Download className="w-5 h-5" />
                    <span>Download CV</span>
                  </a>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2.5 text-gray-900 dark:text-white">
                    <Wrench className="w-5 h-5 text-[#3DDC84] dark:text-[#4B8BBE]" />
                    <span>Technical Skills</span>
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {technicalSkills.map((skill) => (
                      <div
                        key={skill}
                        className="flex items-center gap-2 px-3.5 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-200/70 dark:border-gray-700/60 rounded-full shadow-2xs hover:border-[#3DDC84] dark:hover:border-[#4B8BBE] transition-colors"
                      >
                        <TechIcon name={skill} size={16} />
                        <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2.5 text-gray-900 dark:text-white">
                    <User className="w-5 h-5 text-[#3DDC84] dark:text-[#4B8BBE]" />
                    <span>Strengths &amp; Collaboration</span>
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {softSkills.map((skill) => (
                      <div
                        key={skill}
                        className="flex items-center gap-2 px-3.5 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-200/70 dark:border-gray-700/60 rounded-full shadow-2xs"
                      >
                        <Check className="w-4 h-4 text-[#16a34a] dark:text-[#4B8BBE]" />
                        <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* 3. Filterable Projects Section */}
        <Reveal>
          <ProjectsSection />
        </Reveal>

        {/* 4. Experience & Education Timeline */}
        <Reveal>
          <section id="experience" className="py-20 scroll-mt-16">
            <div className="max-w-5xl mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold inline-flex items-center gap-3">
                  <Clock className="w-8 h-8 text-[#3DDC84] dark:text-[#4B8BBE]" />
                  <span className="bg-gradient-to-r from-[#3DDC84] to-[#4B8BBE] bg-clip-text text-transparent">
                    Career &amp; Education
                  </span>
                </h2>
              </div>

              <div className="relative">
                <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#3DDC84] via-[#4B8BBE] to-[#3DDC84] bg-[length:100%_200%] animate-gradient" />

                <div className="space-y-10">
                  {workTimeline.map((item) => (
                    <div
                      key={`${item.position}-${item.period}`}
                      className="relative pl-12 sm:pl-24 group"
                    >
                      <div className="hidden sm:block absolute left-[31px] top-8 h-full w-8 border-t-2 border-[#3DDC84]/25 dark:border-[#4B8BBE]/25 group-hover:border-[#3DDC84] dark:group-hover:border-[#4B8BBE] transition-colors" />
                      <div className="absolute left-0 sm:left-4 top-4 w-8 h-8 rounded-xl bg-white dark:bg-gray-900 shadow-lg flex items-center justify-center border-2 border-[#3DDC84] dark:border-[#4B8BBE] transform group-hover:scale-110 transition-transform">
                        <Briefcase className="w-4 h-4 text-[#16a34a] dark:text-[#4B8BBE]" />
                      </div>

                      <div className="bg-white/75 dark:bg-gray-900/60 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-lg transition-all duration-300 group-hover:shadow-xl border border-gray-200/70 dark:border-gray-700/60 group-hover:border-[#3DDC84]/50 dark:group-hover:border-[#4B8BBE]/50">
                        <div className="flex flex-col gap-4">
                          <div className="flex items-center justify-between flex-wrap gap-3">
                            <h3 className="text-xl font-semibold text-[#0f766e] dark:text-[#4B8BBE]">
                              {item.position}
                            </h3>
                            <span className="px-4 py-1 text-sm rounded-full bg-[#3DDC84]/15 dark:bg-[#4B8BBE]/15 text-[#0f766e] dark:text-[#7dd3fc] font-medium">
                              {item.type}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                            <Building2 className="w-4 h-4 flex-shrink-0" />
                            <span>
                              {item.company} • {item.period}
                            </span>
                          </p>
                          <div className="space-y-3">
                            {item.achievements.map((point) => (
                              <div
                                key={point}
                                className="flex items-start gap-3 text-base group/item"
                              >
                                <span className="w-5 h-5 rounded-full bg-[#3DDC84]/15 dark:bg-[#4B8BBE]/15 flex items-center justify-center flex-shrink-0 mt-1 group-hover/item:bg-[#3DDC84]/25 dark:group-hover/item:bg-[#4B8BBE]/25 transition-colors">
                                  <Check className="w-3 h-3 text-[#16a34a] dark:text-[#4B8BBE]" />
                                </span>
                                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                  {point}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {educationTimeline.map((item) => (
                    <div
                      key={`${item.title}-${item.period}`}
                      className="relative pl-12 sm:pl-24 group"
                    >
                      <div className="hidden sm:block absolute left-[31px] top-8 h-full w-8 border-t-2 border-[#3DDC84]/25 dark:border-[#4B8BBE]/25 group-hover:border-[#3DDC84] dark:group-hover:border-[#4B8BBE] transition-colors" />
                      <div className="absolute left-0 sm:left-4 top-4 w-8 h-8 rounded-xl bg-white dark:bg-gray-900 shadow-lg flex items-center justify-center border-2 border-[#3DDC84] dark:border-[#4B8BBE] transform group-hover:scale-110 transition-transform">
                        {item.badgeType === "degree" ? (
                          <GraduationCap className="w-4 h-4 text-[#16a34a] dark:text-[#4B8BBE]" />
                        ) : (
                          <Award className="w-4 h-4 text-[#16a34a] dark:text-[#4B8BBE]" />
                        )}
                      </div>

                      <div className="bg-white/75 dark:bg-gray-900/60 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-lg transition-all duration-300 group-hover:shadow-xl border border-gray-200/70 dark:border-gray-700/60 group-hover:border-[#3DDC84]/50 dark:group-hover:border-[#4B8BBE]/50">
                        <div className="flex flex-col gap-3">
                          <h3 className="text-xl font-semibold text-[#0f766e] dark:text-[#4B8BBE]">
                            {item.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                            {item.badgeType === "degree" ? (
                              <GraduationCap className="w-4 h-4 flex-shrink-0" />
                            ) : (
                              <Award className="w-4 h-4 flex-shrink-0" />
                            )}
                            <span>
                              {item.institution} • {item.period}
                            </span>
                          </p>
                          <div className="space-y-3 mt-1">
                            {item.highlights.map((highlight) => (
                              <div
                                key={highlight}
                                className="flex items-start gap-3 text-base group/item"
                              >
                                <span className="w-5 h-5 rounded-full bg-[#3DDC84]/15 dark:bg-[#4B8BBE]/15 flex items-center justify-center flex-shrink-0 mt-1">
                                  <Check className="w-3 h-3 text-[#16a34a] dark:text-[#4B8BBE]" />
                                </span>
                                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                  {highlight}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* 5. Contact Section */}
        <Reveal>
          <section id="contact" className="py-20 scroll-mt-16">
            <div className="max-w-4xl mx-auto px-4">
              <h2 className="text-3xl font-bold mb-12 text-center text-gray-900 dark:text-white">
                Contact
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <a
                  href={`mailto:${profile.email}`}
                  className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 duration-300 group"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 mb-4 rounded-lg bg-[#3DDC84]/15 dark:bg-[#4B8BBE]/15 flex items-center justify-center group-hover:bg-[#3DDC84]/25 dark:group-hover:bg-[#4B8BBE]/25 transition-colors">
                      <Mail className="w-6 h-6 text-[#16a34a] dark:text-[#4B8BBE]" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                      E-mail
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm break-all">
                      {profile.email}
                    </p>
                  </div>
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 duration-300 group"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 mb-4 rounded-lg bg-[#3DDC84]/15 dark:bg-[#4B8BBE]/15 flex items-center justify-center group-hover:bg-[#3DDC84]/25 dark:group-hover:bg-[#4B8BBE]/25 transition-colors">
                      <Github className="w-6 h-6 text-[#16a34a] dark:text-[#4B8BBE]" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                      GitHub
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {profile.githubHandle}
                    </p>
                  </div>
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 duration-300 group"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 mb-4 rounded-lg bg-[#3DDC84]/15 dark:bg-[#4B8BBE]/15 flex items-center justify-center group-hover:bg-[#3DDC84]/25 dark:group-hover:bg-[#4B8BBE]/25 transition-colors">
                      <Linkedin className="w-6 h-6 text-[#16a34a] dark:text-[#4B8BBE]" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                      LinkedIn
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {profile.linkedinHandle}
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </section>
        </Reveal>
      </main>

      <footer className="relative z-10 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              © {new Date().getFullYear()} {profile.name}. All rights reserved.
            </p>
            <div className="mt-4 flex justify-center space-x-6 text-sm">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-[#16a34a] dark:hover:text-[#4B8BBE] transition-colors"
              >
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-[#16a34a] dark:hover:text-[#4B8BBE] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="text-gray-600 dark:text-gray-400 hover:text-[#16a34a] dark:hover:text-[#4B8BBE] transition-colors"
              >
                E-mail
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
