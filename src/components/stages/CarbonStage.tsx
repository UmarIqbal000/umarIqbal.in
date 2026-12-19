'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { carbonChartData } from '@content/stages';
import { StageData } from '@content/types';

export const CarbonStage: React.FC<{ stage: StageData }> = ({ stage }) => {
  const [horizonIdx, setHorizonIdx] = useState<0 | 1>(0);

  const horizon = carbonChartData.horizons[horizonIdx];
  const maxSci = 0.1;

  const b1OpPct = Math.min(100, (horizon.b1.sciOp / maxSci) * 100);
  const p4OpPct = Math.min(100, (horizon.p4.sciOp / maxSci) * 100);
  const b1TotPct = Math.min(100, (horizon.b1.sciTot / maxSci) * 100);
  const p4TotPct = Math.min(100, (horizon.p4.sciTot / maxSci) * 100);

  const opDeltaPct = ((horizon.p4.sciOp - horizon.b1.sciOp) / horizon.b1.sciOp) * 100;

  return (
    <article
      id="stage-carbon"
      aria-labelledby="stage-carbon-title"
      className="rounded-[24px] border border-ink/10 bg-white p-6 sm:p-10"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left 5 Columns: Title, Status, Desktop Facts & Links */}
        <div className="order-1 flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3
                id="stage-carbon-title"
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

          <div className="mt-8 hidden lg:block">
            <dl className="space-y-4 border-t border-ink/10 pt-5">
              {stage.facts.map((fact, idx) => (
                <div key={fact.label}>
                  <dt
                    className={`font-display font-bold leading-tight text-ink ${
                      idx === 0 ? 'text-[26px] sm:text-[28px]' : 'text-[18px]'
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

        {/* Right 7 Columns: Paired B1 vs P4 Simulation Chart */}
        <div className="order-2 lg:col-span-7">
          <div className="rounded-[20px] border border-ink/12 bg-[var(--surface-inset)]/70 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-4">
              <p className="font-display text-[15px] font-semibold text-ink">
                {horizon.label}
              </p>

              <div role="group" aria-label="Simulation horizon" className="flex gap-1.5">
                {carbonChartData.horizons.map((h, i) => (
                  <button
                    key={h.id}
                    type="button"
                    aria-pressed={horizonIdx === i}
                    onClick={() => setHorizonIdx(i as 0 | 1)}
                    className={`min-h-[44px] rounded-full px-4 font-mono text-[14px] transition-colors duration-200 ${
                      horizonIdx === i ? 'bg-ink text-white' : 'bg-white text-slate hover:text-ink'
                    }`}
                  >
                    {h.id}
                  </button>
                ))}
              </div>
            </div>

            {/* Paired Bars */}
            <div className="mt-5 space-y-5 rounded-2xl border border-ink/10 bg-white p-5">
              <div>
                <p className="font-display text-[15px] font-semibold text-ink">
                  Operational SCI (gCO₂e / 1k tokens, simulation)
                </p>

                <div className="mt-2.5 space-y-2.5">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 text-[14px]">
                      <span className="font-display font-medium text-slate">Baseline (B1)</span>
                      <span className="font-mono font-bold text-ink">
                        {horizon.b1.sciOp.toFixed(5)}
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label="Baseline B1 operational carbon intensity"
                      aria-valuenow={Math.round(b1OpPct)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="mt-1 h-4 w-full overflow-hidden rounded-full bg-[var(--surface-inset)]"
                    >
                      <div
                        className="h-full rounded-full bg-ink/70 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{ width: `${b1OpPct}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2 text-[14px]">
                      <span className="font-display font-medium text-cobalt">Hybrid router (P4)</span>
                      <span className="font-mono font-bold text-cobalt">
                        {horizon.p4.sciOp.toFixed(5)}
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label="Hybrid router P4 operational carbon intensity"
                      aria-valuenow={Math.round(p4OpPct)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="mt-1 h-4 w-full overflow-hidden rounded-full bg-[var(--surface-inset)]"
                    >
                      <div
                        className="h-full rounded-full bg-cobalt transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{ width: `${p4OpPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-ink/10 pt-4">
                <p className="font-display text-[15px] font-semibold text-ink">
                  Lifecycle SCI incl. embodied (gCO₂e / 1k tokens, simulation)
                </p>

                <div className="mt-2.5 space-y-2.5">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 text-[14px]">
                      <span className="font-display font-medium text-slate">Baseline (B1)</span>
                      <span className="font-mono font-bold text-ink">
                        {horizon.b1.sciTot.toFixed(5)}
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label="Baseline B1 lifecycle carbon intensity"
                      aria-valuenow={Math.round(b1TotPct)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="mt-1 h-4 w-full overflow-hidden rounded-full bg-[var(--surface-inset)]"
                    >
                      <div
                        className="h-full rounded-full bg-ink/70 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{ width: `${b1TotPct}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2 text-[14px]">
                      <span className="font-display font-medium text-cobalt">Hybrid router (P4)</span>
                      <span className="font-mono font-bold text-cobalt">
                        {horizon.p4.sciTot.toFixed(5)}
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label="Hybrid router P4 lifecycle carbon intensity"
                      aria-valuenow={Math.round(p4TotPct)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="mt-1 h-4 w-full overflow-hidden rounded-full bg-[var(--surface-inset)]"
                    >
                      <div
                        className="h-full rounded-full bg-cobalt transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{ width: `${p4TotPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Computed Delta Row (B1 to P4) */}
            <dl className="mt-4 grid grid-cols-1 gap-3 rounded-2xl border border-ink/10 bg-white p-4 sm:grid-cols-3">
              <div>
                <dt className="text-[14px] text-slate">Operational carbon</dt>
                <dd className="font-mono text-[16px] font-bold text-cobalt">
                  {opDeltaPct.toFixed(1)}%
                </dd>
              </div>
              <div>
                <dt className="text-[14px] text-slate">First-token time (B1 → P4)</dt>
                <dd className="font-mono text-[16px] font-bold text-ink">
                  {horizon.b1.ttftMs.toFixed(1)} → {horizon.p4.ttftMs.toFixed(1)} ms
                </dd>
              </div>
              <div>
                <dt className="text-[14px] text-slate">SLO violations (B1 → P4)</dt>
                <dd className="font-mono text-[16px] font-bold text-ink">
                  {horizon.b1.sloViol.toFixed(2)}% → {horizon.p4.sloViol.toFixed(2)}%
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Mobile Facts + Links (below demo on phones) */}
        <div className="order-3 lg:hidden">
          <dl className="grid grid-cols-1 gap-4 border-t border-ink/10 pt-5 sm:grid-cols-3">
            {stage.facts.map((fact, idx) => (
              <div key={fact.label}>
                <dt
                  className={`font-display font-bold leading-tight text-ink ${
                    idx === 0 ? 'text-[26px]' : 'text-[18px]'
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
