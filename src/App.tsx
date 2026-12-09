import { MotionConfig } from 'motion/react';
import { MagneticDotCanvas } from './components/MagneticDotCanvas';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationSection } from './components/EducationSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FCECF1] text-[#2B121B] flex flex-col">
        <MagneticDotCanvas />

        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#C23564] focus:text-white focus:rounded-lg focus:text-sm focus:font-medium"
        >
          Saltar para o conteúdo principal
        </a>

        <Header />

        <main id="conteudo-principal" className="relative z-10 flex-1">
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection />
        </main>

        <ContactSection />
      </div>
    </MotionConfig>
  );
}
