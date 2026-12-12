import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Linkedin,
  Send,
  Copy,
  Check,
  ArrowUpRight,
  Sparkles,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import MagneticButton from './MagneticButton';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honey: '',
  });
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'fallback'
  const [error, setError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const buildMailLinks = () => {
    const subject = encodeURIComponent(
      formState.subject.trim() || `Portfolio Inquiry from ${formState.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );
    return {
      mailto: `mailto:${PROFILE.email}?subject=${subject}&body=${body}`,
      gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        PROFILE.email
      )}&su=${subject}&body=${body}`,
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formState.honey) return; // Honeypot bot guard

    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setError('Please complete your name, email address, and message before sending.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim());
    if (!emailValid) {
      setError('Please enter a valid email address so Karpagavalli can reply to you.');
      return;
    }

    setError('');
    setStatus('sending');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formState.name.trim(),
          email: formState.email.trim(),
          _replyto: formState.email.trim(),
          _subject:
            formState.subject.trim() ||
            `Portfolio Message from ${formState.name.trim()}`,
          message: formState.message.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && (data.success === 'true' || data.success === true)) {
        setStatus('sent');
        setFormState({ name: '', email: '', subject: '', message: '', honey: '' });
      } else {
        setStatus('fallback');
      }
    } catch {
      setStatus('fallback');
    }
  };

  const mailLinks = buildMailLinks();

  return (
    <section
      id="contact"
      aria-label="Contact Karpagavalli K"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      {/* Ambient cinematic glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-[radial-gradient(ellipse_65%_60%_at_50%_100%,rgba(155,92,255,0.22),transparent_70%),radial-gradient(ellipse_45%_50%_at_75%_85%,rgba(66,232,255,0.14),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="06"
          eyebrow="Initiate Connection"
          title="Open Signal Channel"
          subtitle="Available for data science collaborations, analytical research discussions, and graduate opportunities."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="glass-panel glass-panel-glow flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#42E8FF]/35 bg-[#42E8FF]/10 px-3 py-1 font-mono text-[10px] tracking-[0.22em] text-[#42E8FF] uppercase">
                <Sparkles className="h-3 w-3" />
                Direct Channels
              </span>

              <h3 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
                Connect with {PROFILE.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Reach out directly via the message form, email, or LinkedIn to
                discuss data science projects, predictive modelling, or academic
                research.
              </p>

              {/* Email box */}
              <div className="mt-7 rounded-2xl border border-white/10 bg-[#080910]/70 p-4">
                <p className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                  Primary Email
                </p>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="truncate text-sm font-medium text-white transition hover:text-[#42E8FF]"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-slate-300 transition hover:border-[#42E8FF]/50 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[#42E8FF]" />
                        <span>COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>COPY</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col gap-3">
              <MagneticButton
                as="a"
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#9B5CFF] to-[#42E8FF] px-6 py-3.5 text-sm font-semibold text-[#080910] shadow-[0_0_30px_rgba(155,92,255,0.4)] transition hover:shadow-[0_0_40px_rgba(66,232,255,0.5)]"
              >
                <Mail className="h-4 w-4" />
                <span>Email Karpagavalli</span>
              </MagneticButton>

              <MagneticButton
                as="a"
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#FF77C8]/60 hover:bg-white/[0.08]"
              >
                <Linkedin className="h-4 w-4 text-[#42E8FF]" />
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </MagneticButton>
            </div>
          </motion.div>

          {/* Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="glass-panel rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Spam honeypot (hidden from human users) */}
              <input
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                value={formState.honey}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, honey: e.target.value }))
                }
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] tracking-wider text-slate-300 uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    placeholder="Enter your name"
                    className="w-full rounded-2xl border border-white/10 bg-[#080910]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-[#42E8FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] tracking-wider text-slate-300 uppercase"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                    placeholder="you@domain.com"
                    className="w-full rounded-2xl border border-white/10 bg-[#080910]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-[#42E8FF] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[11px] tracking-wider text-slate-300 uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formState.subject}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, subject: e.target.value }))
                  }
                  placeholder="Data Science Collaboration / Research / Opportunity"
                  className="w-full rounded-2xl border border-white/10 bg-[#080910]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-[#9B5CFF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] tracking-wider text-slate-300 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, message: e.target.value }))
                  }
                  placeholder="Share details about your project, team, or question..."
                  className="w-full resize-none rounded-2xl border border-white/10 bg-[#080910]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-[#FF77C8] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-[#FF77C8]">
                  {error}
                </p>
              )}

              {status === 'sent' && !error && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-[#42E8FF]/40 bg-[#42E8FF]/10 px-4 py-3.5 text-xs leading-relaxed text-[#42E8FF]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <p className="font-semibold text-white">
                      Message transmitted to {PROFILE.email}
                    </p>
                    <p className="mt-1 text-slate-300">
                      Thank you for reaching out! (Site owner note: on the very first
                      submission from a newly deployed URL, check{' '}
                      <span className="text-[#42E8FF]">{PROFILE.email}</span> once to
                      confirm FormSubmit activation.)
                    </p>
                  </div>
                </div>
              )}

              {status === 'fallback' && !error && (
                <div
                  role="status"
                  className="space-y-3 rounded-2xl border border-[#9B5CFF]/45 bg-[#9B5CFF]/10 px-4 py-3.5 text-xs text-slate-200"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF77C8]" />
                    <p>
                      Direct background relay is unavailable from this browser/network.
                      Send your pre-filled message in one click below:
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={mailLinks.gmail}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#42E8FF] px-4 py-1.5 font-mono text-[11px] font-semibold text-[#080910] transition hover:opacity-90"
                    >
                      Open in Gmail
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={mailLinks.mailto}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 font-mono text-[11px] text-white transition hover:border-white/40"
                    >
                      Open Default Mail App
                    </a>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="font-mono text-[11px] text-slate-500">
                  DELIVERS TO {PROFILE.email}
                </span>

                <MagneticButton
                  as="button"
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#080910] transition hover:bg-[#42E8FF] disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Signal</span>
                    </>
                  )}
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Animated Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-24 text-center"
        >
          <p className="font-mono text-xs tracking-[0.35em] text-slate-400 uppercase">
            BEYOND THE DATA
          </p>
          <h3 className="text-gradient-identity mt-4 font-display text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            {PROFILE.closingStatement}
          </h3>
        </motion.div>
      </div>
    </section>
  );
}
