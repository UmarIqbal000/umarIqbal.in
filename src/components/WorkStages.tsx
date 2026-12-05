'use client';

import React from 'react';
import { stages } from '@content/stages';
import { UtterStage } from './stages/UtterStage';
import { ClipzillaStage } from './stages/ClipzillaStage';
import { UncertaCatStage } from './stages/UncertaCatStage';
import { CarbonStage } from './stages/CarbonStage';

const JUMP_LINKS = [
  { id: 'utter', name: 'Utter', detail: '< 80 MB idle RAM (product target)' },
  { id: 'clipzilla', name: 'Clipzilla', detail: '8 GB RAM, no GPU' },
  { id: 'uncertacat', name: 'UncertaCat', detail: '53.8% to 73.6% sensitivity' },
  { id: 'carbon', name: 'Carbon', detail: 'about 61% lower operational carbon (simulated)' },
] as const;

export const WorkStages: React.FC = () => {
  const [utter, clipzilla, uncertacat, carbon] = stages;

  return (
    <section id="work" className="mx-auto max-w-[1280px] px-5 pt-4 pb-12 sm:px-8 sm:pb-16">
      <div className="mb-8 sm:mb-10">
        <h2 className="font-display text-[clamp(32px,3.8vw,64px)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
          Selected work
        </h2>

        <nav aria-label="Jump to project" className="mt-4 flex flex-wrap gap-2.5">
          {JUMP_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#stage-${item.id}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-1.5 font-display text-[14px] text-ink transition-colors hover:border-cobalt hover:text-cobalt"
            >
              <span className="font-semibold">{item.name}</span>
              <span className="text-slate">· {item.detail}</span>
            </a>
          ))}
        </nav>
      </div>

      <div className="space-y-10 sm:space-y-14">
        <UtterStage stage={utter} />
        <ClipzillaStage stage={clipzilla} />
        <UncertaCatStage stage={uncertacat} />
        <CarbonStage stage={carbon} />
      </div>
    </section>
  );
};
