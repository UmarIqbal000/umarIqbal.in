'use client';

import React, { useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { indexItems } from '@content/index-items';
import { IndexItem } from '@content/types';

export const IndexSection: React.FC = () => {
  const [activeItem, setActiveItem] = useState<IndexItem | null>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 260, damping: 28 });
  const springY = useSpring(pointerY, { stiffness: 260, damping: 28 });

  const handlePointerMove = (e: React.PointerEvent<HTMLUListElement>) => {
    pointerX.set(e.clientX + 24);
    pointerY.set(e.clientY - 90);
  };

  const handlePointerEnter = (item: IndexItem, e: React.PointerEvent<HTMLLIElement>) => {
    const x = e.clientX + 24;
    const y = e.clientY - 90;
    if (!activeItem) {
      pointerX.jump(x);
      pointerY.jump(y);
      springX.jump(x);
      springY.jump(y);
    } else {
      pointerX.set(x);
      pointerY.set(y);
    }
    setActiveItem(item);
  };

  const handleRowFocus = (item: IndexItem, el: HTMLAnchorElement) => {
    const rect = el.getBoundingClientRect();
    const x = Math.min(window.innerWidth - 300, rect.right - 280);
    const y = Math.max(80, rect.top - 40);
    if (!activeItem) {
      pointerX.jump(x);
      pointerY.jump(y);
      springX.jump(x);
      springY.jump(y);
    } else {
      pointerX.set(x);
      pointerY.set(y);
    }
    setActiveItem(item);
  };

  return (
    <section
      id="index"
      className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="mb-8 flex flex-col gap-2 sm:mb-12">
        <h2 className="font-display text-[clamp(32px,3.8vw,64px)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
          Index
        </h2>
        <p className="max-w-[60ch] text-[17px] text-slate">
          Everything else shipped or published, listed once.
        </p>
      </div>

      <ul
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setActiveItem(null)}
        className="divide-y divide-ink/12 border-y border-ink/12"
      >
        {indexItems.map((item) => (
          <li
            key={item.id}
            onPointerEnter={(e) => handlePointerEnter(item, e)}
            className="group relative grid min-h-[64px] grid-cols-1 items-start gap-2.5 py-4 transition-colors duration-150 hover:bg-white/60 md:grid-cols-[minmax(190px,1.4fr)_minmax(0,2.7fr)_96px_145px] md:items-center md:gap-4 md:px-3"
          >
            {/* Mobile Thumbnail + Title side-by-side */}
            <div className="flex items-center gap-3 md:contents">
              {item.previewImage && (
                <img
                  src={item.previewImage}
                  alt=""
                  width={120}
                  height={64}
                  loading="lazy"
                  className="h-12 w-20 shrink-0 rounded-lg border border-ink/10 object-cover md:hidden"
                />
              )}

              {/* Title (stretched-link covers entire row) */}
              <div>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onFocus={(e) => handleRowFocus(item, e.currentTarget)}
                  onBlur={() => setActiveItem(null)}
                  className="inline-flex items-center gap-1.5 font-display text-[19px] font-bold text-ink after:absolute after:inset-0 after:content-[''] hover:text-cobalt group-hover:text-cobalt"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>

            {/* Description (+ optional DOI line) */}
            <div>
              <p className="text-[16px] leading-snug text-slate">{item.line}</p>
              {item.doi && item.doiHref && (
                <p className="mt-1">
                  <a
                    href={item.doiHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 inline-flex min-h-[44px] items-center gap-1 font-display text-[14px] font-medium text-cobalt hover:underline"
                  >
                    <span>{item.doi}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </p>
              )}
            </div>

            {/* Year + Status: on one line on mobile, fixed columns on desktop */}
            <div className="flex items-center justify-between gap-4 font-display text-[14px] md:contents">
              <span className="whitespace-nowrap tabular-nums text-slate md:text-right">{item.year}</span>
              <span className="whitespace-nowrap font-medium text-ink md:text-right">{item.status}</span>
            </div>
          </li>
        ))}
      </ul>

      {/* Desktop floating preview */}
      {activeItem?.previewImage && (
        <motion.div
          aria-hidden="true"
          style={{ left: springX, top: springY }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none fixed z-40 hidden w-64 overflow-hidden rounded-2xl border border-ink/15 bg-white shadow-xl md:block"
        >
          <img
            src={activeItem.previewImage}
            alt=""
            width={256}
            height={188}
            loading="lazy"
            className="h-auto w-full object-cover"
          />
        </motion.div>
      )}
    </section>
  );
};
