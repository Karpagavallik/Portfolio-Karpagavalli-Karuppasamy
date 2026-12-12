import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Futuristic telemetry loading screen that introduces "BEYOND THE DATA" on first visit.
 */
export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(100);
      setDismissed(true);
      onComplete?.();
      return undefined;
    }

    let frame = 0;
    const interval = setInterval(() => {
      frame += 1;
      setProgress((prev) => {
        const next = Math.min(100, prev + (frame < 12 ? 9 : 7));
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDismissed(true);
            onComplete?.();
          }, 220);
        }
        return next;
      });
    }, 55);

    return () => clearInterval(interval);
  }, [onComplete]);

  const handleSkip = () => {
    setProgress(100);
    setDismissed(true);
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          role="status"
          aria-label="Loading Karpagavalli K Portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9990] flex flex-col items-center justify-center bg-[#080910] px-6 text-white"
        >
          {/* Ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(155,92,255,0.22),transparent_55%),radial-gradient(circle_at_60%_55%,rgba(66,232,255,0.12),transparent_45%)]"
          />

          <div className="relative flex flex-col items-center">
            {/* Orbital emblem */}
            <div className="relative mb-8 flex h-24 w-24 items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-[#9B5CFF]/50 border-t-[#42E8FF]"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-3 rounded-full border border-dashed border-[#FF77C8]/50"
              />
              <div className="h-3.5 w-3.5 rounded-full bg-gradient-to-br from-[#42E8FF] to-[#9B5CFF] shadow-[0_0_24px_#42E8FF]" />
            </div>

            <p className="font-mono text-xs tracking-[0.36em] text-[#42E8FF] uppercase">
              BEYOND THE DATA
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              KARPAGAVALLI K
            </h2>
            <p className="mt-1 font-mono text-[11px] tracking-[0.2em] text-slate-400">
              INITIALIZING INTERACTIVE DIGITAL IDENTITY
            </p>

            {/* Progress bar */}
            <div className="mt-7 w-64 sm:w-72">
              <div className="mb-2 flex justify-between font-mono text-[11px] text-slate-400">
                <span>SIGNAL CALIBRATION</span>
                <span className="text-[#42E8FF]">{progress}%</span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#9B5CFF] via-[#42E8FF] to-[#FF77C8]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="mt-8 font-mono text-[11px] tracking-[0.2em] text-slate-500 transition hover:text-slate-200"
            >
              SKIP INTRO →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
