import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, MapPin, Sparkles, Terminal } from 'lucide-react';
import { profile } from '../../lib/data';
import { SpotlightCard } from './MotionPrimitives';

const SPRING_EASE = [0.22, 1, 0.36, 1] as const;

export const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-800/70 bg-[#09090B] pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Subtle Ambient Dot Grid & Radial Glow */}
      <div aria-hidden="true" className="bg-dot-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: SPRING_EASE }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{profile.statusBadge}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: SPRING_EASE, delay: 0.06 }}
              className="font-heading text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl lg:leading-[1.08]"
            >
              {profile.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: SPRING_EASE, delay: 0.14 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              {profile.subheadline}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: SPRING_EASE, delay: 0.22 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-5 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-white active:scale-[0.98]"
              >
                <span>Explore Selected Work</span>
                <ArrowRight size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 px-5 py-3 text-sm font-medium text-zinc-200 transition-all hover:border-zinc-700 hover:bg-zinc-800/80"
              >
                <span>Get in Touch</span>
                <ArrowUpRight size={15} className="text-zinc-400" />
              </a>
            </motion.div>

            {/* Quick Metadata Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-400"
            >
              <span className="inline-flex items-center gap-1.5 font-mono">
                <MapPin size={13} className="text-emerald-400" />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Terminal size={13} className="text-cyan-400" />
                Python · TypeScript · PyTorch · Next.js
              </span>
            </motion.div>
          </div>

          {/* Right Bento Profile & Live Metrics Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: SPRING_EASE, delay: 0.16 }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="p-5 sm:p-6">
              <div className="flex items-center gap-4 border-b border-zinc-800/80 pb-5">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-zinc-700/80 bg-zinc-900">
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-heading text-lg font-bold text-zinc-100">
                      {profile.name}
                    </h2>
                    <Sparkles size={14} className="text-emerald-400" />
                  </div>
                  <p className="text-xs font-medium text-zinc-400">
                    {profile.role}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-emerald-400">
                    B.Tech CSE (Data Science) · ’24–’28
                  </p>
                </div>
              </div>

              {/* 2x2 Bento Stats */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                {profile.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-3.5 transition-colors hover:border-zinc-700"
                  >
                    <p className="font-heading text-xl font-bold text-zinc-50 sm:text-2xl">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-zinc-300">
                      {stat.label}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-zinc-500">
                      {stat.detail}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
