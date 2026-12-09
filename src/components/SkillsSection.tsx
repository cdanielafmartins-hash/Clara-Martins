import React from 'react';
import { motion } from 'motion/react';
import { Check, FlaskConical, Layers } from 'lucide-react';
import {
  CERTIFIED_COMPETENCY_AREAS,
  PERSONAL_PROFILE,
  TECHNICAL_SKILLS,
} from '../data/cvData';

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="competencias"
      className="py-16 sm:py-24 bg-[#F8D8E3]/45 border-t border-[#EABAC9]/70"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wider text-[#C23564] mb-3">
            04. Competências
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-semibold text-[#2B121B]">
            Competências Técnicas, Certificadas e Perfil Pessoal
          </h2>
        </div>

        {/* Varied Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Technical Pharmacy Competencies (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-white/94 backdrop-blur-[2px] border border-[#EABAC9] rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <FlaskConical className="w-5 h-5 text-[#C23564]" />
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[#2B121B]">
                  Competências Técnicas
                </h3>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                {TECHNICAL_SKILLS.map((skill) => (
                  <li key={skill} className="flex items-start gap-3 text-sm text-[#2B121B]">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F8D8E3] text-[#C23564] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span className="leading-snug font-medium">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Certified Competencies from Passaporte Qualifica (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-[#FCECF1]/92 backdrop-blur-[2px] border border-[#EABAC9] rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-2.5 mb-6">
              <Layers className="w-5 h-5 text-[#C23564]" />
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[#2B121B]">
                Competências Certificadas (SNQ / OFP)
              </h3>
            </div>

            <div className="space-y-5 divide-y divide-[#EABAC9]">
              {CERTIFIED_COMPETENCY_AREAS.map((group) => (
                <div key={group.area} className="pt-4 first:pt-0">
                  <h4 className="text-xs font-semibold tracking-wide text-[#C23564]">
                    {group.area}
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#2B121B]">
                    {group.items.map((item) => (
                      <li key={item} className="leading-snug text-[#5E3846]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Personal Profile Traits Grid — strictly exact CV items */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 bg-white/94 backdrop-blur-[2px] border border-[#EABAC9] rounded-2xl p-6 sm:p-8"
        >
          <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[#2B121B] mb-6">
            Perfil Pessoal
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {PERSONAL_PROFILE.map((trait) => (
              <div
                key={trait}
                className="pt-3.5 border-t border-[#EABAC9] hover:border-[#C23564] transition-colors duration-200"
              >
                <span className="text-sm font-medium text-[#2B121B]">{trait}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
