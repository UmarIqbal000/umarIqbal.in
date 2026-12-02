'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { siteMeta } from '@content/site';

const CYCLING_WORDS = ['ordinary', 'everyday', 'modest', 'affordable', 'low-end', '8 GB'] as const;
const LONGEST_WORD = 'affordable';

interface SlideItem {
  src: string;
  srcSet?: string;
  alt: string;
  isAi: boolean;
}

const SLIDES: SlideItem[] = [
  {
    src: siteMeta.portrait.src,
    srcSet: '/images/portrait-sm.webp 560w, /images/portrait.webp 900w',
    alt: siteMeta.portrait.alt,
    isAi: false,
  },
  { src: '/slides/slide-01.webp', alt: 'AI-generated front-facing studio portrait of Umar Iqbal in a dark navy sweater', isAi: true },
  { src: '/slides/slide-02.webp', alt: 'AI-generated three-quarter studio portrait of Umar Iqbal', isAi: true },
  { src: '/slides/slide-03.webp', alt: 'AI-generated studio portrait of Umar Iqbal with arms crossed', isAi: true },
  { src: '/slides/slide-04.webp', alt: 'AI-generated studio portrait of Umar Iqbal seated on a wooden chair', isAi: true },
  { src: '/slides/slide-05.webp', alt: 'AI-generated studio portrait of Umar Iqbal working on a laptop', isAi: true },
  { src: '/slides/slide-06.webp', alt: 'AI-generated studio portrait of Umar Iqbal thinking with hand on chin', isAi: true },
  { src: '/slides/slide-07.webp', alt: 'AI-generated studio portrait of Umar Iqbal explaining with a hand gesture', isAi: true },
  { src: '/slides/slide-08.webp', alt: 'AI-generated studio portrait of Umar Iqbal writing in a notebook', isAi: true },
  { src: '/slides/slide-09.webp', alt: 'AI-generated studio portrait of Umar Iqbal standing relaxed', isAi: true },
  { src: '/slides/slide-10.webp', alt: 'AI-generated studio portrait of Umar Iqbal with a candid smile', isAi: true },
];

export const Hero: React.FC = () => {
  // Changing word state
  const [, setWordIdx] = useState(0);
  const [displayedWord, setDisplayedWord] = useState<string>(CYCLING_WORDS[0]);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const wordIdxRef = useRef(0);

  // Slideshow state
  const [slideIdx, setSlideIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [userPaused, setUserPaused] = useState(false);
  const [hoverOrFocusPaused, setHoverOrFocusPaused] = useState(false);
  const preloadedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMq);

    const onVis = () => setTabHidden(document.visibilityState === 'hidden');
    document.addEventListener('visibilitychange', onVis);

    return () => {
      mq.removeEventListener('change', onMq);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  // Type & delete cycling word effect
  useEffect(() => {
    if (reducedMotion || tabHidden) {
      if (reducedMotion) {
        wordIdxRef.current = 0;
        setWordIdx(0);
        setDisplayedWord(CYCLING_WORDS[0]);
      }
      return;
    }

    let cancelled = false;
    let timer: number | undefined;
    let currentWordIdx = wordIdxRef.current;
    let charCount = CYCLING_WORDS[currentWordIdx].length;
    setDisplayedWord(CYCLING_WORDS[currentWordIdx]);
    let phase: 'hold' | 'deleting' | 'typing' = 'hold';

    const step = () => {
      if (cancelled) return;
      const target = CYCLING_WORDS[currentWordIdx];

      if (phase === 'hold') {
        phase = 'deleting';
        timer = window.setTimeout(step, 2000);
        return;
      }

      if (phase === 'deleting') {
        if (charCount > 0) {
          charCount -= 1;
          setDisplayedWord(target.slice(0, charCount));
          timer = window.setTimeout(step, 45);
        } else {
          currentWordIdx = (currentWordIdx + 1) % CYCLING_WORDS.length;
          wordIdxRef.current = currentWordIdx;
          setWordIdx(currentWordIdx);
          phase = 'typing';
          timer = window.setTimeout(step, 180);
        }
        return;
      }

      // typing
      if (charCount < target.length) {
        charCount += 1;
        setDisplayedWord(target.slice(0, charCount));
        timer = window.setTimeout(step, 70);
      } else {
        phase = 'hold';
        timer = window.setTimeout(step, 2000);
      }
    };

    timer = window.setTimeout(step, 2000);

    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
    };
  }, [reducedMotion, tabHidden]);

  // Compute next ping-pong index
  const getNextIndex = useCallback((idx: number, dir: 1 | -1): { next: number; nextDir: 1 | -1 } => {
    if (idx === SLIDES.length - 1 && dir === 1) {
      return { next: SLIDES.length - 2, nextDir: -1 };
    }
    if (idx === 0 && dir === -1) {
      return { next: 1, nextDir: 1 };
    }
    return { next: idx + dir, nextDir: dir };
  }, []);

  const nextInfo = useMemo(() => getNextIndex(slideIdx, direction), [slideIdx, direction, getNextIndex]);

  // Preload only the next image
  useEffect(() => {
    const nextSrc = SLIDES[nextInfo.next]?.src;
    if (!nextSrc || preloadedRef.current.has(nextSrc)) return;
    const img = new window.Image();
    img.src = nextSrc;
    preloadedRef.current.add(nextSrc);
  }, [nextInfo.next]);

  // Auto-advance slideshow
  const isSlideshowPaused = reducedMotion || tabHidden || userPaused || hoverOrFocusPaused;

  useEffect(() => {
    if (isSlideshowPaused) return;
    const id = window.setTimeout(() => {
      const { next, nextDir } = getNextIndex(slideIdx, direction);
      setSlideIdx(next);
      setDirection(nextDir);
    }, 4000);
    return () => window.clearTimeout(id);
  }, [isSlideshowPaused, slideIdx, direction, getNextIndex]);

  const activeSlide = SLIDES[slideIdx];

  return (
    <section className="mx-auto max-w-[1280px] px-5 pt-6 pb-8 sm:px-8 sm:pt-10 sm:pb-10">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left 8 Columns */}
        <div className="lg:col-span-8">
          <h1 className="font-display text-[clamp(36px,5.1vw,80px)] font-bold leading-[1.02] tracking-[-0.03em] text-ink">
            <span className="sr-only">{siteMeta.hero.finalSentence}</span>
            <span aria-hidden="true">
              I build AI that runs on{' '}
              <span className="inline-grid align-baseline text-cobalt">
                <span className="invisible col-start-1 row-start-1 select-none whitespace-nowrap pr-[0.14em]">
                  {LONGEST_WORD}
                </span>
                <span className="col-start-1 row-start-1 whitespace-nowrap">
                  {displayedWord}
                  <span className="ml-[0.06em] inline-block h-[0.76em] w-[0.08em] translate-y-[0.06em] bg-cobalt" />
                </span>
              </span>{' '}
              hardware, and I show the numbers.
            </span>
          </h1>

          <p className="mt-5 max-w-[60ch] text-[clamp(17px,1.15vw+14px,19px)] leading-relaxed text-slate">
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

        {/* Right 4 Columns: Portrait Slideshow */}
        <div className="lg:col-span-4">
          <div
            onMouseEnter={() => setHoverOrFocusPaused(true)}
            onMouseLeave={() => setHoverOrFocusPaused(false)}
            onFocus={() => setHoverOrFocusPaused(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setHoverOrFocusPaused(false);
              }
            }}
            className="mx-auto max-w-[400px] lg:max-w-none"
          >
            <div
              className={`relative aspect-[4/5] w-full overflow-hidden rounded-[24px] border transition-[background-color,border-color] duration-700 ${
                activeSlide.isAi
                  ? 'border-transparent bg-mist'
                  : 'border-ink/10 bg-white'
              }`}
            >
              {SLIDES.map((slide, idx) => {
                const isActive = idx === slideIdx;
                // Only render current slide and adjacent slides in DOM to stay light
                const isNear = Math.abs(idx - slideIdx) <= 1 || idx === 0;
                if (!isNear) return null;
                return (
                  <img
                    key={slide.src}
                    src={slide.src}
                    srcSet={slide.srcSet}
                    sizes="(max-width: 1024px) 100vw, 400px"
                    alt={slide.alt}
                    width={960}
                    height={1200}
                    fetchPriority={idx === 0 ? 'high' : 'auto'}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 h-full w-full transition-all duration-700 ease-out ${
                      slide.isAi ? 'object-contain' : 'object-cover object-[50%_22%]'
                    } ${isActive ? 'scale-100 opacity-100' : 'scale-[1.015] opacity-0 pointer-events-none'}`}
                  />
                );
              })}

              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-pressed={userPaused}
                aria-label={userPaused ? 'Play portrait slideshow' : 'Pause portrait slideshow'}
                className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-white/85 text-ink backdrop-blur-sm transition-colors hover:bg-white"
              >
                {userPaused ? (
                  <Play size={15} aria-hidden="true" />
                ) : (
                  <Pause size={15} aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="mt-2 flex h-6 items-center justify-between px-1 font-display text-[13px] text-slate">
              <span>{activeSlide.isAi ? 'AI-generated portrait' : ''}</span>
              <span className="tabular-nums text-[12px] text-slate/80">
                {slideIdx + 1} / {SLIDES.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
