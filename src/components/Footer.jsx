import React from 'react';
import { ArrowUp, Download, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#06070D] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-base font-bold text-white">
            {PROFILE.name}
          </p>
          <p className="mt-1 font-mono text-[11px] tracking-wider text-slate-400">
            MSc Data Science — University of Surrey, UK · B.E. CSE
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Karpagavalli"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-[#42E8FF]/60 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-[#9B5CFF]/60 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.resumePath}
            download="Karpagavalli_K_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-[#FF77C8]/60 hover:text-white"
          >
            <Download className="h-3.5 w-3.5 text-[#FF77C8]" />
            <span>RESUME</span>
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-[#42E8FF]/60 hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
