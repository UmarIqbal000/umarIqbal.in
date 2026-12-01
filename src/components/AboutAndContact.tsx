'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { credentialsList } from '@content/index-items';
import { siteMeta } from '@content/site';

export const AboutAndContact: React.FC = () => {
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!certModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCertModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [certModalOpen]);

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
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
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
                      {cred.issuer} — {cred.detail}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <button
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
            {siteMeta.name} — {siteMeta.degree}
          </p>
        </div>
      </footer>

      {/* On-demand Certificates Lightbox */}
      {certModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Certificates gallery"
          className="fixed inset-0 z-[120] overflow-y-auto bg-ink/70 p-4 sm:p-8"
          onClick={() => setCertModalOpen(false)}
        >
          <div
            className="mx-auto max-w-4xl rounded-[24px] bg-white p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-ink/10 pb-4">
              <h3 className="font-display text-2xl font-bold text-ink">
                Certificates
              </h3>
              <button
                type="button"
                aria-label="Close certificates"
                onClick={() => setCertModalOpen(false)}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-ink/15 text-ink"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {credentialsList
                .filter((c) => Boolean(c.image))
                .map((c) => (
                  <figure
                    key={c.title}
                    className="overflow-hidden rounded-2xl border border-ink/10 bg-mist/40"
                  >
                    <img
                      src={c.image}
                      alt={c.title}
                      width={1000}
                      height={770}
                      className="h-auto w-full object-cover"
                    />
                    <figcaption className="p-3 font-display text-[15px] font-semibold text-ink">
                      {c.title} — <span className="font-normal text-slate">{c.issuer}</span>
                    </figcaption>
                  </figure>
                ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
