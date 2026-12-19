'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { StageData } from '@content/types';

export const UncertaCatStage: React.FC<{ stage: StageData }> = ({ stage }) => {
  const [adapted, setAdapted] = useState(true);

  const sensitivity = adapted ? 73.6 : 53.8;
  const specificity = adapted ? 77.3 : 87.6;
  const auc = adapted ? '0.817' : '0.802';

  return (
    <article
      id="stage-uncertacat"
      aria-labelledby="stage-uncertacat-title"
      className="rounded-[24px] border border-ink/10 bg-white p-6 sm:p-10"
    >
      {/* Top Header Row */}
      <div className="flex flex-col gap-4 border-b border-ink/10 pb-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-[60ch]">
          <div className="flex flex-wrap items-center gap-3">
            <h3
              id="stage-uncertacat-title"
              className="font-display text-[clamp(28px,2.8vw,44px)] font-bold leading-[1.02] tracking-[-0.02em] text-ink"
            >
              {stage.name}
            </h3>
            <span className="rounded-full border border-ink/15 bg-[var(--surface-inset)] px-3 py-1 font-display text-[14px] font-medium text-ink">
              Research demo. Not a medical device.
            </span>
          </div>
          <p className="mt-3 text-[17px] leading-relaxed text-slate">
            {stage.sentence}
          </p>
        </div>

        {/* Before / After Adaptation Toggle */}
        <div
          role="group"
          aria-label="Domain adaptation state"
          className="inline-flex self-start rounded-full border border-ink/15 bg-[var(--surface-inset)] p-1"
        >
          <button
            type="button"
            aria-pressed={!adapted}
            onClick={() => setAdapted(false)}
            className={`min-h-[44px] rounded-full px-5 font-display text-[14px] font-semibold transition-colors duration-200 ${
              !adapted ? 'bg-ink text-white' : 'text-slate hover:text-ink'
            }`}
          >
            Before adaptation
          </button>
          <button
            type="button"
            aria-pressed={adapted}
            onClick={() => setAdapted(true)}
            className={`min-h-[44px] rounded-full px-5 font-display text-[14px] font-semibold transition-colors duration-200 ${
              adapted ? 'bg-cobalt text-white' : 'text-slate hover:text-ink'
            }`}
          >
            After adaptation
          </button>
        </div>
      </div>

      {/* Interactive Bars + Sourced Facts */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Sensitivity & Specificity Trade-off Chart (7 cols) */}
        <div className="lg:col-span-7">
          <div className="rounded-[20px] border border-ink/10 bg-[var(--surface-inset)]/65 p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-display text-[16px] font-semibold text-ink">
                Target-hospital external holdout (869 RFMiD scans)
              </p>
              <p className="font-mono text-[14px] text-slate">
                AUC {auc} · {adapted ? 'v6_2.0' : 'v6_1.0'}
              </p>
            </div>

            <div className="mt-6 space-y-6">
              {/* Sensitivity Bar */}
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-[15px] font-semibold text-ink">
                    Sensitivity (cataract recall)
                  </span>
                  <span className="font-display text-[22px] font-bold text-cobalt">
                    {sensitivity.toFixed(1)}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Sensitivity on target hospital test set"
                  aria-valuenow={sensitivity}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="relative mt-2 h-5 w-full overflow-hidden rounded-full bg-white"
                >
                  <div
                    className="h-full rounded-full bg-cobalt transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: `${sensitivity}%` }}
                  />
                  <span
                    aria-hidden="true"
                    title="Zero-shot baseline: 53.8%"
                    className="absolute top-0 bottom-0 w-[2px] bg-ink/70"
                    style={{ left: '53.8%' }}
                  />
                </div>
                <p className="mt-1.5 text-[14px] text-slate">
                  Zero-shot baseline: 53.8% → Adapted: 73.6% (+19.8 percentage points)
                </p>
              </div>

              {/* Specificity Bar */}
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-[15px] font-semibold text-ink">
                    Specificity (clear scan precision trade-off)
                  </span>
                  <span className="font-display text-[22px] font-bold text-ink">
                    {specificity.toFixed(1)}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Specificity on target hospital test set"
                  aria-valuenow={specificity}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="relative mt-2 h-5 w-full overflow-hidden rounded-full bg-white"
                >
                  <div
                    className="h-full rounded-full bg-ink transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: `${specificity}%` }}
                  />
                  <span
                    aria-hidden="true"
                    title="Zero-shot baseline: 87.6%"
                    className="absolute top-0 bottom-0 w-[2px] bg-slate/80"
                    style={{ left: '87.6%' }}
                  />
                </div>
                <p className="mt-1.5 text-[14px] text-slate">
                  Zero-shot baseline: 87.6% → Adapted: 77.3% (−10.3 percentage points)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Facts & Links (5 cols) */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <dl className="space-y-4">
            {stage.facts.map((fact, idx) => (
              <div key={fact.label} className="border-b border-ink/10 pb-3.5 last:border-b-0">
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
    </article>
  );
};
