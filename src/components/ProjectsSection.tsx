import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, FolderOpen } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/cvData';

const ProjectCard: React.FC<{ project: ProjectItem; index: number }> = ({ project, index }) => {
  const [imgError, setImgError] = useState(false);
  const imageSrc = project.image?.trim();
  const linkHref = project.link?.trim();

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.06, 0.25),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group bg-white/94 backdrop-blur-[2px] border border-[#EABAC9] hover:border-[#C23564] rounded-2xl overflow-hidden transition-colors duration-200 flex flex-col justify-between"
    >
      {imageSrc && !imgError && (
        <div className="aspect-[16/9] w-full overflow-hidden bg-[#F8D8E3] border-b border-[#EABAC9]">
          <img
            src={imageSrc}
            alt={project.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      )}

      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
            {project.role?.trim() && (
              <span className="font-medium text-[#C23564]">{project.role}</span>
            )}
            {project.period?.trim() && (
              <span className="font-[family-name:var(--font-mono)] text-[#8A5668] tabular-nums">
                {project.period}
              </span>
            )}
          </div>

          <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#2B121B] leading-snug group-hover:text-[#C23564] transition-colors duration-150">
            {project.title}
          </h3>

          {project.summary?.trim() && (
            <p className="mt-3 text-sm text-[#5E3846] leading-relaxed">{project.summary}</p>
          )}
        </div>

        {linkHref && (
          <div className="mt-5 pt-4 border-t border-[#EABAC9]/75">
            <a
              href={linkHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C23564] hover:text-[#9E254D] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#C23564]"
            >
              <span>Ver projeto</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    </motion.article>
  );
};

export const ProjectsSection: React.FC = () => {
  if (PROJECTS.length === 0) {
    return null;
  }

  return (
    <section id="projetos" className="py-16 sm:py-24 border-t border-[#EABAC9]/70">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wider text-[#C23564] mb-3">
            05. Projetos
          </p>
          <div className="flex items-center gap-2.5">
            <FolderOpen className="w-5 h-5 text-[#C23564] shrink-0" />
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-semibold text-[#2B121B]">
              Projetos e Iniciativas
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id || project.title} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
