'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { carbonChartData } from '@content/stages';
import { StageData } from '@content/types';

export const CarbonStage: React.FC<{ stage: StageData }> = ({ stage }) => {
  const [policy, setPolicy] = useState<'b1' | 'p4'>('p4');
  const [horizonIdx, setHorizonIdx] = useState<0 | 1>(0);

  const horizon = carbonChartData.horizons[horizonIdx];
  const current = policy === 'b1' ? horizon.b1 : horizon.p4;
  const maxSci = 0.1;

  const opPct = Math.min(100, (current.sciOp / maxSci) * 100);
  const totPct = Math.min(100, (current.sciTot / maxSci) * 100);

  return (
    <article
      id="stage-carbon"
      aria-labelledby="stage-carbon-title"
      className="rounded-[24px] border border-ink/10 bg-white p-6 sm:p-10"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left 4 Columns: Title, Status, Facts, Links */}
        <div className="flex flex-col justify-between lg:col-span-5">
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

          <div className="mt-8">
            <dl className="space-y-4 border-t border-ink/10 pt-5">
              {stage.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-display text-[22px] font-bold leading-tight text-ink">
                    {fact.value}
                  </dt>
                  <dd className="text-[14px] text-slate">{fact.label}</dd>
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
                    className="inline-flex min-h-[44px] items-center font-display text-[15px] font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-cobalt"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>
          </div>
        </div>

        {/* Right 7 Columns: Interactive Simulation Chart */}
        <div className="lg:col-span-7">
          <div className="flex h-full flex-col justify-between rounded-[20px] border border-ink/12 bg-mist/60 p-5 sm:p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-4">
                <div role="group" aria-label="Scheduling policy" className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    aria-pressed={policy === 'b1'}
                    onClick={() => setPolicy('b1')}
                    className={`min-h-[44px] rounded-full px-4 font-display text-[14px] font-semibold transition-colors duration-200 ${
                      policy === 'b1' ? 'bg-ink text-white' : 'bg-white text-slate hover:text-ink'
                    }`}
                  >
                    Baseline (B1)
                  </button>
                  <button
                    type="button"
                    aria-pressed={policy === 'p4'}
                    onClick={() => setPolicy('p4')}
                    className={`min-h-[44px] rounded-full px-4 font-display text-[14px] font-semibold transition-colors duration-200 ${
                      policy === 'p4' ? 'bg-cobalt text-white' : 'bg-white text-slate hover:text-ink'
                    }`}
                  >
                    Hybrid router (P4)
                  </button>
                </div>

                <div role="group" aria-label="Simulation horizon" className="flex gap-1.5">
                  {carbonChartData.horizons.map((h, i) => (
                    <button
                      key={h.id}
                      type="button"
                      aria-pressed={horizonIdx === i}
                      onClick={() => setHorizonIdx(i as 0 | 1)}
                      className={`min-h-[44px] rounded-full px-3.5 font-mono text-[14px] transition-colors duration-200 ${
                        horizonIdx === i ? 'bg-ink text-white' : 'bg-white text-slate hover:text-ink'
                      }`}
                    >
                      {h.id}
                    </button>
                  ))}
                </div>
              </div>

              <p className="mt-4 font-display text-[15px] font-semibold text-ink">
                {horizon.label} · {policy === 'b1' ? 'Carbon-agnostic B1' : 'Hybrid carbon-aware P4'}
              </p>

              {/* Chart Bars */}
              <div className="mt-5 space-y-5 rounded-2xl border border-ink/10 bg-white p-5">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-[15px] font-medium text-ink">
                      Operational SCI (gCO₂e / 1k tokens, simulation)
                    </span>
                    <span className="font-mono text-[16px] font-bold text-cobalt">
                      {current.sciOp.toFixed(5)}
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="Operational carbon intensity in grams per thousand tokens"
                    aria-valuenow={Math.round(opPct)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="mt-2 h-5 w-full overflow-hidden rounded-full bg-mist"
                  >
                    <div
                      className="h-full rounded-full bg-cobalt transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ width: `${opPct}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-[15px] font-medium text-ink">
                      Lifecycle SCI incl. embodied (gCO₂e / 1k tokens, simulation)
                    </span>
                    <span className="font-mono text-[16px] font-bold text-ink">
                      {current.sciTot.toFixed(5)}
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="Lifecycle carbon intensity including embodied carbon"
                    aria-valuenow={Math.round(totPct)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="mt-2 h-5 w-full overflow-hidden rounded-full bg-mist"
                  >
                    <div
                      className="h-full rounded-full bg-ink transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ width: `${totPct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Latency & SLO Readout */}
            <dl className="mt-5 grid grid-cols-3 gap-3 rounded-2xl border border-ink/10 bg-white p-4">
              <div>
                <dt className="text-[14px] text-slate">SLO violations</dt>
                <dd className="font-mono text-[16px] font-bold text-ink">
                  {current.sloViol.toFixed(2)}%
                </dd>
              </div>
              <div>
                <dt className="text-[14px] text-slate">Mean TTFT</dt>
                <dd className="font-mono text-[16px] font-bold text-ink">
                  {current.ttftMs.toFixed(1)} ms
                </dd>
              </div>
              <div>
                <dt className="text-[14px] text-slate">Mean TPOT</dt>
                <dd className="font-mono text-[16px] font-bold text-ink">
                  {current.tpotMs.toFixed(2)} ms
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </article>
  );
};
