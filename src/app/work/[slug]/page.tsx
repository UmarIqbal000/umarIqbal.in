import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { caseStudies } from '@content/case-studies';
import { CaseStudy } from '@content/types';
import { siteMeta } from '@content/site';
import { AmbientGradient } from '@/components/AmbientGradient';

const SLUGS: CaseStudy['slug'][] = ['utter', 'clipzilla', 'uncertacat', 'carbon'];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies[slug as CaseStudy['slug']];
  if (!study) return {};

  return {
    title: `${study.title} case study`,
    description: study.subtitle,
    alternates: {
      canonical: `/work/${study.slug}`,
    },
  };
}

function toSectionId(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies[slug as CaseStudy['slug']];
  if (!study) notFound();

  const nextSlug = SLUGS[(SLUGS.indexOf(study.slug) + 1) % SLUGS.length];
  const nextStudy = caseStudies[nextSlug];

  return (
    <main id="main" className="relative isolate overflow-x-clip">
      <AmbientGradient
        variant="header"
        className="absolute inset-x-0 top-0 h-[440px] -z-10"
      />
      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-20">
      <Link
        href="/#work"
        className="inline-flex min-h-[44px] items-center gap-2 font-display text-[15px] font-semibold text-slate hover:text-ink"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        <span>Back to work</span>
      </Link>

      <header className="mt-8 border-b border-ink/12 pb-10">
        <div className="flex flex-wrap items-center gap-3 font-display text-[15px] text-slate">
          <span>{study.year}</span>
          <span>·</span>
          <span>{study.status}</span>
        </div>

        <h1 className="mt-3 font-display text-[clamp(38px,5vw,76px)] font-bold leading-[0.98] tracking-[-0.025em] text-ink">
          {study.title}
        </h1>

        <p className="mt-4 max-w-[62ch] text-[clamp(18px,1.2vw+14px,22px)] leading-relaxed text-slate">
          {study.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {study.links.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-6 font-display text-[15px] font-semibold transition-colors ${
                idx === 0
                  ? 'bg-cobalt text-white hover:opacity-95'
                  : 'border border-ink/20 bg-white text-ink hover:border-ink/40'
              }`}
            >
              <span>{link.label}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </header>

      {/* Sourced Numbers */}
      <div className="mt-10 rounded-[24px] border border-ink/10 bg-white p-6 sm:p-8">
        {study.slug === 'utter' && (
          <p className="mb-4 font-display text-[14px] font-medium text-slate">
            Product targets, not yet benchmarked
          </p>
        )}
        <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {study.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-display text-[28px] font-bold text-ink">{fact.value}</dt>
              <dd className="mt-1 text-[15px] text-slate">{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Real Screenshot (only where an actual screenshot exists in public/images) */}
      {study.slug === 'clipzilla' && (
        <figure className="mt-10 overflow-hidden rounded-[24px] border border-ink/10 bg-white p-4 sm:p-6">
          <img
            src="/images/clipzilla-home.webp"
            alt="Clipzilla Web UI showing the local six-stage pipeline, timeline editor, and vertical crop preview"
            width={1100}
            height={912}
            className="h-auto w-full rounded-2xl border border-ink/10 object-cover"
          />
          <figcaption className="mt-3 font-display text-[14px] text-slate">
            Clipzilla Web UI: 480p proxy timeline scrubbing, manual 9:16 crop override, and selective re-render.
          </figcaption>
        </figure>
      )}

      {/* Architecture Diagram with Arrows Between Steps */}
      <section aria-label={study.diagramTitle} className="mt-10 rounded-[24px] border border-ink/10 bg-white p-6 sm:p-8">
        <h2 className="font-display text-[22px] font-bold text-ink">
          {study.diagramTitle}
        </h2>
        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-stretch">
          {study.diagramSteps.map((step, idx) => (
            <React.Fragment key={step.label}>
              <div className="flex-1 rounded-2xl border border-ink/10 bg-mist/60 p-4">
                <p className="font-display text-[16px] font-bold text-cobalt">{step.label}</p>
                <p className="mt-1.5 text-[15px] leading-snug text-ink">{step.detail}</p>
              </div>
              {idx < study.diagramSteps.length - 1 && (
                <div className="flex items-center justify-center text-slate" aria-hidden="true">
                  <ArrowRight size={18} className="rotate-90 lg:rotate-0" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* Main Content + Sticky Right Column (1024px+) */}
      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <article className="max-w-[66ch] space-y-10 lg:col-span-8">
          {study.sections.map((section) => (
            <section key={section.heading} id={toSectionId(section.heading)}>
              <h2 className="font-display text-[clamp(24px,2.2vw,34px)] font-bold leading-tight text-ink">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4 text-[clamp(17px,1.1vw+14px,19px)] leading-relaxed text-ink">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </article>

        <aside
          aria-label="Case study navigation and key numbers"
          className="hidden lg:sticky lg:top-24 lg:col-span-4 lg:block"
        >
          <div className="rounded-[24px] border border-ink/10 bg-white p-6">
            <h2 className="font-display text-[16px] font-bold text-ink">
              On this page
            </h2>
            <nav aria-label="Case study sections" className="mt-3 flex flex-col">
              {study.sections.map((section) => (
                <a
                  key={section.heading}
                  href={`#${toSectionId(section.heading)}`}
                  className="inline-flex min-h-[44px] items-center border-b border-ink/8 font-display text-[15px] text-slate transition-colors last:border-b-0 hover:text-cobalt"
                >
                  {section.heading}
                </a>
              ))}
            </nav>

            <div className="mt-6 border-t border-ink/10 pt-5">
              <h3 className="font-display text-[16px] font-bold text-ink">
                Key numbers
              </h3>
              {study.slug === 'utter' && (
                <p className="mt-1 font-display text-[14px] text-slate">
                  Product targets, not yet benchmarked
                </p>
              )}
              <dl className="mt-3 space-y-3">
                {study.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-display text-[18px] font-bold text-ink">
                      {fact.value}
                    </dt>
                    <dd className="text-[14px] text-slate">{fact.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </aside>
      </div>

      {/* Footer with Email + Next Project Card */}
      <footer className="mt-16 flex flex-col gap-6 border-t border-ink/12 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <a
          href={`mailto:${siteMeta.email}`}
          className="inline-flex min-h-[44px] items-center font-display text-[16px] font-semibold text-cobalt hover:underline"
        >
          Questions about {study.title}? Email me
        </a>

        <Link
          href={`/work/${nextStudy.slug}`}
          className="group flex min-h-[44px] items-center justify-between gap-4 rounded-[20px] border border-ink/10 bg-white px-5 py-4 transition-colors hover:border-cobalt sm:max-w-sm"
        >
          <div>
            <p className="font-display text-[14px] font-medium text-slate">
              Next project
            </p>
            <p className="font-display text-[18px] font-bold text-ink group-hover:text-cobalt">
              {nextStudy.title}
            </p>
          </div>
          <ArrowRight
            size={18}
            aria-hidden="true"
            className="shrink-0 text-slate transition-transform group-hover:translate-x-0.5 group-hover:text-cobalt"
          />
        </Link>
      </footer>
      </div>
    </main>
  );
}
