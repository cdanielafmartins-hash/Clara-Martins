import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/cvData';

const NAV_LINKS = [
  { href: '#sobre-mim', label: 'Sobre mim' },
  { href: '#experiencia', label: 'Experiência' },
  { href: '#formacao', label: 'Formação' },
  { href: '#competencias', label: 'Competências' },
  ...(PROJECTS.length > 0 ? [{ href: '#projetos', label: 'Projetos' }] : []),
  { href: '#contactos', label: 'Contactos' },
];

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FCECF1]/90 backdrop-blur-md border-b border-[#EABAC9]'
          : 'bg-[#FCECF1]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#topo"
          className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[#2B121B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C23564]"
        >
          {PROFILE.shortName}
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E3846]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#2B121B] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#C23564] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C23564]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contactos"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#C23564] hover:bg-[#9E254D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23564]"
          >
            Contactar
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#2B121B] hover:bg-[#F8D8E3] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#C23564]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#EABAC9] bg-[#FCECF1] px-5 py-4">
          <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center px-3 rounded-lg text-base font-medium text-[#2B121B] hover:bg-[#F8D8E3] transition-colors duration-150"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contactos"
              onClick={() => setMobileOpen(false)}
              className="mt-2 min-h-[44px] flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-medium text-white bg-[#C23564] hover:bg-[#9E254D] transition-colors duration-150"
            >
              Contactar
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
