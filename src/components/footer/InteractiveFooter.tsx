'use client';

import React, { useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Pause, Play } from 'lucide-react';
import { CHARACTER_NAMES, CharacterId, TOOLS_LINE } from '@content/footer-script';
import { siteMeta } from '@content/site';
import { PixelCharacterSvg } from './PixelCharacters';
import { useFooterStage } from './useFooterStage';

const CHARACTER_ORDER: CharacterId[] = ['planner', 'coder', 'tester', 'runner'];

export const InteractiveFooter: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const footerRef = useRef<HTMLElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const emailBtnRef = useRef<HTMLAnchorElement>(null);

  const {
    snapshot,
    paused,
    setPaused,
    reducedMotion,
    isMobile,
    charSize,
    activeSpeakerId,
    activeScriptText,
    cardLineText,
    triggerJumpAndLine,
    triggerCelebration,
    setEmailHover,
    setCharacterHover,
    handlePointerDown,
  } = useFooterStage({ footerRef, dividerRef, cardRef, emailBtnRef });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteMeta.email);
      setCopied(true);
      triggerCelebration();
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${siteMeta.email}`;
    }
  };

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="relative overflow-x-clip border-t border-ink/12 bg-white py-14 sm:py-24"
    >
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Column: Contact CTA, Buttons, Socials */}
          <div className="lg:col-span-7">
            <h2 className="relative z-20 max-w-[18ch] font-display text-[clamp(32px,4.5vw,64px)] font-bold leading-[1.02] tracking-[-0.025em] text-ink">
              {siteMeta.contactHeading}
            </h2>

            <div className="relative z-20 mt-8 flex flex-wrap items-center gap-3">
              <a
                ref={emailBtnRef}
                href={`mailto:${siteMeta.email}`}
                onMouseEnter={() => setEmailHover(true)}
                onMouseLeave={() => setEmailHover(false)}
                onFocus={() => setEmailHover(true)}
                onBlur={() => setEmailHover(false)}
                className="inline-flex min-h-[48px] items-center rounded-full bg-cobalt px-7 font-display text-[15px] font-semibold text-white transition-opacity hover:opacity-95"
              >
                Email me
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-ink/20 bg-white px-6 font-display text-[15px] font-semibold text-ink transition-colors hover:border-ink/40"
              >
                {copied ? (
                  <>
                    <Check size={16} aria-hidden="true" className="text-cobalt" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            {/* Extra top margin reserves room above the divider line for characters */}
            <div
              ref={dividerRef}
              className="relative z-20 mt-20 flex flex-wrap items-center gap-4 border-t border-ink/10 pt-8 sm:mt-24"
            >
              {siteMeta.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 font-display text-[15px] font-medium text-ink hover:text-cobalt"
                >
                  <span>{s.label}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ))}
            </div>

            <p className="relative z-20 mt-6 text-[14px] text-slate">
              {siteMeta.name}, {siteMeta.degree}
            </p>
          </div>

          {/* Right Column: Local agent handoff card */}
          <div className="lg:col-span-5">
            <div
              ref={cardRef}
              aria-label="Local agent handoff"
              className="relative z-20 mt-10 rounded-[20px] border border-ink/12 bg-mist/60 p-4 sm:p-5 lg:mt-6"
            >
              <div className="flex items-center justify-between border-b border-ink/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="font-display text-[13px] font-semibold text-ink">
                    Local agent handoff
                  </span>
                  <span className="rounded-full border border-ink/15 bg-white px-2.5 py-0.5 font-display text-[11px] font-medium text-slate">
                    Scripted demo
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-pressed={paused}
                  aria-label={paused ? 'Play agent demo' : 'Pause agent demo'}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:border-ink/35"
                >
                  {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
                </button>
              </div>

              <div className="mt-4 min-h-[56px] rounded-2xl border border-ink/10 bg-white px-4 py-3">
                <p className="font-display text-[14px] leading-snug text-ink">
                  {cardLineText}
                </p>
              </div>

              <p className="mt-3 text-[13px] text-slate">{TOOLS_LINE}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Pixel Character Stage (never blocks clicks on links/buttons) */}
      <div
        aria-label="Interactive pixel characters"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        {CHARACTER_ORDER.map((id) => {
          const c = snapshot[id];
          const bubble =
            c.bubbleText ?? (activeSpeakerId === id ? activeScriptText : null);

          const translateX = c.x;
          const translateY = c.y - charSize + c.breathY;

          return (
            <div
              key={id}
              style={{
                transform: `translate3d(${translateX}px, ${translateY}px, 0)`,
                willChange: 'transform',
              }}
              className="pointer-events-none absolute top-0 left-0"
            >
              {/* Speech bubble (not announced to screen readers) */}
              {bubble && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-9 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-ink/15 bg-white px-2.5 py-1 font-display text-[11px] font-semibold text-ink shadow-sm"
                >
                  {bubble}
                </div>
              )}

              <button
                type="button"
                aria-label={`${CHARACTER_NAMES[id]} pixel character. Press Enter to jump.`}
                onPointerDown={(e) => handlePointerDown(id, e)}
                onMouseEnter={() => setCharacterHover(id, true)}
                onMouseLeave={() => setCharacterHover(id, false)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    triggerJumpAndLine(id);
                  }
                }}
                style={{
                  transform: `scale(${c.scaleX}, ${c.scaleY})`,
                  transformOrigin: 'bottom center',
                  touchAction: 'pan-y',
                }}
                className="pointer-events-auto block cursor-grab rounded-xl p-0.5 transition-opacity focus-visible:outline-2 focus-visible:outline-cobalt active:cursor-grabbing"
              >
                <PixelCharacterSvg
                  id={id}
                  lookX={c.lookX}
                  lookY={c.lookY}
                  blinking={reducedMotion ? false : c.blinking}
                  waving={reducedMotion ? false : c.waving}
                  facing={c.facing}
                  compact={isMobile}
                />
              </button>
            </div>
          );
        })}
      </div>
    </footer>
  );
};
