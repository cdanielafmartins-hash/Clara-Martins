import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, Building2 } from 'lucide-react';
import { EXPERIENCES, OTHER_EXPERIENCES } from '../data/cvData';

type FilterType = 'todas' | 'farmacia' | 'gestao';

export const ExperienceSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('todas');

  const filteredExperiences = EXPERIENCES.filter((exp) => {
    if (filter === 'todas') return true;
    return exp.category === filter;
  });

  return (
    <section
      id="experiencia"
      className="py-16 sm:py-24 bg-[#F8D8E3]/45 border-t border-[#EABAC9]/70"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header + Interactive Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#C23564] mb-3">
              02. Experiência
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-semibold text-[#2B121B]">
              Percurso Profissional
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filtrar experiência profissional"
            className="inline-flex items-center gap-1 p-1 bg-white/95 border border-[#EABAC9] rounded-xl self-start md:self-auto"
          >
            {[
              { id: 'todas', label: 'Todo o percurso' },
              { id: 'farmacia', label: 'Farmácia' },
              { id: 'gestao', label: 'Gestão e Direção' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id as FilterType)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C23564] ${
                    active
                      ? 'bg-[#C23564] text-white'
                      : 'text-[#5E3846] hover:text-[#2B121B] hover:bg-[#F8D8E3]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Varied Experience Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredExperiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: Math.min(idx * 0.05, 0.25),
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group rounded-2xl p-6 sm:p-7 border transition-colors duration-200 backdrop-blur-[2px] ${
                exp.featured
                  ? 'bg-white/95 border-[#E2A4B9] hover:border-[#C23564]'
                  : 'bg-[#FCECF1]/90 border-[#EABAC9] hover:border-[#D95C86]'
              } ${exp.id === 'monteiro-mamede' ? 'md:col-span-2' : ''}`}
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#EABAC9]/75">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[#2B121B] group-hover:text-[#C23564] transition-colors duration-150">
                    {exp.role}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-[#5E3846]">
                    <span className="font-medium text-[#2B121B]">{exp.organization}</span>
                    {exp.location?.trim() && (
                      <>
                        <span aria-hidden="true" className="text-[#D95C86]">
                          ·
                        </span>
                        <span>{exp.location}</span>
                      </>
                    )}
                  </div>
                </div>

                <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#9E254D] tabular-nums whitespace-nowrap shrink-0">
                  {exp.period}
                </span>
              </div>

              {exp.highlights.length > 0 && (
                <ul
                  className={`mt-4 grid gap-2.5 text-sm text-[#5E3846] leading-relaxed ${
                    exp.id === 'monteiro-mamede' ? 'sm:grid-cols-2 sm:gap-x-8' : 'grid-cols-1'
                  }`}
                >
                  {exp.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-2 h-[1.5px] bg-[#C23564] shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.article>
          ))}
        </div>

        {/* Outros Contextos Profissionais */}
        {filter === 'todas' && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 bg-white/92 backdrop-blur-[2px] border border-[#EABAC9] rounded-2xl p-6 sm:p-7"
          >
            <div className="flex items-center gap-2.5 mb-4">
              <Briefcase className="w-4 h-4 text-[#C23564]" />
              <h3 className="text-sm font-semibold text-[#2B121B]">
                Outros Contextos Profissionais
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#EABAC9]">
              {OTHER_EXPERIENCES.map((item) => (
                <div
                  key={`${item.role}-${item.organization}`}
                  className="pt-3 first:pt-0 sm:pt-0 sm:pl-6 sm:first:pl-0"
                >
                  <p className="text-sm font-medium text-[#2B121B]">{item.role}</p>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-[#5E3846]">
                    <Building2 className="w-3.5 h-3.5 text-[#C23564] shrink-0" />
                    <span>{item.organization}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-[family-name:var(--font-mono)] tabular-nums">
                      {item.period}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
