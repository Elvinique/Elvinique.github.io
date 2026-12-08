import { Award, CheckCircle2, ExternalLink } from "lucide-react";
import { technologyProgrammes } from "@/data/portfolio";
import { TechIcon } from "@/components/tech-icon";

export function ProgrammesSection() {
  return (
    <section
      id="programmes"
      aria-labelledby="programmes-heading"
      className="py-20 scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-4 justify-center text-center">
          <Award className="w-7 h-7 text-[#3DDC84] dark:text-[#4B8BBE] flex-shrink-0" aria-hidden="true" />
          <h2
            id="programmes-heading"
            className="text-3xl font-bold text-gray-900 dark:text-white"
          >
            Recognition &amp; Technology Programmes
          </h2>
        </div>

        <p className="text-center text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12 text-base leading-relaxed">
          Verified developer and engineering programme memberships supporting ongoing tooling, systems research, and technical growth.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {technologyProgrammes.map((item) => (
            <article
              key={item.id}
              className="bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl p-6 sm:p-7 shadow-sm hover:shadow-md hover:border-[#3DDC84]/60 dark:hover:border-[#4B8BBE]/60 transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700/80 grid place-items-center flex-shrink-0">
                      <TechIcon name={item.organization} size={22} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white leading-snug">
                        {item.programme}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {item.achievement ? `${item.achievement} · ${item.organization}` : item.organization}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#3DDC84]/12 dark:bg-[#4B8BBE]/15 text-[#15803d] dark:text-[#7dd3fc] border border-[#3DDC84]/25 dark:border-[#4B8BBE]/30">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{item.status}</span>
                    </span>
                    <span className="font-mono text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200/70 dark:border-gray-700/70">
                      {item.year}
                    </span>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed mt-5 mb-6">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
                <a
                  href={item.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.officialLabel} for ${item.programme}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#16a34a] dark:hover:text-[#4B8BBE] transition-colors"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>{item.officialLabel}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
