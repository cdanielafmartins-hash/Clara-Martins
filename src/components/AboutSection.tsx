import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Car, Clock, MapPin } from 'lucide-react';
import { PROFILE } from '../data/cvData';

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre-mim" className="py-16 sm:py-24 border-t border-[#EABAC9]/70">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* Left Narrative — strictly from CV */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wider text-[#C23564] mb-3">
              01. Sobre mim
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-semibold text-[#2B121B] leading-tight">
              {PROFILE.fullName}
            </h2>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#5E3846]">
              {PROFILE.summary}
            </p>

            <div className="mt-8 pt-6 border-t border-[#EABAC9]">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#2B121B] mb-3">
                Formação Complementar em Saúde
              </h3>
              <ul className="space-y-1.5 text-sm text-[#5E3846]">
                {PROFILE.complementaryHealth.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="w-2 h-[1.5px] bg-[#C23564] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Personal Details & Availability Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#F8D8E3]/85 backdrop-blur-[2px] border border-[#EABAC9] rounded-2xl p-6 sm:p-8">
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[#2B121B]">
                Contacto e Disponibilidade
              </h3>

              <dl className="mt-6 divide-y divide-[#EABAC9]">
                <div className="py-3.5 first:pt-0 flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#C23564] mt-1 shrink-0" />
                  <div>
                    <dt className="text-xs font-medium text-[#8A5668]">Morada</dt>
                    <dd className="text-sm font-medium text-[#2B121B] mt-0.5">{PROFILE.location}</dd>
                  </div>
                </div>

                <div className="py-3.5 flex items-start gap-3.5">
                  <Calendar className="w-4 h-4 text-[#C23564] mt-1 shrink-0" />
                  <div>
                    <dt className="text-xs font-medium text-[#8A5668]">Data de nascimento</dt>
                    <dd className="text-sm font-medium text-[#2B121B] mt-0.5 tabular-nums">
                      {PROFILE.birthDate}
                    </dd>
                  </div>
                </div>

                <div className="py-3.5 flex items-start gap-3.5">
                  <Car className="w-4 h-4 text-[#C23564] mt-1 shrink-0" />
                  <div>
                    <dt className="text-xs font-medium text-[#8A5668]">Carta de condução</dt>
                    <dd className="text-sm font-medium text-[#2B121B] mt-0.5">
                      {PROFILE.drivingLicense}
                    </dd>
                  </div>
                </div>

                <div className="pt-3.5 flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#C23564] mt-1 shrink-0" />
                  <div>
                    <dt className="text-xs font-medium text-[#8A5668]">Disponibilidade</dt>
                    <dd className="mt-1.5 space-y-1 text-sm text-[#2B121B]">
                      {PROFILE.availability.map((slot) => (
                        <p key={slot} className="leading-snug">
                          {slot}
                        </p>
                      ))}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
