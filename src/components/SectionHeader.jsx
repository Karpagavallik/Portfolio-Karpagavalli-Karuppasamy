import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeader({ index, eyebrow, title, subtitle, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-14 flex max-w-3xl flex-col ${alignment}`}
    >
      <div className="mb-3 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md">
        <span className="font-mono text-[11px] font-semibold text-[#42E8FF]">
          {index}
        </span>
        <span className="h-3 w-[1px] bg-white/15" />
        <span className="font-mono text-[11px] tracking-[0.22em] text-slate-300 uppercase">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
