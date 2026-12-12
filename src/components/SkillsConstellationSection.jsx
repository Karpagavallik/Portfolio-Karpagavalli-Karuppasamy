import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { SKILLS } from '../data/portfolioData';

const CATEGORIES = ['All', 'Data & Code', 'Analytics', 'Tools & Platforms', 'Web', 'Design & Comms'];

// Orbital coordinates in normalized SVG 0..100 space
const CONSTELLATION_NODES = [
  { x: 50, y: 48 }, // Python (center hub)
  { x: 25, y: 30 }, // R Programming
  { x: 75, y: 28 }, // Data Analysis
  { x: 22, y: 66 }, // Polynomial Regression
  { x: 50, y: 18 }, // Jupyter Notebook
  { x: 78, y: 68 }, // HTML
  { x: 88, y: 46 }, // CSS
  { x: 14, y: 48 }, // Microsoft Excel
  { x: 36, y: 80 }, // Microsoft Word
  { x: 64, y: 80 }, // Canva
];

const EDGES = [
  [0, 1],
  [0, 2],
  [0, 4],
  [1, 3],
  [1, 4],
  [2, 3],
  [2, 7],
  [0, 5],
  [5, 6],
  [7, 8],
  [8, 9],
  [2, 9],
];

export default function SkillsConstellationSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(SKILLS[0]);

  const matchingIndices = useMemo(() => {
    const set = new Set();
    SKILLS.forEach((skill, idx) => {
      if (activeCategory === 'All' || skill.category === activeCategory) {
        set.add(idx);
      }
    });
    return set;
  }, [activeCategory]);

  const activeSkillIdx = SKILLS.findIndex((s) => s.name === selectedSkill.name);

  return (
    <section
      id="skills"
      aria-label="Technical Skills Ecosystem"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="04"
          eyebrow="Technical Ecosystem"
          title="Interactive Skill Constellation"
          subtitle="A connected toolkit spanning statistical programming, regression modelling, reproducible notebooks, web foundations, and analytical communication."
        />

        {/* Category filter pills */}
        <div className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs transition ${
                activeCategory === cat
                  ? 'border-[#42E8FF]/60 bg-[#42E8FF]/15 text-white shadow-[0_0_20px_rgba(66,232,255,0.2)]'
                  : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Interactive Constellation Canvas */}
          <div className="glass-panel glass-panel-glow relative overflow-hidden rounded-3xl p-4 sm:p-6 lg:col-span-7">
            <div className="relative aspect-[16/11] min-h-[340px] w-full">
              {/* SVG connection lines */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <defs>
                  <linearGradient id="constellationEdge" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9B5CFF" stopOpacity="0.6" />
                    <stop offset="50%" stopColor="#42E8FF" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#FF77C8" stopOpacity="0.6" />
                  </linearGradient>
                </defs>
                {/* Orbital guide circles */}
                <circle
                  cx="50"
                  cy="50"
                  r="26"
                  fill="none"
                  stroke="rgba(255,255,255,0.05)"
                  strokeDasharray="1.5 1.5"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="rgba(155,92,255,0.08)"
                />

                {EDGES.map(([a, b]) => {
                  const nodeA = CONSTELLATION_NODES[a];
                  const nodeB = CONSTELLATION_NODES[b];
                  const highlighted = a === activeSkillIdx || b === activeSkillIdx;
                  const visible = matchingIndices.has(a) && matchingIndices.has(b);

                  return (
                    <line
                      key={`${a}-${b}`}
                      x1={nodeA.x}
                      y1={nodeA.y}
                      x2={nodeB.x}
                      y2={nodeB.y}
                      stroke={highlighted ? '#42E8FF' : 'url(#constellationEdge)'}
                      strokeWidth={highlighted ? 0.55 : 0.25}
                      strokeOpacity={!visible ? 0.08 : highlighted ? 0.9 : 0.35}
                    />
                  );
                })}
              </svg>

              {/* Interactive Skill Nodes */}
              {SKILLS.map((skill, idx) => {
                const pos = CONSTELLATION_NODES[idx];
                const isSelected = selectedSkill.name === skill.name;
                const isMatched = matchingIndices.has(idx);

                return (
                  <motion.button
                    key={skill.name}
                    type="button"
                    onClick={() => setSelectedSkill(skill)}
                    onMouseEnter={() => setSelectedSkill(skill)}
                    animate={{
                      scale: isSelected ? 1.12 : isMatched ? 1 : 0.88,
                      opacity: isMatched ? 1 : 0.28,
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    style={{
                      left: `${pos.x}%`,
                      top: `${pos.y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                  >
                    <div
                      className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 backdrop-blur-md transition-all ${
                        isSelected
                          ? 'bg-[#0D1020]/95 text-white shadow-[0_0_24px_rgba(66,232,255,0.35)]'
                          : 'bg-[#080910]/85 text-slate-300 hover:text-white'
                      }`}
                      style={{
                        borderColor: isSelected ? skill.accent : 'rgba(255,255,255,0.14)',
                      }}
                    >
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{
                          backgroundColor: skill.accent,
                          boxShadow: isSelected ? `0 0 10px ${skill.accent}` : 'none',
                        }}
                      />
                      <span className="whitespace-nowrap font-mono text-[10px] font-medium sm:text-xs">
                        {skill.name}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Right Skill Inspector & Complete List */}
          <div className="space-y-5 lg:col-span-5">
            <motion.div
              key={selectedSkill.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="glass-panel rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold tracking-widest uppercase"
                  style={{
                    borderColor: `${selectedSkill.accent}55`,
                    backgroundColor: `${selectedSkill.accent}18`,
                    color: selectedSkill.accent,
                  }}
                >
                  <Sparkles className="h-3 w-3" />
                  {selectedSkill.category}
                </span>
                <Cpu className="h-4 w-4 text-slate-500" />
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                {selectedSkill.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {selectedSkill.role}
              </p>
            </motion.div>

            {/* Accessible tactile grid of all 10 verified skills */}
            <div className="glass-panel rounded-3xl p-5">
              <p className="mb-3 font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase">
                Verified Technology Stack ({SKILLS.length})
              </p>
              <div className="flex flex-wrap gap-2">
                {SKILLS.map((skill) => {
                  const isCurrent = selectedSkill.name === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => setSelectedSkill(skill)}
                      className={`rounded-xl border px-3 py-1.5 font-mono text-xs transition ${
                        isCurrent
                          ? 'border-[#42E8FF]/60 bg-[#42E8FF]/15 text-white'
                          : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
                      }`}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
