import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap, MapPin, Users } from 'lucide-react';
import { experiences } from '../../lib/data';
import { AnimatedPillTabs, Reveal, SpotlightCard, TabOption } from './MotionPrimitives';

const SPRING_EASE = [0.22, 1, 0.36, 1] as const;

type ExpFilter = 'all' | 'work' | 'leadership' | 'education';

export const ExperienceSection: React.FC = () => {
  const [filter, setFilter] = useState<ExpFilter>('all');

  const tabs: TabOption<ExpFilter>[] = useMemo(
    () => [
      { id: 'all', label: 'All', count: experiences.length },
      { id: 'work', label: 'Experience & Ventures', count: experiences.filter((e) => e.category === 'work').length },
      { id: 'leadership', label: 'Leadership', count: experiences.filter((e) => e.category === 'leadership').length },
      { id: 'education', label: 'Education', count: experiences.filter((e) => e.category === 'education').length },
    ],
    []
  );

  const filtered = useMemo(
    () => (filter === 'all' ? experiences : experiences.filter((e) => e.category === filter)),
    [filter]
  );

  const getIcon = (category: ExpFilter) => {
    if (category === 'leadership') return Users;
    if (category === 'education') return GraduationCap;
    return Briefcase;
  };

  return (
    <section id="experience" className="scroll-mt-24 border-b border-zinc-800/70 bg-[#0B0B0E] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              02 // Career & Academic Trajectory
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Experience, Leadership & Education
            </h2>
            <p className="mt-2 max-w-xl text-sm text-zinc-400 sm:text-base">
              Research programs, startup ventures, university leadership, and foundational computer science training.
            </p>
          </div>

          <AnimatedPillTabs
            tabs={tabs}
            active={filter}
            onChange={setFilter}
            layoutId="experience-filter-pill"
          />
        </Reveal>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => {
              const Icon = getIcon(item.category);
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: SPRING_EASE }}
                >
                  <SpotlightCard className="flex h-full flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 rounded-xl border border-zinc-800 bg-zinc-900 p-2.5 text-emerald-400">
                            <Icon size={17} />
                          </div>
                          <div>
                            <h3 className="font-heading text-base font-bold text-zinc-100 sm:text-lg">
                              {item.role}
                            </h3>
                            <p className="text-xs font-medium text-cyan-400">{item.org}</p>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
                          {item.tag}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-zinc-500">
                        <span className="inline-flex items-center gap-1">
                          <Calendar size={12} />
                          {item.period}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={12} />
                          {item.location}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                        {item.summary}
                      </p>

                      <ul className="mt-3 space-y-1.5">
                        {item.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-xs leading-relaxed text-zinc-400">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-800/70 pt-3.5">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-zinc-800/90 bg-zinc-950 px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                        >
                          {skill}
                        </span>
                      ))}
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
