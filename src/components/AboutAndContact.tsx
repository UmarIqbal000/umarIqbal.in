'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Pause, Play, X } from 'lucide-react';
import { credentialsList } from '@content/index-items';
import { siteMeta } from '@content/site';
import { CredentialItem } from '@content/types';

interface AgentMessage {
  agent: 'Antigravity' | 'Claude' | 'Codex' | 'Ollama';
  text: string;
}

const SCRIPTED_DIALOGUE: AgentMessage[] = [
  { agent: 'Antigravity', text: 'I rebuilt the hero. Can someone check the layout?' },
  { agent: 'Claude', text: 'Checking. The headline no longer jumps.' },
  { agent: 'Codex', text: 'Tests pass on mobile.' },
  { agent: 'Ollama', text: 'Running locally, on ordinary hardware.' },
];

const AGENT_META: Record<
  AgentMessage['agent'],
  { bg: string; ring: string; icon?: string; glyph?: string }
> = {
  Antigravity: { bg: 'bg-cobalt text-white', ring: 'ring-cobalt/35', glyph: 'AG' },
  Claude: { bg: 'bg-ink text-white', ring: 'ring-ink/30', icon: '/icons/tools/claude.svg' },
  Codex: { bg: 'bg-slate text-white', ring: 'ring-slate/35', glyph: '>_'},
  Ollama: { bg: 'bg-ink/85 text-white', ring: 'ring-ink/25', icon: '/icons/tools/ollama.svg' },
};

const ABOUT_HIGHLIGHTS = [
  { value: '50+', label: 'Client web projects delivered through Umar Iqbal Store' },
  { value: '3,510', label: 'SimPy carbon-aware LLM scheduling simulation runs' },
  { value: '5,179', label: 'Curated retinal fundus scans in UncertaCat' },
  { value: '18', label: 'Google Cloud skill badges earned' },
];

const ISSUER_ORDER = [
  'HarvardX',
  'Google Cloud',
  'Amazon Web Services',
  'Red Hat',
  'Cisco',
  'Aspire Institute',
];

const AgentChatDemo: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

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

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || tabHidden || paused || !inView) return;

    const timer = window.setTimeout(
      () => {
        if (!isTyping) {
          setIsTyping(true);
        } else {
          setIsTyping(false);
          setActiveIdx((prev) => (prev + 1) % SCRIPTED_DIALOGUE.length);
        }
      },
      isTyping ? 750 : 2600
    );

    return () => window.clearTimeout(timer);
  }, [reducedMotion, tabHidden, paused, inView, isTyping, activeIdx]);

  const currentMsg = SCRIPTED_DIALOGUE[activeIdx];
  const nextAgent = SCRIPTED_DIALOGUE[(activeIdx + 1) % SCRIPTED_DIALOGUE.length].agent;
  const speakingAgent = isTyping ? nextAgent : currentMsg.agent;

  return (
    <div
      ref={containerRef}
      aria-label="Agent collaboration demo"
      className="rounded-[20px] border border-ink/12 bg-mist/60 p-4 sm:p-5"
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

      {/* Speech Bubble */}
      <div className="mt-4 flex min-h-[72px] items-center justify-center">
        <div
          aria-live="polite"
          className="w-full rounded-2xl border border-ink/10 bg-white px-4 py-3 text-center shadow-sm transition-all duration-300"
        >
          {isTyping ? (
            <div className="inline-flex items-center justify-center gap-1.5 font-display text-[13px] text-slate">
              <span className="font-semibold text-ink">{nextAgent}</span>
              <span className="inline-flex gap-1" aria-label="typing">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cobalt" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cobalt [animation-delay:150ms]" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cobalt [animation-delay:300ms]" />
              </span>
            </div>
          ) : (
            <p className="text-[14px] leading-snug text-ink">
              <span className="mr-1.5 font-display font-bold text-cobalt">
                {currentMsg.agent}:
              </span>
              <span className="text-slate">{currentMsg.text}</span>
            </p>
          )}
        </div>
      </div>

      {/* Moving & Talking Agent Logos */}
      <div className="mt-5 grid grid-cols-4 gap-2 pt-1">
        {SCRIPTED_DIALOGUE.map((item, i) => {
          const meta = AGENT_META[item.agent];
          const isSpeaking = speakingAgent === item.agent;
          const floatDelay = `${i * 0.45}s`;
          return (
            <div
              key={item.agent}
              className="flex flex-col items-center gap-2 text-center"
            >
              <div
                style={
                  reducedMotion || paused || tabHidden || !inView
                    ? undefined
                    : { animationDelay: floatDelay }
                }
                className={`relative flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300 ${
                  meta.bg
                } ${
                  isSpeaking
                    ? `-translate-y-1.5 scale-110 ring-4 ${meta.ring}`
                    : 'opacity-70'
                } ${
                  !reducedMotion && !paused && !tabHidden && inView
                    ? 'animate-agent-float'
                    : ''
                }`}
              >
                {meta.icon ? (
                  <img
                    src={meta.icon}
                    alt=""
                    width={22}
                    height={22}
                    className="h-5 w-5 brightness-0 invert"
                  />
                ) : (
                  <span className="font-display text-[13px] font-bold tracking-tight">
                    {meta.glyph}
                  </span>
                )}
              </div>
              <span
                className={`font-display text-[12px] transition-colors ${
                  isSpeaking ? 'font-bold text-ink' : 'font-medium text-slate'
                }`}
              >
                {item.agent}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const AboutAndContact: React.FC = () => {
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [zoomedCert, setZoomedCert] = useState<CredentialItem | null>(null);
  const [copied, setCopied] = useState(false);

  const openModalBtnRef = useRef<HTMLButtonElement>(null);
  const closeModalBtnRef = useRef<HTMLButtonElement>(null);
  const modalPanelRef = useRef<HTMLDivElement>(null);

  const groupedCredentials = useMemo(() => {
    const groups = new Map<string, CredentialItem[]>();
    for (const issuer of ISSUER_ORDER) {
      groups.set(issuer, []);
    }
    for (const item of credentialsList) {
      const list = groups.get(item.issuer) ?? [];
      list.push(item);
      groups.set(item.issuer, list);
    }
    return Array.from(groups.entries()).filter(([, items]) => items.length > 0);
  }, []);

  useEffect(() => {
    if (!certModalOpen) return;
    document.body.style.overflow = 'hidden';
    closeModalBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomedCert) {
          setZoomedCert(null);
          return;
        }
        setCertModalOpen(false);
        openModalBtnRef.current?.focus();
        return;
      }

      if (e.key === 'Tab' && modalPanelRef.current) {
        const focusables = modalPanelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certModalOpen, zoomedCert]);

  const closeModal = () => {
    setZoomedCert(null);
    setCertModalOpen(false);
    openModalBtnRef.current?.focus();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteMeta.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${siteMeta.email}`;
    }
  };

  return (
    <>
      {/* About & Credentials */}
      <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 sm:py-36">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(32px,3.8vw,64px)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
              About
            </h2>

            <div className="mt-6 max-w-[62ch] space-y-5 text-[clamp(17px,1.1vw+14px,19px)] leading-relaxed text-ink">
              {siteMeta.about.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-ink/12 pt-6">
              <h3 className="font-display text-[20px] font-bold text-ink">
                Tools in use
              </h3>
              <p className="mt-2 max-w-[62ch] text-[17px] leading-relaxed text-slate">
                {siteMeta.toolsNarrative}
              </p>
            </div>

            {/* Education & By the numbers to balance left/right columns */}
            <div className="mt-8 border-t border-ink/12 pt-6">
              <h3 className="font-display text-[20px] font-bold text-ink">
                Education and numbers
              </h3>
              <p className="mt-1.5 text-[16px] text-slate">
                {siteMeta.university}: {siteMeta.degree}.
              </p>

              <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ABOUT_HIGHLIGHTS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-ink/10 bg-white p-4"
                  >
                    <dt className="font-display text-[26px] font-bold leading-tight text-ink">
                      {stat.value}
                    </dt>
                    <dd className="mt-1 text-[14px] leading-snug text-slate">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[24px] border border-ink/10 bg-white p-6 sm:p-8">
              <h3 className="font-display text-[24px] font-bold text-ink">
                Credentials
              </h3>

              <ul className="mt-5 divide-y divide-ink/10">
                {credentialsList.map((cred) => (
                  <li key={cred.title} className="py-3.5">
                    <p className="font-display text-[16px] font-semibold text-ink">
                      {cred.title}
                    </p>
                    <p className="mt-0.5 text-[14px] text-slate">
                      {cred.issuer}: {cred.detail}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <button
                  ref={openModalBtnRef}
                  type="button"
                  onClick={() => setCertModalOpen(true)}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-ink/20 bg-mist px-5 font-display text-[15px] font-semibold text-ink transition-colors hover:border-ink/40"
                >
                  All certificates
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer
        id="contact"
        className="border-t border-ink/12 bg-white py-14 sm:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="max-w-[18ch] font-display text-[clamp(32px,4.5vw,64px)] font-bold leading-[1.02] tracking-[-0.025em] text-ink">
                {siteMeta.contactHeading}
              </h2>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${siteMeta.email}`}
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
                      <span>Email copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-ink/10 pt-8">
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

              <p className="mt-6 text-[14px] text-slate">
                {siteMeta.name}, {siteMeta.degree}
              </p>
            </div>

            <div className="lg:col-span-5">
              <AgentChatDemo />
            </div>
          </div>
        </div>
      </footer>

      {/* On-demand Certificates Modal */}
      {certModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Certificates gallery"
          className="fixed inset-0 z-[120] overflow-y-auto bg-ink/70 p-4 sm:p-8"
          onClick={closeModal}
        >
          <div
            ref={modalPanelRef}
            className="mx-auto max-w-4xl rounded-[24px] bg-white p-5 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-ink/10 pb-4">
              <div>
                <h3 className="font-display text-2xl font-bold text-ink">
                  All certificates
                </h3>
                <p className="mt-1 text-[14px] text-slate">
                  Grouped by issuer. Click any available thumbnail to inspect it larger.
                </p>
              </div>
              <button
                ref={closeModalBtnRef}
                type="button"
                aria-label="Close certificates"
                onClick={closeModal}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-ink/15 text-ink hover:border-ink/35"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {zoomedCert && zoomedCert.image ? (
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setZoomedCert(null)}
                  className="mb-4 inline-flex min-h-[40px] items-center rounded-full border border-ink/20 bg-mist px-4 font-display text-[14px] font-semibold text-ink hover:border-ink/40"
                >
                  Back to all certificates
                </button>
                <div className="overflow-hidden rounded-2xl border border-ink/15 bg-mist/40">
                  <img
                    src={zoomedCert.image}
                    alt={zoomedCert.title}
                    width={1200}
                    height={900}
                    className="h-auto w-full object-contain"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="font-display text-[16px] font-semibold text-ink">
                    {zoomedCert.title} ({zoomedCert.issuer}{zoomedCert.date ? `, ${zoomedCert.date}` : ''})
                  </p>
                  {zoomedCert.verifyHref && (
                    <a
                      href={zoomedCert.verifyHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-display text-[14px] font-semibold text-cobalt hover:underline"
                    >
                      <span>Verify</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-8">
                {groupedCredentials.map(([issuer, items]) => (
                  <section key={issuer} aria-label={issuer}>
                    <h4 className="border-b border-ink/10 pb-2 font-display text-[17px] font-bold text-ink">
                      {issuer}
                    </h4>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {items.map((c) => (
                        <article
                          key={c.title}
                          className="flex flex-col justify-between overflow-hidden rounded-2xl border border-ink/10 bg-mist/40 p-4"
                        >
                          <div>
                            {c.image && (
                              <button
                                type="button"
                                onClick={() => setZoomedCert(c)}
                                className="mb-3 block w-full overflow-hidden rounded-xl border border-ink/10 bg-white text-left transition-opacity hover:opacity-95"
                                aria-label={`View larger image for ${c.title}`}
                              >
                                <img
                                  src={c.image}
                                  alt={c.title}
                                  width={600}
                                  height={460}
                                  loading="lazy"
                                  className="aspect-[16/11] w-full object-cover"
                                />
                              </button>
                            )}
                            <p className="font-display text-[15px] font-semibold text-ink">
                              {c.title}
                            </p>
                            <p className="mt-1 text-[13px] text-slate">
                              {c.issuer}
                              {c.date ? ` · ${c.date}` : ''}
                            </p>
                            <p className="mt-1.5 text-[14px] leading-snug text-slate">
                              {c.detail}
                            </p>
                          </div>

                          {c.verifyHref && (
                            <div className="mt-3 pt-2">
                              <a
                                href={c.verifyHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-display text-[13px] font-semibold text-cobalt hover:underline"
                              >
                                <span>Verification link</span>
                                <ArrowUpRight size={13} aria-hidden="true" />
                              </a>
                            </div>
                          )}
                        </article>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
