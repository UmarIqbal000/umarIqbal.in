import React, { useState } from 'react';
import { Check, Copy, Github, Globe, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { SiLeetcode } from 'react-icons/si';
import { profile } from '../../lib/data';
import { Reveal, SpotlightCard } from './MotionPrimitives';

export const ContactFooter: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <footer id="contact" className="scroll-mt-24 bg-[#09090B] pt-20 pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column */}
          <Reveal className="lg:col-span-6">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              05 // Let’s Connect
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
              Open to AI collaborations, research & full-stack builds.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
              Whether you’re building an AI product, exploring ML research, or need a fast full-stack execution partner, feel free to reach out.
            </p>

            {/* Quick Copy Email & Direct Details */}
            <div className="mt-7 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#111114] px-4 py-2.5 font-mono text-xs text-zinc-200 transition-colors hover:border-zinc-700"
                >
                  <Mail size={14} className="text-emerald-400" />
                  <span>{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2.5 font-mono text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
                >
                  {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="flex flex-col gap-1.5 text-xs font-mono text-zinc-400 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-zinc-200"
                >
                  <Phone size={13} className="text-cyan-400" />
                  {profile.phone}
                </a>
                <span className="hidden sm:inline">·</span>
                <span>Business: {profile.businessEmail}</span>
              </div>
            </div>

            {/* Socials */}
            <div className="mt-7 flex items-center gap-2.5">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-xl border border-zinc-800 bg-[#111114] p-2.5 text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
              >
                <Github size={17} />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-xl border border-zinc-800 bg-[#111114] p-2.5 text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
              >
                <Linkedin size={17} />
              </a>
              <a
                href={profile.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="rounded-xl border border-zinc-800 bg-[#111114] p-2.5 text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
              >
                <SiLeetcode size={17} />
              </a>
              <a
                href={profile.socials.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Website"
                className="rounded-xl border border-zinc-800 bg-[#111114] p-2.5 text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
              >
                <Globe size={17} />
              </a>
            </div>
          </Reveal>

          {/* Right Column: Clean Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <SpotlightCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-600 focus:border-emerald-500/60"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-600 focus:border-emerald-500/60"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project, research, or idea..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-600 focus:border-emerald-500/60"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-100 px-5 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-white active:scale-[0.99]"
                >
                  {sent ? (
                    <>
                      <Check size={16} className="text-emerald-600" />
                      <span>Opening Mail Client...</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </SpotlightCard>
          </Reveal>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-zinc-800/80 pt-6 text-xs font-mono text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Umar Iqbal. Built with React, TypeScript & Framer Motion.</p>
          <p>{profile.location}</p>
        </div>
      </div>
    </footer>
  );
};
