import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Award } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { EDUCATION } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section
      id="education"
      aria-label="Academic Education Timeline"
      className="relative py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-72 -translate-y-1/2 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(155,92,255,0.11),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="02"
          eyebrow="Academic Foundation"
          title="Education Trajectory"
          subtitle="A deliberate academic progression from foundational computer science engineering in India to postgraduate data science research in the United Kingdom."
        />

        {/* Animated Orbital Timeline */}
        <div className="relative">
          {/* Desktop central energy beam */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
            className="absolute top-8 bottom-8 left-6 hidden w-[2px] bg-gradient-to-b from-[#42E8FF] via-[#9B5CFF] to-[#FF77C8] md:left-1/2 md:block md:-translate-x-1/2"
          />

          <div className="space-y-10 md:space-y-14">
            {EDUCATION.map((edu, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: index * 0.12 }}
                  className="relative grid items-center gap-6 md:grid-cols-2 md:gap-12"
                >
                  {/* Center timeline pulse node */}
                  <div
                    aria-hidden="true"
                    className="hidden md:absolute md:top-1/2 md:left-1/2 md:z-10 md:flex md:h-11 md:w-11 md:-translate-x-1/2 md:-translate-y-1/2 md:items-center md:justify-center md:rounded-full md:border md:bg-[#080910]"
                    style={{
                      borderColor: edu.accent,
                      boxShadow: `0 0 28px ${edu.accent}55`,
                    }}
                  >
                    <GraduationCap className="h-5 w-5" style={{ color: edu.accent }} />
                  </div>

                  {/* Card wrapper positioned on alternating sides on desktop */}
                  <div className={isLeft ? 'md:col-start-1' : 'md:col-start-2'}>
                    <div className="glass-panel glass-panel-glow group relative overflow-hidden rounded-3xl p-7 transition duration-300 hover:-translate-y-1 sm:p-8">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full blur-3xl transition-opacity duration-300 group-hover:opacity-90"
                        style={{ backgroundColor: `${edu.accent}1F` }}
                      />

                      <div className="relative z-10">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className="rounded-full border px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.22em]"
                            style={{
                              borderColor: `${edu.accent}55`,
                              backgroundColor: `${edu.accent}18`,
                              color: edu.accent,
                            }}
                          >
                            {edu.badge}
                          </span>

                          <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
                            <Award className="h-3.5 w-3.5 text-[#FF77C8]" />
                            <span className="font-mono text-xs text-slate-300">
                              {edu.metricLabel}:{' '}
                              <strong className="text-white">{edu.metricValue}</strong>
                            </span>
                          </div>
                        </div>

                        <h3 className="mt-5 font-display text-2xl font-bold text-white">
                          {edu.degree}
                        </h3>

                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-slate-300">
                          <span className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 shrink-0" style={{ color: edu.accent }} />
                            <span>{edu.institution}</span>
                          </span>
                          {edu.period && (
                            <span className="font-mono text-xs text-slate-400">
                              · {edu.period}
                            </span>
                          )}
                        </div>

                        <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                          {edu.focus.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2.5 text-sm text-slate-400"
                            >
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: edu.accent }}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
