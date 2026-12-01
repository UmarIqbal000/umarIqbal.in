'use client';

import React, { useEffect, useState } from 'react';
import { siteMeta } from '@content/site';

const FULL_DRAFT = 'I build AI that runs in the cloud, no wait, on ordinary hardware, and I show the numbers.';
const PREFIX = 'I build AI that runs ';
const CORRECTION = 'in the cloud, no wait, ';

export const Hero: React.FC = () => {
  const [phase, setPhase] = useState<'idle' | 'typing' | 'strike' | 'done'>('done');
  const [charIndex, setCharIndex] = useState(FULL_DRAFT.length);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = sessionStorage.getItem('umar_hero_dictation_seen') === '1';
    if (reduced || seen) {
      setPhase('done');
      return;
    }

    sessionStorage.setItem('umar_hero_dictation_seen', '1');
    setPhase('typing');
    setCharIndex(0);

    const finishNow = () => {
      setPhase('done');
    };

    window.addEventListener('keydown', finishNow, { once: true });
    window.addEventListener('pointerdown', finishNow, { once: true });
    window.addEventListener('scroll', finishNow, { once: true, passive: true });

    let idx = 0;
    const typeInterval = window.setInterval(() => {
      idx += 3;
      if (idx >= FULL_DRAFT.length) {
        setCharIndex(FULL_DRAFT.length);
        window.clearInterval(typeInterval);
        setPhase('strike');
        window.setTimeout(() => {
          setPhase('done');
        }, 550);
      } else {
        setCharIndex(idx);
      }
    }, 40);

    const hardCap = window.setTimeout(() => {
      window.clearInterval(typeInterval);
      setPhase('done');
    }, 2350);

    return () => {
      window.clearInterval(typeInterval);
      window.clearTimeout(hardCap);
      window.removeEventListener('keydown', finishNow);
      window.removeEventListener('pointerdown', finishNow);
      window.removeEventListener('scroll', finishNow);
    };
  }, []);

  const typedPrefix = FULL_DRAFT.slice(0, Math.min(charIndex, PREFIX.length));
  const typedCorrection =
    charIndex > PREFIX.length
      ? FULL_DRAFT.slice(PREFIX.length, Math.min(charIndex, PREFIX.length + CORRECTION.length))
      : '';
  const typedSuffix =
    charIndex > PREFIX.length + CORRECTION.length
      ? FULL_DRAFT.slice(PREFIX.length + CORRECTION.length, charIndex)
      : '';

  const showOverlay = phase === 'typing' || phase === 'strike';

  return (
    <section className="mx-auto max-w-[1280px] px-5 pt-6 pb-10 sm:px-8 sm:pt-10 sm:pb-12">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left 8 Columns */}
        <div className="lg:col-span-8">
          <div className="relative pb-10 sm:pb-12">
            <h1
              className={`font-display text-[clamp(40px,5.1vw,82px)] font-bold leading-[0.98] tracking-[-0.03em] text-ink ${
                showOverlay ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {siteMeta.hero.finalSentence}
              <span
                aria-hidden="true"
                className="ml-1.5 inline-block h-[0.78em] w-[0.08em] translate-y-[0.06em] bg-cobalt"
              />
            </h1>

            {showOverlay && (
              <div
                aria-hidden="true"
                className="absolute inset-0 font-display text-[clamp(40px,5.1vw,82px)] font-bold leading-[0.98] tracking-[-0.03em] text-ink"
              >
                <span>{typedPrefix}</span>
                {typedCorrection && (
                  <span
                    className={`inline-block transition-all duration-300 ${
                      phase === 'strike' ? 'text-slate line-through' : 'text-slate'
                    }`}
                  >
                    {typedCorrection}
                  </span>
                )}
                <span>{typedSuffix}</span>
                <span className="ml-1.5 inline-block h-[0.78em] w-[0.08em] translate-y-[0.06em] bg-cobalt" />
              </div>
            )}
          </div>

          <p className="mt-2 max-w-[60ch] text-[clamp(17px,1.15vw+14px,19px)] leading-relaxed text-slate">
            {siteMeta.hero.contextLine}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-cobalt px-7 font-display text-[15px] font-semibold text-white transition-transform duration-150 hover:opacity-95 active:scale-[0.98]"
            >
              See the work
            </a>
            <a
              href={`mailto:${siteMeta.email}`}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-ink/20 bg-white px-6 font-display text-[15px] font-medium text-ink transition-colors duration-150 hover:border-ink/40"
            >
              Email me
            </a>
          </div>
        </div>

        {/* Right 4 Columns: Portrait */}
        <div className="lg:col-span-4">
          <div className="overflow-hidden rounded-[24px] border border-ink/10 bg-white">
            <img
              src={siteMeta.portrait.src}
              srcSet="/images/portrait-sm.webp 560w, /images/portrait.webp 900w"
              sizes="(max-width: 1024px) 100vw, 400px"
              alt={siteMeta.portrait.alt}
              width={siteMeta.portrait.width}
              height={siteMeta.portrait.height}
              fetchPriority="high"
              className="aspect-[16/10] w-full object-cover object-[50%_22%] lg:aspect-[4/5]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
