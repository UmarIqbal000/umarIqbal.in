'use client';

import React, { useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { CharacterId } from '@content/footer-script';
import { siteMeta } from '@content/site';
import { AmbientGradient } from '@/components/AmbientGradient';
import { PixelCharacterSvg } from './PixelCharacters';
import { useFooterStage } from './useFooterStage';

const CHARACTER_ORDER: CharacterId[] = ['planner', 'coder', 'tester', 'runner'];

export const InteractiveFooter: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const footerRef = useRef<HTMLElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const emailBtnRef = useRef<HTMLAnchorElement>(null);

  const {
    isMobile,
    activeSpeakerId,
    activeScriptText,
    triggerCelebration,
    setEmailHover,
    setCharRef,
    setScaleRef,
    setBubbleRef,
  } = useFooterStage({ footerRef, dividerRef, emailBtnRef });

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
      className="relative isolate overflow-hidden rounded-t-[24px] border-t border-ink/12 bg-white py-14 sm:rounded-t-[32px] sm:py-24"
    >
      <AmbientGradient variant="footer" className="absolute inset-0 -z-10" />
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <div>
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

          {/* Extra top margin reserves room above the divider line for characters and 14px bubbles */}
          <div
            ref={dividerRef}
            className="relative z-20 mt-28 flex flex-wrap items-center gap-4 border-t border-ink/10 pt-8 sm:mt-32"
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
      </div>

      {/* Decorative Pixel Character Stage (unclickable, animated via refs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden select-none"
      >
        {CHARACTER_ORDER.map((id) => {
          const bubble = activeSpeakerId === id ? activeScriptText : null;

          return (
            <div
              key={id}
              ref={setCharRef(id)}
              style={{ willChange: 'transform' }}
              className="pointer-events-none absolute top-0 left-0"
            >
              {bubble && (
                <div
                  ref={setBubbleRef(id)}
                  className="pointer-events-none absolute -top-10 left-0 z-30 whitespace-nowrap rounded-full border border-ink/15 bg-white px-3 py-1 font-display text-[14px] font-semibold text-ink shadow-sm"
                >
                  {bubble}
                </div>
              )}

              <div
                ref={setScaleRef(id)}
                style={{ transformOrigin: 'bottom center' }}
                className="pointer-events-none p-0.5"
              >
                <PixelCharacterSvg id={id} compact={isMobile} />
              </div>
            </div>
          );
        })}
      </div>
    </footer>
  );
};
