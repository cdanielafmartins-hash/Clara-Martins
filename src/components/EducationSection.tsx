import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  CalendarRange,
  ChevronDown,
  ChevronUp,
  Download,
  GraduationCap,
  Loader2,
} from 'lucide-react';
import {
  TimelineCategory,
  UNIVERSITY_FORMATIONS,
  VERTICAL_TIMELINE,
} from '../data/cvData';
import { generateAndDownloadTimelinePdf } from '../utils/pdfUtils';
import { HorizontalTimeline } from './HorizontalTimeline';

type TimelineFilter = 'todas' | TimelineCategory;

const TIMELINE_TABS: { id: TimelineFilter; label: string }[] = [
  { id: 'todas', label: 'Cronograma completo' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'academica', label: 'Formação Académica' },
  { id: 'continua', label: 'Formação Contínua' },
];

export const EducationSection: React.FC = () => {
  const [expandedModules, setExpandedModules] = useState(false);
  const [timelineFilter, setTimelineFilter] = useState<TimelineFilter>('todas');
  const [downloadingTimeline, setDownloadingTimeline] = useState(false);

  const filteredTimeline = VERTICAL_TIMELINE.filter((item) =>
    timelineFilter === 'todas' ? true : item.category === timelineFilter
  );

  const handleDownloadTimeline = async () => {
    setDownloadingTimeline(true);
    try {
      await generateAndDownloadTimelinePdf();
    } finally {
      setDownloadingTimeline(false);
    }
  };

  return (
    <section id="formacao" className="py-16 sm:py-24 border-t border-[#EABAC9]/70">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Title */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wider text-[#C23564] mb-3">
            03. Formação
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-semibold text-[#2B121B]">
            Formação Académica e Cronograma
          </h2>
        </div>

        {/* Part A: Formação Académica e Universitária */}
        <div className="mb-16">
          <div className="flex items-center gap-2.5 mb-6">
            <GraduationCap className="w-5 h-5 text-[#C23564]" />
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[#2B121B]">
              Formação Académica e Universitária
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {UNIVERSITY_FORMATIONS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.06, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-white/94 backdrop-blur-[2px] border border-[#EABAC9] hover:border-[#C23564] rounded-2xl p-6 sm:p-7 transition-colors duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                    <span className="font-medium text-[#C23564]">{item.categoryLabel}</span>
                    <span className="font-[family-name:var(--font-mono)] text-[#8A5668] tabular-nums">
                      {item.period}
                    </span>
                  </div>

                  <h4 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#2B121B] leading-snug">
                    {item.title}
                  </h4>

                  <p className="mt-1 text-sm font-medium text-[#5E3846]">
                    {item.institution}
                    {item.location?.trim() ? ` · ${item.location}` : ''}
                  </p>

                  {/* UMinho 3 Courses List */}
                  {item.courses && item.courses.length > 0 && (
                    <ul className="mt-5 pt-4 border-t border-[#EABAC9] space-y-2.5">
                      {item.courses.map((course) => (
                        <li
                          key={course.title}
                          className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-sm"
                        >
                          <span className="font-medium text-[#2B121B]">{course.title}</span>
                          <span className="font-[family-name:var(--font-mono)] text-xs text-[#9E254D] tabular-nums whitespace-nowrap shrink-0">
                            {course.period}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Aromaterapia Expandable Modules */}
                  {item.subModules && item.subModules.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-[#EABAC9]">
                      <button
                        type="button"
                        onClick={() => setExpandedModules((prev) => !prev)}
                        aria-expanded={expandedModules}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C23564] hover:text-[#9E254D] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C23564]"
                      >
                        <span>
                          {expandedModules
                            ? 'Ocultar unidades de formação'
                            : `Ver ${item.subModules.length} unidades de formação`}
                        </span>
                        {expandedModules ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>

                      {expandedModules && (
                        <ul className="mt-4 space-y-3">
                          {item.subModules.map((mod) => (
                            <li
                              key={mod.title}
                              className="pb-3 last:pb-0 border-b last:border-b-0 border-[#EABAC9]/60"
                            >
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <span className="text-sm font-medium text-[#2B121B]">
                                  {mod.title}
                                </span>
                                <span className="font-[family-name:var(--font-mono)] text-xs text-[#8A5668] tabular-nums">
                                  {mod.duration} · {mod.date}
                                </span>
                              </div>
                              <p className="mt-1 text-xs text-[#5E3846] leading-relaxed">
                                {mod.objective}
                              </p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Part B: Cronograma Horizontal por Anos (Website) + PDF Vertical */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="flex items-start gap-2.5">
              <CalendarRange className="w-5 h-5 text-[#C23564] mt-1 shrink-0" />
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[#2B121B]">
                  Cronograma por Anos (2007 – 2026)
                </h3>
                <p className="text-sm text-[#5E3846]">
                  Evolução cronológica da formação académica, contínua e percurso profissional
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filtrar cronograma"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#F8D8E3]/85 border border-[#EABAC9] rounded-xl"
              >
                {TIMELINE_TABS.map((tab) => {
                  const active = timelineFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTimelineFilter(tab.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C23564] ${
                        active
                          ? 'bg-[#C23564] text-white'
                          : 'text-[#5E3846] hover:text-[#2B121B] hover:bg-white/75'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleDownloadTimeline}
                disabled={downloadingTimeline}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/95 hover:bg-[#F8D8E3] disabled:opacity-65 border border-[#EABAC9] text-xs font-medium text-[#2B121B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C23564]"
              >
                {downloadingTimeline ? (
                  <Loader2 className="w-3.5 h-3.5 text-[#C23564] animate-spin" />
                ) : (
                  <Download className="w-3.5 h-3.5 text-[#C23564]" />
                )}
                <span>
                  {downloadingTimeline ? 'A gerar...' : 'Descarregar Cronograma Vertical (PDF)'}
                </span>
              </button>
            </div>
          </div>

          <HorizontalTimeline items={filteredTimeline} />
        </div>
      </div>
    </section>
  );
};
