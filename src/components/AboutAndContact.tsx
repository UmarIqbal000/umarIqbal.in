'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { credentialsList } from '@content/index-items';
import { siteMeta } from '@content/site';
import { CredentialItem } from '@content/types';
import { ToolMarquee } from './ToolMarquee';
import { InteractiveFooter } from './footer/InteractiveFooter';

const WORK_PRINCIPLES = [
  {
    title: 'Measure first',
    detail: 'Every model ships with its baseline, dataset split, and failure mode visible on screen.',
  },
  {
    title: 'Local by default',
    detail: 'Prefer on-device inference (Whisper, Ollama, int8 CTranslate2) over unnecessary cloud round trips.',
  },
  {
    title: 'End-to-end delivery',
    detail: 'Pair the training notebook with the desktop app, API, or web interface needed to actually use it.',
  },
  {
    title: 'Currently',
    detail: 'B.Tech CSE (Data Science and Big Data Analytics) at IILM University, open to applied ML research and engineering roles.',
  },
];

const ISSUER_ORDER = [
  'HarvardX',
  'Google Cloud',
  'Amazon Web Services',
  'Red Hat',
  'Cisco',
  'Aspire Institute',
];

export const AboutAndContact: React.FC = () => {
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [zoomedCert, setZoomedCert] = useState<CredentialItem | null>(null);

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

  return (
    <>
      {/* About & Credentials */}
      <section className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16">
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
              <ToolMarquee />
            </div>

            {/* How I work */}
            <div className="mt-8 border-t border-ink/12 pt-6">
              <h3 className="font-display text-[20px] font-bold text-ink">
                How I work
              </h3>
              <dl className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
                {WORK_PRINCIPLES.map((item) => (
                  <div
                    key={item.title}
                    className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="font-display text-[15px] font-semibold text-ink sm:col-span-4">
                      {item.title}
                    </dt>
                    <dd className="text-[15px] leading-relaxed text-slate sm:col-span-8">
                      {item.detail}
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
                {credentialsList
                  .filter((cred) => Boolean(cred.image))
                  .map((cred) => (
                    <li key={cred.title} className="py-3.5">
                      <p className="font-display text-[16px] font-semibold text-ink">
                        {cred.title}
                      </p>
                      <p className="mt-0.5 text-[14px] text-slate">
                        {cred.issuer}: {cred.detail}
                      </p>
                      {cred.verifyHref && (
                        <a
                          href={cred.verifyHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex min-h-[44px] items-center gap-1 font-display text-[14px] font-semibold text-cobalt hover:underline"
                        >
                          <span>Verify credential</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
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
                  All certificates ({credentialsList.length})
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <InteractiveFooter />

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
                    <div className="mt-4 grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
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
