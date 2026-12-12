import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';
import MagneticButton from './MagneticButton';

const NAV_LINKS = [
  { id: 'hero', label: 'Origin' },
  { id: 'about', label: 'Story' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[1000] focus:rounded-full focus:bg-[#42E8FF] focus:px-4 focus:py-2 focus:font-semibold focus:text-[#080910]"
      >
        Skip to main content
      </a>

      <header className="fixed top-0 right-0 left-0 z-50 px-4 pt-4 sm:px-6">
        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'glass-panel border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
              : 'border border-white/5 bg-[#080910]/45 backdrop-blur-md'
          }`}
        >
          {/* Identity monogram */}
          <button
            type="button"
            onClick={() => scrollTo('hero')}
            className="group flex items-center gap-2.5 text-left"
            aria-label="Karpagavalli K - Scroll to top"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#9B5CFF]/50 bg-[#9B5CFF]/15 font-display text-xs font-bold text-white transition group-hover:border-[#42E8FF]">
              KK
              <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#42E8FF] shadow-[0_0_8px_#42E8FF]" />
            </span>
            <span className="hidden font-mono text-[11px] tracking-[0.22em] text-slate-300 uppercase sm:inline">
              BEYOND THE DATA
            </span>
          </button>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition ${
                      isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 -z-10 rounded-full border border-[#42E8FF]/35 bg-gradient-to-r from-[#9B5CFF]/25 to-[#42E8FF]/20"
                      />
                    )}
                    {link.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-2">
            <MagneticButton
              as="button"
              type="button"
              onClick={() => scrollTo('contact')}
              className="hidden items-center gap-1.5 rounded-full border border-[#9B5CFF]/50 bg-[#9B5CFF]/15 px-4 py-1.5 font-mono text-[11px] font-medium tracking-wider text-white transition hover:border-[#42E8FF] hover:bg-[#42E8FF]/15 sm:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#42E8FF]" />
              CONNECT
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:border-[#42E8FF]/60 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Scroll progress bar */}
        <div className="mx-auto mt-1.5 max-w-5xl px-6">
          <motion.div
            style={{ scaleX, transformOrigin: '0% 50%' }}
            className="h-[2px] rounded-full bg-gradient-to-r from-[#9B5CFF] via-[#42E8FF] to-[#FF77C8] opacity-75"
          />
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-50 rounded-3xl border border-white/10 bg-[#0B0D18]/95 p-5 backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link, idx) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
                      activeId === link.id
                        ? 'bg-gradient-to-r from-[#9B5CFF]/25 to-[#42E8FF]/15 text-white'
                        : 'text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-[11px] text-slate-500">
                      0{idx + 1}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
