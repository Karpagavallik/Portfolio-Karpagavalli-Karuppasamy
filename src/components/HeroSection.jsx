import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Compass, GraduationCap, Cpu } from 'lucide-react';
import HeroParticleField from './HeroParticleField';
import MagneticButton from './MagneticButton';
import { PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  const scrollToUniverse = () => {
    const el = document.getElementById('projects') || document.getElementById('about');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#080910] pt-28 pb-20"
    >
      {/* Background aurora + telemetry grid + 3D data particle network */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-telemetry-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_72%_40%,rgba(155,92,255,0.22),transparent_65%),radial-gradient(ellipse_55%_45%_at_18%_75%,rgba(66,232,255,0.14),transparent_60%),radial-gradient(ellipse_40%_35%_at_80%_80%,rgba(255,119,200,0.12),transparent_60%)]"
      />

      <HeroParticleField />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Editorial Identity */}
          <div className="min-w-0 lg:col-span-7">
            {/* Concept Tag */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#42E8FF]/30 bg-[#0D101E]/80 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#42E8FF] shadow-[0_0_10px_#42E8FF]" />
              <span className="font-mono text-[11px] tracking-[0.24em] text-[#42E8FF] uppercase">
                {PROFILE.concept}
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(1.65rem,3.2vw,2.65rem)] leading-[1.1] font-extrabold tracking-tight text-white"
            >
              I&apos;M{' '}
              <span className="text-gradient-identity block">
                KARPAGAVALLI
              </span>
              <span className="text-gradient-identity block">
                KARUPPASAMY.
              </span>
            </motion.h1>

            {/* Supporting Headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="mt-5 font-display text-xl font-semibold tracking-tight text-slate-200 sm:text-2xl md:text-[26px] md:leading-snug"
            >
              {PROFILE.supportingHeadline}
            </motion.p>

            {/* Credentials Strip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <div className="glass-panel flex items-center gap-2.5 rounded-2xl px-4 py-2.5">
                <GraduationCap className="h-4 w-4 shrink-0 text-[#42E8FF]" />
                <span className="text-xs font-medium text-slate-100 sm:text-sm">
                  {PROFILE.currentDegree}
                </span>
              </div>
              <div className="glass-panel flex items-center gap-2.5 rounded-2xl px-4 py-2.5">
                <Cpu className="h-4 w-4 shrink-0 text-[#9B5CFF]" />
                <span className="text-xs font-medium text-slate-200 sm:text-sm">
                  {PROFILE.priorDegree}
                </span>
              </div>
            </motion.div>

            {/* Short Professional Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.5 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
            >
              {PROFILE.intro}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.58 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                as="button"
                type="button"
                onClick={scrollToUniverse}
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#9B5CFF] via-[#7A6BFF] to-[#42E8FF] px-7 py-3.5 text-sm font-semibold text-[#080910] shadow-[0_0_35px_rgba(155,92,255,0.45)] transition hover:shadow-[0_0_45px_rgba(66,232,255,0.55)]"
              >
                <Compass className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                <span>Explore My Universe</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href={PROFILE.resumePath}
                download="Karpagavalli_K_Resume.pdf"
                className="glass-panel-glow inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#42E8FF]/60 hover:bg-white/[0.08]"
              >
                <Download className="h-4 w-4 text-[#FF77C8]" />
                <span>Download Resume</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Orbital Identity Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:col-span-5"
          >
            {/* Outer orbital telemetry rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 rounded-full border border-[#9B5CFF]/25"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-10 rounded-full border border-dashed border-[#42E8FF]/20"
            />

            {/* Glassmorphic Holographic Portrait Card */}
            <div className="glass-panel glass-panel-glow relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#161A2E]/85 via-[#0E1120]/85 to-[#080910]/95 px-4 pt-6 pb-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(circle_at_50%_20%,rgba(66,232,255,0.22),transparent_70%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080910] via-[#080910]/60 to-transparent"
              />

              <img
                src={PROFILE.portraitPath}
                alt="Portrait of Karpagavalli K, MSc Data Science Student"
                className="relative z-10 mx-auto h-[350px] w-auto object-contain object-bottom drop-shadow-[0_12px_30px_rgba(155,92,255,0.28)] sm:h-[395px]"
              />

              {/* Subtle floating identity HUD */}
              <div className="absolute right-3.5 bottom-3.5 left-3.5 z-20 flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#080910]/90 px-3.5 py-2.5 backdrop-blur-md">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[#42E8FF] uppercase">
                    DIGITAL IDENTITY
                  </p>
                  <p className="font-display text-xs leading-snug font-bold text-white sm:text-[13px]">
                    Karpagavalli Karuppasamy
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-[#FF77C8]/40 bg-[#FF77C8]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#FF77C8]">
                  SURREY · UK
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Telemetry Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.75 }}
          className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[11px] tracking-[0.2em] text-slate-400"
        >
          <div className="flex flex-wrap items-center gap-5">
            <span>LOC // UNIVERSITY OF SURREY, UK</span>
            <span className="hidden text-slate-600 sm:inline">|</span>
            <span>DISCIPLINE // MACHINE LEARNING &amp; PREDICTIVE ANALYTICS</span>
          </div>
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-[#42E8FF] transition hover:text-white"
          >
            <span>SCROLL TO DECODE</span>
            <span className="inline-block h-1.5 w-1.5 animate-ping rounded-full bg-[#42E8FF]" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
