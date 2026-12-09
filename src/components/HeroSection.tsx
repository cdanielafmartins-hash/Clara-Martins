import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Download, Loader2, User } from 'lucide-react';
import { KEY_HIGHLIGHTS, PROFILE } from '../data/cvData';
import { BotanicalBranchLeft, BotanicalSprigRight } from './BotanicalAccent';
import { generateAndDownloadCvPdf } from '../utils/pdfUtils';

export const HeroSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const [downloadingCv, setDownloadingCv] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const handleDownloadCv = async () => {
    setPdfError(null);
    setDownloadingCv(true);
    try {
      await generateAndDownloadCvPdf();
    } catch {
      setPdfError('Não foi possível gerar o PDF do CV. Tenta novamente.');
    } finally {
      setDownloadingCv(false);
    }
  };

  return (
    <section id="topo" className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-20">
      {/* Subtle botanical background accents */}
      <BotanicalBranchLeft className="hidden lg:block absolute -left-8 top-12 w-40 h-56 text-[#D95C86]/35 pointer-events-none" />
      <BotanicalSprigRight className="hidden lg:block absolute -right-4 bottom-32 w-36 h-48 text-[#D95C86]/30 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative">
        {/* Split Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center py-2 lg:py-6"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-[#9E254D] mb-5">
              <span>{PROFILE.role}</span>
              <span aria-hidden="true" className="text-[#D95C86]">
                ·
              </span>
              <span className="text-[#5E3846]">{PROFILE.location}</span>
            </div>

            <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.75rem,5vw,4.5rem)] font-semibold leading-[1.03] tracking-tight text-[#2B121B]">
              {(() => {
                const words = PROFILE.fullName.trim().split(/\s+/).filter(Boolean);
                if (words.length <= 1) return PROFILE.fullName;
                const splitIndex = Math.ceil(words.length / 2);
                const firstLine = words.slice(0, splitIndex).join(' ');
                const secondLine = words.slice(splitIndex).join(' ');
                return (
                  <>
                    {firstLine}{' '}
                    <span className="block italic font-medium text-[#C23564]">{secondLine}</span>
                  </>
                );
              })()}
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#5E3846] max-w-xl">
              {PROFILE.summary}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#experiencia"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#C23564] hover:bg-[#9E254D] text-white text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23564]"
              >
                <span>Explorar Percurso</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleDownloadCv}
                disabled={downloadingCv}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white/92 hover:bg-[#F8D8E3] disabled:opacity-65 text-[#2B121B] border border-[#EABAC9] text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23564]"
              >
                {downloadingCv ? (
                  <Loader2 className="w-4 h-4 text-[#C23564] animate-spin" />
                ) : (
                  <Download className="w-4 h-4 text-[#C23564]" />
                )}
                <span>{downloadingCv ? 'A gerar CV...' : 'Descarregar CV (PDF)'}</span>
              </button>
            </div>

            {pdfError && (
              <p role="alert" className="mt-3 text-xs font-medium text-[#9E254D]">
                {pdfError}
              </p>
            )}
          </motion.div>

          {/* Right Column: Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full min-h-[380px] sm:min-h-[440px] lg:min-h-[490px] rounded-2xl bg-[#2B121B] overflow-hidden border border-[#EABAC9] shadow-[0_24px_60px_-24px_rgba(43,18,27,0.3)]">
              {/* Subtle inner editorial hairline frame */}
              <div
                aria-hidden="true"
                className="absolute inset-3 rounded-xl border border-[#F09BB7]/30 pointer-events-none z-10"
              />

              {PROFILE.photoUrl?.trim() && !imgError ? (
                <img
                  src={PROFILE.photoUrl}
                  alt={`Retrato profissional de ${PROFILE.fullName}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-8 text-center bg-gradient-to-br from-[#3A2129] to-[#2B121B] text-[#F8D8E3]">
                  <User className="w-12 h-12 text-[#F09BB7]" />
                  <p className="font-[family-name:var(--font-display)] text-2xl font-medium">
                    {PROFILE.fullName}
                  </p>
                  <p className="text-sm text-[#F09BB7]">{PROFILE.role}</p>
                </div>
              )}

              {/* Bottom caption scrim */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2B121B]/92 via-[#2B121B]/50 to-transparent px-6 pt-16 pb-5 z-10">
                <p className="font-[family-name:var(--font-display)] text-xl font-medium text-white">
                  {PROFILE.role}
                </p>
                <p className="text-xs text-[#F2D5DF] mt-0.5">{PROFILE.location}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Highlights Strip below Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-14 bg-white/92 backdrop-blur-[2px] border border-[#EABAC9] rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#EABAC9]"
        >
          {KEY_HIGHLIGHTS.map((item) => (
            <div key={item.value} className="p-6 flex flex-col justify-between gap-2">
              <span className="font-[family-name:var(--font-display)] text-2xl sm:text-[1.75rem] font-semibold text-[#C23564] leading-tight">
                {item.value}
              </span>
              <p className="text-sm text-[#5E3846] leading-snug">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
