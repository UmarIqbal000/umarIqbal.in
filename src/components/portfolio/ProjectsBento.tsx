import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, FolderGit2, Globe } from 'lucide-react';
import { projects } from '../../lib/data';
import { AnimatedPillTabs, Reveal, SpotlightCard, TabOption } from './MotionPrimitives';

const SPRING_EASE = [0.22, 1, 0.36, 1] as const;

type ProjectFilter = 'all' | 'products' | 'ai-research' | 'systems';

export const ProjectsBento: React.FC = () => {
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const tabs: TabOption<ProjectFilter>[] = useMemo(
    () => [
      { id: 'all', label: 'All Work', count: projects.length },
      { id: 'products', label: 'Products & Ventures', count: projects.filter((p) => p.category === 'products').length },
      { id: 'ai-research', label: 'AI & Research', count: projects.filter((p) => p.category === 'ai-research').length },
      { id: 'systems', label: 'Systems & Tools', count: projects.filter((p) => p.category === 'systems').length },
    ],
    []
  );

  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="work" className="scroll-mt-24 border-b border-zinc-800/70 bg-[#09090B] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              01 // Selected Work & Ventures
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Products, AI Systems & Research
            </h2>
            <p className="mt-2 max-w-xl text-sm text-zinc-400 sm:text-base">
              From on-device Whisper inference and carbon-aware LLM scheduling to live EdTech and media platforms.
            </p>
          </div>

          <AnimatedPillTabs
            tabs={tabs}
            active={filter}
            onChange={setFilter}
            layoutId="projects-filter-pill"
          />
        </Reveal>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const isWide = project.featured && filter === 'all' && idx === 0;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: SPRING_EASE }}
                  className={isWide ? 'md:col-span-2' : ''}
                >
                  <SpotlightCard className="flex h-full flex-col justify-between p-5 sm:p-6">
                    <div>
                      {/* Top Meta Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                          {project.badge}
                        </span>
                        <span className="font-mono text-xs text-zinc-500">{project.year}</span>
                      </div>

                      {/* Optional Preview Image */}
                      {project.image && (
                        <div className="mt-4 overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950">
                          <img
                            src={project.image}
                            alt={`${project.title} preview`}
                            loading="lazy"
                            className="h-40 w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                          />
                        </div>
                      )}

                      {/* Title & Subtitle */}
                      <h3 className="mt-4 font-heading text-xl font-bold text-zinc-50">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-cyan-400">
                        {project.subtitle}
                      </p>

                      {/* Description */}
                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                        {project.description}
                      </p>

                      {/* Highlights */}
                      <ul className="mt-4 space-y-1.5">
                        {project.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-zinc-300">
                            <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-emerald-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Footer: Tech Stack + Links */}
                    <div className="mt-6 border-t border-zinc-800/80 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-zinc-800 bg-zinc-900/90 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {(project.liveUrl || project.githubUrl) && (
                        <div className="mt-4 flex flex-wrap items-center gap-2.5">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white"
                            >
                              <Globe size={13} />
                              <span>Live Site</span>
                              <ArrowUpRight size={13} />
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
                            >
                              <FolderGit2 size={13} />
                              <span>Repository</span>
                              <ArrowUpRight size={13} />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
