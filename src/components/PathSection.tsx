'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { pathItems } from '@content/path';

export const PathSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visibleItems = showAll ? pathItems : pathItems.slice(0, 6);

  return (
    <section id="path" className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-8 sm:mb-12">
        <h2 className="font-display text-[clamp(32px,3.8vw,64px)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
          Path
        </h2>
      </div>

      <div className="divide-y divide-ink/12 border-y border-ink/12">
        {visibleItems.map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpandedId(isOpen ? null : item.id)}
                className="grid min-h-[56px] w-full grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 py-4 text-left transition-colors duration-150 hover:bg-white/60 md:grid-cols-12 md:gap-4 md:px-3"
              >
                <div className="flex flex-col gap-1 md:contents">
                  <span className="font-display text-[15px] text-slate md:col-span-3">
                    {item.dates}
                  </span>
                  <span className="font-display text-[18px] font-semibold text-ink md:col-span-4">
                    {item.role}
                  </span>
                  <span className="text-[16px] text-slate md:col-span-4">
                    {item.org}
                  </span>
                </div>
                <span className="flex justify-end text-slate md:col-span-1">
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${isOpen ? 'rotate-180 text-cobalt' : ''}`}
                  />
                </span>
              </button>

              {isOpen && (
                <div className="pb-4 md:grid md:grid-cols-12 md:px-3">
                  <p className="text-[16px] leading-relaxed text-slate md:col-span-8 md:col-start-4">
                    {item.detail}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6">
        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="inline-flex min-h-[44px] items-center rounded-full border border-ink/20 bg-white px-6 font-display text-[15px] font-semibold text-ink transition-colors hover:border-ink/40"
        >
          {showAll ? 'Show fewer' : `Show all (${pathItems.length})`}
        </button>
      </div>
    </section>
  );
};
