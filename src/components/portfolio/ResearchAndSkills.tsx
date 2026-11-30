import React from 'react';
import { ArrowUpRight, Award, BookOpen, Cpu } from 'lucide-react';
import { certifications, credentialGallery, publications, skillGroups } from '../../lib/data';
import { Reveal, SpotlightCard } from './MotionPrimitives';

export const ResearchAndSkills: React.FC = () => {
  return (
    <>
      {/* 03 // RESEARCH & PUBLICATIONS */}
      <section id="research" className="scroll-mt-24 border-b border-zinc-800/70 bg-[#09090B] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              03 // Research & Publications
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Academic Papers & Empirical Benchmarks
            </h2>
            <p className="mt-2 max-w-xl text-sm text-zinc-400 sm:text-base">
              Peer-reviewed NLP research, carbon-aware LLM serving simulations, and computer vision classification.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {publications.map((pub, idx) => (
              <Reveal key={pub.title} delay={idx * 0.07}>
                <SpotlightCard className="flex h-full flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-300">
                        <BookOpen size={11} />
                        <span>{pub.metric}</span>
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500">0{idx + 1}</span>
                    </div>

                    <h3 className="mt-4 font-heading text-lg font-bold leading-snug text-zinc-100">
                      {pub.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-[11px] text-emerald-400">
                      {pub.status}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-500">{pub.venue}</p>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {pub.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-zinc-800/80 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {pub.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {pub.link && (
                      <a
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-100 transition-colors hover:text-emerald-400"
                      >
                        <span>{pub.linkLabel || 'Read More'}</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04 // TECHNICAL STACK & CERTIFICATIONS */}
      <section id="skills" className="scroll-mt-24 border-b border-zinc-800/70 bg-[#0B0B0E] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              04 // Technical Stack & Credentials
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Languages, Frameworks & Certifications
            </h2>
          </Reveal>

          {/* Skills Matrix */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, idx) => (
              <Reveal key={group.title} delay={idx * 0.05}>
                <SpotlightCard className="h-full p-5">
                  <div className="flex items-center gap-2.5">
                    <Cpu size={16} className="text-emerald-400" />
                    <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-zinc-100">
                      {group.title}
                    </h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-zinc-800 bg-zinc-950/90 px-2.5 py-1 font-mono text-xs text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          {/* Certifications Grid */}
          <div className="mt-14">
            <Reveal className="flex items-center gap-2.5">
              <Award size={18} className="text-cyan-400" />
              <h3 className="font-heading text-xl font-bold text-zinc-100">
                Verified Certifications & Honors
              </h3>
            </Reveal>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {certifications.map((cert, idx) => (
                <Reveal key={cert.title} delay={idx * 0.04}>
                  <div className="flex h-full flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#111114] p-4 transition-colors hover:border-zinc-700">
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                        {cert.issuer}
                      </p>
                      <h4 className="mt-1 font-heading text-sm font-bold text-zinc-100">
                        {cert.title}
                      </h4>
                    </div>
                    <p className="mt-2 text-xs text-zinc-400">{cert.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Smooth Infinite Certificate Gallery Strip */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-zinc-800/70 bg-[#09090B] py-5">
            <div className="flex w-max animate-marquee gap-4 px-4">
              {[...credentialGallery, ...credentialGallery].map((item, i) => (
                <div
                  key={`${item.src}-${i}`}
                  className="group relative h-36 w-60 shrink-0 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 sm:h-44 sm:w-72"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-3 pb-2.5 pt-6">
                    <p className="truncate font-mono text-[10px] font-medium text-zinc-100">{item.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
