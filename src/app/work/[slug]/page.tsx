import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { caseStudies } from '@content/case-studies';
import { CaseStudy } from '@content/types';
import { siteMeta } from '@content/site';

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

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies[slug as CaseStudy['slug']];
  if (!study) notFound();

  return (
    <main id="main" className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-20">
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
          <span>—</span>
          <span>{study.status}</span>
        </div>

        <h1 className="mt-3 font-display text-[clamp(38px,5vw,76px)] font-bold leading-[0.98] tracking-[-0.025em] text-ink">
          {study.title}
        </h1>

        <p className="mt-4 max-w-[62ch] text-[clamp(18px,1.2vw+14px,22px)] leading-relaxed text-slate">
          {study.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {study.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-cobalt px-6 font-display text-[15px] font-semibold text-white hover:opacity-95"
            >
              <span>{link.label}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </header>

      {/* Sourced Numbers */}
      <dl className="mt-10 grid grid-cols-1 gap-6 rounded-[24px] border border-ink/10 bg-white p-6 sm:grid-cols-3 sm:p-8">
        {study.facts.map((fact) => (
          <div key={fact.label}>
            <dt className="font-display text-[28px] font-bold text-ink">{fact.value}</dt>
            <dd className="mt-1 text-[15px] text-slate">{fact.label}</dd>
          </div>
        ))}
      </dl>

      {/* Architecture Diagram */}
      <section aria-label={study.diagramTitle} className="mt-10 rounded-[24px] border border-ink/10 bg-white p-6 sm:p-8">
        <h2 className="font-display text-[22px] font-bold text-ink">
          {study.diagramTitle}
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {study.diagramSteps.map((step) => (
            <div key={step.label} className="rounded-2xl border border-ink/10 bg-mist/60 p-4">
              <p className="font-display text-[16px] font-bold text-cobalt">{step.label}</p>
              <p className="mt-1.5 text-[15px] leading-snug text-ink">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Case Study Sections */}
      <article className="mt-12 max-w-[66ch] space-y-10">
        {study.sections.map((section) => (
          <section key={section.heading}>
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

      <footer className="mt-16 border-t border-ink/12 pt-8">
        <a
          href={`mailto:${siteMeta.email}`}
          className="inline-flex min-h-[44px] items-center font-display text-[16px] font-semibold text-cobalt hover:underline"
        >
          Questions about {study.title}? Email me
        </a>
      </footer>
    </main>
  );
}
