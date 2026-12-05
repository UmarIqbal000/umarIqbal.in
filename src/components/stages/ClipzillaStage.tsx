'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { StageData } from '@content/types';

const CAPTION_WORDS = ['Local', 'face', 'tracking', 'keeps', 'speakers', 'centered.'];

export const ClipzillaStage: React.FC<{ stage: StageData }> = ({ stage }) => {
  const [view, setView] = useState<'demo' | 'homepage' | 'hero'>('demo');
  const [mode, setMode] = useState<'auto' | 'manual'>('auto');
  const [speakerX, setSpeakerX] = useState(38);
  const [manualCropX, setManualCropX] = useState(50);
  const [wordIdx, setWordIdx] = useState(2);
  const [isVisible, setIsVisible] = useState(false);
  const [dragging, setDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => setIsVisible(entries.some((e) => e.isIntersecting)),
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || view !== 'demo') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let tick = 0;
    const id = window.setInterval(() => {
      tick += 1;
      const nextX = 50 + Math.sin(tick * 0.22) * 24;
      setSpeakerX(nextX);
      if (tick % 3 === 0) {
        setWordIdx((prev) => (prev + 1) % CAPTION_WORDS.length);
      }
    }, 260);

    return () => window.clearInterval(id);
  }, [isVisible, view]);

  const activeCropX = mode === 'auto' ? speakerX : manualCropX;

  const updateManualFromPointer = (clientX: number) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setManualCropX(Math.max(18, Math.min(82, pct)));
  };

  return (
    <article
      id="stage-clipzilla"
      ref={stageRef}
      aria-labelledby="stage-clipzilla-title"
      className="rounded-[24px] border border-clipInk/15 bg-clipPaper p-6 text-clipInk sm:p-10"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Interactive Demo Column (8 cols on desktop, left) */}
        <div className="order-2 lg:order-1 lg:col-span-8">
          <div className="rounded-[20px] border border-clipInk/15 bg-white/80 p-4 sm:p-6">
            {/* View & Mode Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-clipInk/10 pb-4">
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Clipzilla view">
                {(
                  [
                    { id: 'demo', label: 'Reframe demo' },
                    { id: 'homepage', label: 'App UI' },
                    { id: 'hero', label: 'Intake view' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={view === item.id}
                    onClick={() => setView(item.id)}
                    className={`min-h-[44px] rounded-full px-4 font-display text-[14px] font-medium transition-colors duration-200 ${
                      view === item.id
                        ? 'bg-clipInk text-clipPaper'
                        : 'bg-clipPaper text-clipInk hover:bg-clipInk/10'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {view === 'demo' && (
                <div className="flex items-center gap-1.5" role="group" aria-label="Crop tracking mode">
                  {(['auto', 'manual'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={mode === m}
                      onClick={() => setMode(m)}
                      className={`min-h-[44px] rounded-full px-4 font-display text-[14px] font-medium capitalize transition-colors duration-200 ${
                        mode === m
                          ? 'bg-clipMoss text-white'
                          : 'border border-clipInk/20 bg-white text-clipInk'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Canvas or Real Screenshots */}
            {view === 'demo' ? (
              <div className="mt-5">
                <div
                  ref={canvasRef}
                  role="slider"
                  tabIndex={0}
                  aria-label="9:16 vertical crop box horizontal position"
                  aria-valuemin={18}
                  aria-valuemax={82}
                  aria-valuenow={Math.round(activeCropX)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowLeft') {
                      e.preventDefault();
                      setMode('manual');
                      setManualCropX((x) => Math.max(18, x - 5));
                    } else if (e.key === 'ArrowRight') {
                      e.preventDefault();
                      setMode('manual');
                      setManualCropX((x) => Math.min(82, x + 5));
                    }
                  }}
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setMode('manual');
                    setDragging(true);
                    updateManualFromPointer(e.clientX);
                  }}
                  onPointerMove={(e) => {
                    if (dragging) updateManualFromPointer(e.clientX);
                  }}
                  onPointerUp={(e) => {
                    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                      e.currentTarget.releasePointerCapture(e.pointerId);
                    }
                    setDragging(false);
                  }}
                  onPointerCancel={(e) => {
                    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                      e.currentTarget.releasePointerCapture(e.pointerId);
                    }
                    setDragging(false);
                  }}
                  className="relative aspect-video w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-2xl border border-clipInk/20 bg-clipInk"
                >
                  {/* Original 16:9 Studio Scene with Drawn Speaker Figure */}
                  <svg
                    viewBox="0 0 640 360"
                    className="h-full w-full"
                    aria-hidden="true"
                  >
                    <rect width="640" height="360" fill="#231E18" />
                    <line x1="0" y1="290" x2="640" y2="290" stroke="#3D342B" strokeWidth="2" />
                    {/* Drawn Speaker Figure */}
                    <g
                      style={{
                        transform: `translateX(${((speakerX - 50) / 100) * 640}px)`,
                        transition: 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    >
                      <circle cx="320" cy="145" r="34" fill="#F1EAD8" />
                      <path
                        d="M262 290 C262 225 378 225 378 290 Z"
                        fill="#2F4B3C"
                      />
                      <circle cx="309" cy="140" r="3.5" fill="#18140F" />
                      <circle cx="331" cy="140" r="3.5" fill="#18140F" />
                      <path
                        d="M311 156 Q320 163 329 156"
                        fill="none"
                        stroke="#18140F"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </g>
                  </svg>

                  {/* 9:16 Draggable / Auto-Tracked Crop Box */}
                  <div
                    className="pointer-events-none absolute top-2 bottom-2 w-[31.6%] -translate-x-1/2 rounded-xl border-2 border-clipRust bg-clipRust/10 transition-[left] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ left: `${activeCropX}%` }}
                  >
                    <div className="px-2 py-1 font-mono text-[14px] font-semibold text-clipPaper">
                      9:16
                    </div>

                    {/* Word-highlighted captions inside crop (sm and up) */}
                    <div className="absolute inset-x-2 bottom-3 hidden rounded-lg bg-clipInk/90 px-2 py-1.5 text-center font-display text-[14px] leading-snug text-clipPaper sm:block">
                      {CAPTION_WORDS.map((word, idx) => (
                        <span
                          key={word}
                          className={`mx-0.5 inline-block transition-colors ${
                            idx === wordIdx ? 'font-bold text-[#DA6C45]' : 'text-clipPaper/80'
                          }`}
                        >
                          {word}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Mobile caption strip under the canvas so speaker & 9:16 stay visible */}
                <div className="mt-2.5 rounded-xl bg-clipInk px-3 py-2 text-center font-display text-[14px] leading-snug text-clipPaper sm:hidden">
                  {CAPTION_WORDS.map((word, idx) => (
                    <span
                      key={word}
                      className={`mx-0.5 inline-block transition-colors ${
                        idx === wordIdx ? 'font-bold text-[#DA6C45]' : 'text-clipPaper/80'
                      }`}
                    >
                      {word}
                    </span>
                  ))}
                </div>

                <p className="mt-3 text-[14px] text-clipInk/80">
                  {mode === 'auto'
                    ? 'Auto tracking: MediaPipe follows the speaker. Drag the 9:16 frame or use arrow keys to override.'
                    : 'Manual override active. Switch back to Auto to resume speaker tracking.'}
                </p>
              </div>
            ) : (
              <div className="mt-5 overflow-hidden rounded-2xl border border-clipInk/15 bg-clipInk">
                <img
                  src={view === 'homepage' ? '/images/clipzilla-home.webp' : '/images/clipzilla-hero.webp'}
                  alt={view === 'homepage' ? 'Clipzilla Web UI homepage' : 'Clipzilla intake dispatch view'}
                  width={1100}
                  height={view === 'homepage' ? 912 : 687}
                  className="h-auto w-full object-cover"
                />
              </div>
            )}
          </div>
        </div>

        {/* Info Column (4 cols on desktop, right) */}
        <div className="order-1 flex flex-col justify-between lg:order-2 lg:col-span-4">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3
                id="stage-clipzilla-title"
                className="font-display text-[clamp(28px,2.8vw,44px)] font-bold leading-[1.02] tracking-[-0.02em] text-clipInk"
              >
                {stage.name}
              </h3>
              <span className="font-display text-[14px] font-medium text-clipMoss">
                {stage.status}
              </span>
            </div>

            <p className="mt-4 text-[17px] leading-relaxed text-clipInk">
              {stage.sentence}
            </p>
          </div>

          <div className="mt-8 hidden lg:block">
            <dl className="space-y-4 border-t border-clipInk/15 pt-5">
              {stage.facts.map((fact, idx) => (
                <div key={fact.label}>
                  <dt
                    className={`font-display font-bold leading-tight text-clipInk ${
                      idx === 0 ? 'text-[28px] sm:text-[32px]' : 'text-[18px]'
                    }`}
                  >
                    {fact.value}
                  </dt>
                  <dd className="text-[15px] text-clipInk/80">{fact.label}</dd>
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
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-display text-[15px] font-semibold text-clipMoss hover:underline"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-clipInk/25 bg-white px-5 font-display text-[15px] font-semibold text-clipInk transition-colors hover:border-clipInk/60"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>
          </div>
        </div>

        {/* Mobile Facts + Links (below demo on phones) */}
        <div className="order-3 lg:hidden">
          <dl className="grid grid-cols-1 gap-4 border-t border-clipInk/15 pt-5 sm:grid-cols-3">
            {stage.facts.map((fact, idx) => (
              <div key={fact.label}>
                <dt
                  className={`font-display font-bold leading-tight text-clipInk ${
                    idx === 0 ? 'text-[28px]' : 'text-[18px]'
                  }`}
                >
                  {fact.value}
                </dt>
                <dd className="text-[15px] text-clipInk/80">{fact.label}</dd>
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
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-display text-[15px] font-semibold text-clipMoss hover:underline"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-clipInk/25 bg-white px-5 font-display text-[15px] font-semibold text-clipInk transition-colors hover:border-clipInk/60"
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
