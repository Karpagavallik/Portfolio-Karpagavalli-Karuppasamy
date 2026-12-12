import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { STORY_TIMELINE } from '../data/portfolioData';

export default function AboutTimelineSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = STORY_TIMELINE[activeIndex];

  return (
    <section
      id="about"
      aria-label="About Me Interactive Story"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me // Interactive Narrative"
          title="The Trajectory Behind the Models"
          subtitle="Every dataset tells a story—and so does the engineer interpreting it. Navigate the chapters that shaped my transition from Computer Science Engineering to MSc Data Science."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive Vertical Timeline Rail */}
          <div className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-5 w-[2px] bg-gradient-to-b from-[#9B5CFF]/50 via-[#42E8FF]/40 to-[#FF77C8]/40"
            />

            <div className="space-y-4">
              {STORY_TIMELINE.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className={`group relative flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
                      isActive
                        ? 'glass-panel border-[#42E8FF]/45 shadow-[0_12px_40px_rgba(66,232,255,0.12)]'
                        : 'border-white/5 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]'
                    }`}
                  >
                    {/* Node dot */}
                    <span
                      className="relative z-10 mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 group-hover:scale-110"
                      style={{
                        borderColor: isActive ? item.accent : 'rgba(255,255,255,0.2)',
                        backgroundColor: isActive ? `${item.accent}25` : '#080910',
                        boxShadow: isActive ? `0 0 18px ${item.accent}88` : 'none',
                      }}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: isActive ? item.accent : '#64748b' }}
                      />
                    </span>

                    <div className="min-w-0 flex-1">
                      <p
                        className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase"
                        style={{ color: item.accent }}
                      >
                        {item.phase}
                      </p>
                      <h3 className="mt-1 font-display text-base font-bold text-white sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-400">{item.subtitle}</p>
                    </div>

                    <ArrowRight
                      className={`mt-2 h-4 w-4 shrink-0 transition-transform duration-300 ${
                        isActive
                          ? 'translate-x-0 text-[#42E8FF]'
                          : '-translate-x-1 text-slate-600 group-hover:translate-x-0 group-hover:text-slate-300'
                      }`}
                    />
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Interactive Story Stage */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 18, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.985 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="glass-panel glass-panel-glow relative overflow-hidden rounded-3xl p-7 sm:p-10"
              >
                {/* Ambient glow blob */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl"
                  style={{ background: `${activeItem.accent}22` }}
                />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-widest uppercase"
                      style={{
                        borderColor: `${activeItem.accent}55`,
                        backgroundColor: `${activeItem.accent}15`,
                        color: activeItem.accent,
                      }}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      {activeItem.phase}
                    </span>

                    <span className="font-mono text-xs text-slate-500">
                      CHAPTER 0{activeIndex + 1} / 0{STORY_TIMELINE.length}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">
                    {activeItem.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs tracking-wider text-slate-400">
                    {activeItem.subtitle}
                  </p>

                  <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
                    {activeItem.summary}
                  </p>

                  <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
                    <p className="font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase">
                      Key Signal Anchors
                    </p>
                    {activeItem.highlights.map((point) => (
                      <div key={point} className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: activeItem.accent }}
                        />
                        <span className="text-sm text-slate-200">{point}</span>
                      </div>
                    ))}
                  </div>

                  {/* Step switcher footer */}
                  <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) =>
                          prev === 0 ? STORY_TIMELINE.length - 1 : prev - 1
                        )
                      }
                      className="font-mono text-xs text-slate-400 transition hover:text-white"
                    >
                      ← PREVIOUS CHAPTER
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) => (prev + 1) % STORY_TIMELINE.length)
                      }
                      className="font-mono text-xs text-[#42E8FF] transition hover:text-white"
                    >
                      NEXT CHAPTER →
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
