'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Mic } from 'lucide-react';
import { StageData } from '@content/types';

type TargetWindow = 'editor' | 'chat' | 'notes';

const SAMPLES: Record<
  TargetWindow,
  { title: string; prefix: string; correction: string; suffix: string }
> = {
  editor: {
    title: 'train_eval.py, Editor',
    prefix: '# Run evaluation on ',
    correction: 'the full dataset, no wait, ',
    suffix: 'the held-out hospital split only.',
  },
  chat: {
    title: 'Team channel, Chat',
    prefix: 'Pushed the Whisper ',
    correction: 'cloud endpoint, actually ',
    suffix: 'on-device build. Idle RAM stays under 80 MB.',
  },
  notes: {
    title: 'Lab notebook, Notes',
    prefix: 'Meeting note: ',
    correction: 'schedule GPU cluster, scratch that, ',
    suffix: 'benchmark INT8 quantization on CPU first.',
  },
};

export const UtterStage: React.FC<{ stage: StageData }> = ({ stage }) => {
  const [activeWin, setActiveWin] = useState<TargetWindow>('editor');
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(100);
  const [corrected, setCorrected] = useState(true);
  const [hintPlayed, setHintPlayed] = useState(false);
  const timerRef = useRef<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerDownAtRef = useRef<number | null>(null);

  const sample = SAMPLES[activeWin];
  const fullText = `${sample.prefix}${sample.correction}${sample.suffix}`;

  const stopPlayback = (complete = true) => {
    setHolding(false);
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (complete) {
      setProgress(100);
      setCorrected(true);
    }
  };

  const startPlayback = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setHolding(false);
      setProgress(100);
      setCorrected(true);
      return;
    }

    setHolding(true);
    setCorrected(false);
    setProgress(0);
    if (timerRef.current) window.clearInterval(timerRef.current);

    let p = 0;
    timerRef.current = window.setInterval(() => {
      p += 4;
      if (p >= 100) {
        setProgress(100);
        setCorrected(true);
        setHolding(false);
        if (timerRef.current) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
      } else {
        setProgress(p);
      }
    }, 55);
  };

  useEffect(() => {
    const el = stageRef.current;
    if (!el || hintPlayed) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setHintPlayed(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setHintPlayed(true);
          startPlayback();
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [hintPlayed]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const visibleChars = Math.round((progress / 100) * fullText.length);
  const shownPrefix = fullText.slice(0, Math.min(visibleChars, sample.prefix.length));
  const shownCorrection =
    visibleChars > sample.prefix.length
      ? fullText.slice(
          sample.prefix.length,
          Math.min(visibleChars, sample.prefix.length + sample.correction.length)
        )
      : '';
  const shownSuffix =
    visibleChars > sample.prefix.length + sample.correction.length
      ? fullText.slice(sample.prefix.length + sample.correction.length, visibleChars)
      : '';

  return (
    <article
      id="stage-utter"
      ref={stageRef}
      aria-labelledby="stage-utter-title"
      className="rounded-[24px] border border-ink/10 bg-white p-6 sm:p-10"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Info Column (4 cols) */}
        <div className="order-1 flex flex-col justify-between lg:col-span-4">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3
                id="stage-utter-title"
                className="font-display text-[clamp(28px,2.8vw,44px)] font-bold leading-[1.02] tracking-[-0.02em] text-ink"
              >
                {stage.name}
              </h3>
              <span className="font-display text-[14px] font-medium text-slate">
                {stage.status}
              </span>
            </div>

            <p className="mt-4 text-[17px] leading-relaxed text-ink">
              {stage.sentence}
            </p>
          </div>

          {/* 3 Facts + Links (shown below demo on mobile via order, or here on desktop) */}
          <div className="mt-8 hidden lg:block">
            <p className="border-t border-ink/10 pt-5 font-display text-[14px] font-medium text-slate">
              Product targets, not yet benchmarked
            </p>
            <dl className="mt-3 space-y-4">
              {stage.facts.map((fact, idx) => (
                <div key={fact.label}>
                  <dt
                    className={`font-display font-bold leading-tight text-ink ${
                      idx === 0 ? 'text-[28px] sm:text-[32px]' : 'text-[18px]'
                    }`}
                  >
                    {fact.value}
                  </dt>
                  <dd className="text-[15px] text-slate">{fact.label}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              {stage.links.map((link) =>
                link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-display text-[15px] font-semibold text-cobalt hover:underline"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-ink/20 bg-white px-5 font-display text-[15px] font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>
          </div>
        </div>

        {/* Interactive Simulation Column (8 cols) */}
        <div className="order-2 lg:col-span-8">
          <div className="flex h-full flex-col justify-between rounded-[20px] border border-ink/12 bg-[var(--surface-inset)]/70 p-4 sm:p-6">
            {/* Window Switcher + Simulation Label */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-4">
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Target Windows app">
                {(['editor', 'chat', 'notes'] as const).map((tab, i, arr) => {
                  const active = activeWin === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                          e.preventDefault();
                          const next =
                            e.key === 'ArrowRight'
                              ? arr[(i + 1) % arr.length]
                              : arr[(i - 1 + arr.length) % arr.length];
                          setActiveWin(next);
                          setProgress(100);
                          setCorrected(true);
                        }
                      }}
                      onClick={() => {
                        setActiveWin(tab);
                        setProgress(100);
                        setCorrected(true);
                      }}
                      className={`min-h-[44px] rounded-full px-4 font-display text-[14px] font-medium capitalize transition-colors duration-200 ${
                        active
                          ? 'bg-ink text-white'
                          : 'bg-white text-slate hover:text-ink'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              <span className="font-display text-[14px] font-medium text-slate">
                Simulation
              </span>
            </div>

            {/* Mock Target Window */}
            <div className="my-5 rounded-2xl border border-ink/10 bg-white p-5 sm:p-6">
              <div className="mb-3 font-mono text-[14px] text-slate">
                {sample.title}
              </div>
              <p className="min-h-[84px] font-serif text-[18px] leading-relaxed text-ink">
                <span>{shownPrefix}</span>
                {shownCorrection && !corrected && (
                  <span className="text-slate underline decoration-cobalt/50">
                    {shownCorrection}
                  </span>
                )}
                {shownCorrection && corrected && (
                  <span className="mr-1 text-slate line-through">
                    {shownCorrection}
                  </span>
                )}
                <span>{shownSuffix}</span>
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-[1.1em] w-[2px] translate-y-[0.15em] bg-cobalt"
                />
              </p>
            </div>

            {/* Hold-to-speak Control + Waveform */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onPointerDown={() => {
                  pointerDownAtRef.current = performance.now();
                  startPlayback();
                }}
                onPointerUp={() => {
                  const downAt = pointerDownAtRef.current;
                  pointerDownAtRef.current = null;
                  if (downAt !== null && performance.now() - downAt >= 250 && holding) {
                    stopPlayback(true);
                  }
                }}
                onPointerCancel={() => {
                  pointerDownAtRef.current = null;
                  if (holding) stopPlayback(true);
                }}
                onClick={(e) => {
                  // Handle screen-reader / keyboard activation when pointerDown did not fire
                  if (e.detail === 0 && !holding) {
                    startPlayback();
                  }
                }}
                onKeyDown={(e) => {
                  if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
                    e.preventDefault();
                    startPlayback();
                  }
                }}
                className={`inline-flex min-h-[48px] select-none touch-none items-center gap-2.5 rounded-full px-6 font-display text-[15px] font-semibold transition-transform duration-150 active:scale-[0.98] ${
                  holding
                    ? 'bg-ink text-white'
                    : 'bg-cobalt text-white hover:opacity-95'
                }`}
              >
                <Mic size={17} aria-hidden="true" />
                <span>{holding ? 'Listening (simulation)...' : 'Hold to speak'}</span>
              </button>

              {/* Waveform visualizer */}
              <div
                aria-hidden="true"
                className="flex h-10 flex-1 items-center justify-end gap-1"
              >
                {[14, 24, 34, 20, 38, 28, 18, 32, 22, 36, 16, 26].map((h, i) => (
                  <span
                    key={i}
                    className="w-1 rounded-full bg-cobalt transition-all duration-150"
                    style={{
                      height: holding ? `${((h + (progress % 20)) % 34) + 6}px` : '6px',
                      opacity: holding ? 0.9 : 0.25,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Facts + Links */}
        <div className="order-3 lg:hidden">
          <p className="border-t border-ink/10 pt-5 font-display text-[14px] font-medium text-slate">
            Product targets, not yet benchmarked
          </p>
          <dl className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stage.facts.map((fact, idx) => (
              <div key={fact.label}>
                <dt
                  className={`font-display font-bold leading-tight text-ink ${
                    idx === 0 ? 'text-[28px]' : 'text-[18px]'
                  }`}
                >
                  {fact.value}
                </dt>
                <dd className="text-[15px] text-slate">{fact.label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            {stage.links.map((link) =>
              link.external ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-display text-[15px] font-semibold text-cobalt hover:underline"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-ink/20 bg-white px-5 font-display text-[15px] font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
