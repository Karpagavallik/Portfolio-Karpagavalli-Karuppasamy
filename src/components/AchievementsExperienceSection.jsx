import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, FileText, Globe, Briefcase, Wrench, Building2 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { ACHIEVEMENTS_EXPERIENCE } from '../data/portfolioData';

const FILTERS = ['All', 'Recognition & Conferences', 'Internships & Industry'];

function getIcon(item) {
  if (item.id === 'velammal-prize') return Trophy;
  if (item.id === 'sairam-paper') return FileText;
  if (item.id === 'sethu-conference') return Globe;
  if (item.id === 'fullstack-workshop') return Wrench;
  if (item.id === 'vinsup-visit') return Building2;
  return Briefcase;
}

export default function AchievementsExperienceSection() {
  const [filter, setFilter] = useState('All');

  const items = ACHIEVEMENTS_EXPERIENCE.filter((item) => {
    if (filter === 'All') return true;
    if (filter === 'Recognition & Conferences') {
      return item.type === 'Recognition' || item.type === 'Conference & Paper';
    }
    return (
      item.type === 'Internship' ||
      item.type === 'Workshop' ||
      item.type === 'Industry Exposure'
    );
  });

  return (
    <section
      id="experience"
      aria-label="Achievements and Experience"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="05"
          eyebrow="Milestones & Field Exposure"
          title="Achievements & Experience"
          subtitle="Academic recognition, conference participation, technical workshops, and hands-on industry internships across cloud computing, IoT, and web development."
        />

        {/* Filter bar */}
        <div className="mb-10 flex flex-wrap gap-2">
          {FILTERS.map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => setFilter(label)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs transition ${
                filter === label
                  ? 'border-[#9B5CFF]/70 bg-[#9B5CFF]/20 text-white shadow-[0_0_24px_rgba(155,92,255,0.25)]'
                  : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Interactive Signal Bento Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => {
            const Icon = getIcon(item);
            const isPrize = item.id === 'velammal-prize';

            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`glass-panel glass-panel-glow group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-1.5 ${
                  isPrize ? 'sm:col-span-2' : ''
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 h-36 w-36 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-90"
                  style={{ backgroundColor: `${item.accent}22` }}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-widest uppercase"
                      style={{
                        borderColor: `${item.accent}55`,
                        backgroundColor: `${item.accent}18`,
                        color: item.accent,
                      }}
                    >
                      {item.type}
                    </span>

                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]"
                      style={{ color: item.accent }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-xs text-slate-400">
                    {item.organization}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {item.detail}
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex items-center gap-2 border-t border-white/10 pt-3 font-mono text-[10px] tracking-widest text-slate-500 uppercase">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: item.accent }}
                  />
                  <span>VERIFIED RECORD</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
