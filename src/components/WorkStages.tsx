'use client';

import React from 'react';
import { stages } from '@content/stages';
import { StageLazyShell } from './stages/StageLazyShell';
import { UtterStage } from './stages/UtterStage';
import { ClipzillaStage } from './stages/ClipzillaStage';
import { UncertaCatStage } from './stages/UncertaCatStage';
import { CarbonStage } from './stages/CarbonStage';

export const WorkStages: React.FC = () => {
  const [utter, clipzilla, uncertacat, carbon] = stages;

  return (
    <section id="work" className="mx-auto max-w-[1280px] px-5 pt-4 pb-20 sm:px-8 sm:pb-36">
      <div className="mb-8 sm:mb-10">
        <h2 className="font-display text-[clamp(32px,3.8vw,64px)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
          Selected work
        </h2>
      </div>

      <div className="space-y-10 sm:space-y-14">
        <UtterStage stage={utter} />

        <StageLazyShell minHeight="420px">
          <ClipzillaStage stage={clipzilla} />
        </StageLazyShell>

        <StageLazyShell minHeight="380px">
          <UncertaCatStage stage={uncertacat} />
        </StageLazyShell>

        <StageLazyShell minHeight="420px">
          <CarbonStage stage={carbon} />
        </StageLazyShell>
      </div>
    </section>
  );
};
