import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Check, Copy, Download, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/cvData';
import { BotanicalSprigRight } from './BotanicalAccent';
import { generateAndDownloadCvPdf, generateAndDownloadTimelinePdf } from '../utils/pdfUtils';

export const ContactSection: React.FC = () => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [downloadingCv, setDownloadingCv] = useState(false);
  const [downloadingTimeline, setDownloadingTimeline] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Fallback silencioso caso a API de clipboard não esteja disponível
    }
  };

  const handleDownloadCv = async () => {
    setDownloadError(null);
    setDownloadingCv(true);
    try {
      await generateAndDownloadCvPdf();
    } catch {
      setDownloadError('Não foi possível gerar o ficheiro PDF do CV.');
    } finally {
      setDownloadingCv(false);
    }
  };

  const handleDownloadTimeline = async () => {
    setDownloadError(null);
    setDownloadingTimeline(true);
    try {
      await generateAndDownloadTimelinePdf();
    } catch {
      setDownloadError('Não foi possível gerar o PDF do Cronograma Vertical.');
    } finally {
      setDownloadingTimeline(false);
    }
  };

  return (
    <footer
      id="contactos"
      className="relative z-10 pt-16 sm:pt-24 pb-12 border-t border-[#EABAC9]/70"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-2xl bg-[#2E131E] text-[#FCECF1] p-7 sm:p-12 border border-[#592B3D]"
        >
          <BotanicalSprigRight className="hidden md:block absolute right-4 bottom-0 w-44 h-56 text-[#F09BB7]/18 pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Callout */}
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-wider text-[#F09BB7] mb-3">
                {PROJECTS.length > 0 ? '06. Contactos' : '05. Contactos'}
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-semibold text-white leading-tight tracking-wide">
                {PROFILE.fullName}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#E6CED6] leading-relaxed tracking-[0.01em] max-w-lg">
                {PROFILE.role} · {PROFILE.location}
              </p>
              <p className="mt-2 text-sm text-[#CCAAB6] leading-relaxed max-w-lg">
                Disponibilidade: {PROFILE.availability.join(' · ')}
              </p>

              {/* Document Downloads */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleDownloadCv}
                  disabled={downloadingCv}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#C23564] hover:bg-[#D94677] disabled:opacity-65 text-white text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F09BB7]"
                >
                  {downloadingCv ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                  <span>{downloadingCv ? 'A gerar CV...' : 'Descarregar CV (PDF)'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadTimeline}
                  disabled={downloadingTimeline}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#3F1B29] hover:bg-[#522436] disabled:opacity-65 border border-[#543742] text-[#FCECF1] text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F09BB7]"
                >
                  {downloadingTimeline ? (
                    <Loader2 className="w-4 h-4 text-[#F09BB7] animate-spin" />
                  ) : (
                    <Download className="w-4 h-4 text-[#F09BB7]" />
                  )}
                  <span>
                    {downloadingTimeline ? 'A gerar...' : 'Cronograma Vertical (PDF)'}
                  </span>
                </button>
              </div>

              {downloadError && (
                <p role="alert" className="mt-3 text-xs font-medium text-[#F09BB7]">
                  {downloadError}
                </p>
              )}
            </div>

            {/* Right Direct Contact Details */}
            <div className="lg:col-span-6 space-y-4">
              {/* Phone Row */}
              <div className="rounded-xl bg-[#3A1826] border border-[#492F39] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#4D2234] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#F09BB7]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#CCAAB6]">Telemóvel</p>
                    <a
                      href={PROFILE.phoneHref}
                      className="font-[family-name:var(--font-mono)] text-base font-medium text-white hover:text-[#F09BB7] transition-colors tabular-nums"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#592B3D] hover:bg-[#4F323D] text-xs font-medium text-[#F8D8E3] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F09BB7]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#F09BB7]" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#F09BB7]" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              {/* Email Row */}
              <div className="rounded-xl bg-[#3A1826] border border-[#492F39] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#4D2234] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#F09BB7]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#CCAAB6]">Email</p>
                    <a
                      href={PROFILE.emailHref}
                      className="text-sm sm:text-base font-medium text-white hover:text-[#F09BB7] transition-colors break-all"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#592B3D] hover:bg-[#4F323D] text-xs font-medium text-[#F8D8E3] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F09BB7]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#F09BB7]" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#F09BB7]" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              {/* Location & Availability Row */}
              <div className="rounded-xl bg-[#3A1826] border border-[#492F39] p-4 sm:p-5 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#4D2234] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#F09BB7]" />
                </div>
                <div>
                  <p className="text-xs text-[#CCAAB6]">Morada e Mobilidade</p>
                  <p className="text-sm sm:text-base font-medium text-white mt-0.5">
                    {PROFILE.location}
                    {PROFILE.drivingLicense?.trim() ? ` · ${PROFILE.drivingLicense}` : ''}
                  </p>
                  {PROFILE.availability.length > 0 && (
                    <p className="text-xs text-[#E6CED6] mt-1">
                      {PROFILE.availability.join(' · ')}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Minimalist Footer Bar */}
        <div className="mt-10 pt-6 border-t border-[#EABAC9] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5E3846]">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName} · Portefólio Profissional
          </p>

          <a
            href="#topo"
            className="inline-flex items-center gap-1.5 font-medium text-[#2E131E] hover:text-[#C23564] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#C23564]"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
