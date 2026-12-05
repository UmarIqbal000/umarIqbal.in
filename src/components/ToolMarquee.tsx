'use client';

import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';

interface ToolItem {
  name: string;
  icon?: string;
}

const TOOLS: ToolItem[] = [
  { name: 'Claude', icon: '/icons/tools/claude.svg' },
  { name: 'Claude Code', icon: '/icons/tools/claude.svg' },
  { name: 'Codex' },
  { name: 'OpenAI' },
  { name: 'Gemini', icon: '/icons/tools/gemini.svg' },
  { name: 'Antigravity' },
  { name: 'Google Stitch' },
  { name: 'Google Flow' },
  { name: 'Cursor', icon: '/icons/tools/cursor.svg' },
  { name: 'Ollama', icon: '/icons/tools/ollama.svg' },
  { name: 'Hugging Face', icon: '/icons/tools/huggingface.svg' },
  { name: 'NVIDIA NIM', icon: '/icons/tools/nvidia.svg' },
  { name: 'Python', icon: '/icons/tools/python.svg' },
  { name: 'TensorFlow', icon: '/icons/tools/tensorflow.svg' },
  { name: 'PyTorch', icon: '/icons/tools/pytorch.svg' },
  { name: 'scikit-learn', icon: '/icons/tools/scikitlearn.svg' },
  { name: 'React', icon: '/icons/tools/react.svg' },
  { name: 'Next.js', icon: '/icons/tools/nextjs.svg' },
  { name: 'TypeScript', icon: '/icons/tools/typescript.svg' },
  { name: 'Tailwind CSS', icon: '/icons/tools/tailwindcss.svg' },
  { name: 'Flutter', icon: '/icons/tools/flutter.svg' },
  { name: 'Supabase', icon: '/icons/tools/supabase.svg' },
  { name: 'Firebase', icon: '/icons/tools/firebase.svg' },
  { name: 'Vercel', icon: '/icons/tools/vercel.svg' },
  { name: 'Netlify', icon: '/icons/tools/netlify.svg' },
  { name: 'Docker', icon: '/icons/tools/docker.svg' },
  { name: 'Google Cloud', icon: '/icons/tools/googlecloud.svg' },
  { name: 'AWS' },
  { name: 'n8n', icon: '/icons/tools/n8n.svg' },
];

const ToolBadge: React.FC<{ item: ToolItem }> = ({ item }) => (
  <span className="inline-flex shrink-0 items-center gap-3.5 px-6 py-3 font-display text-[17px] font-semibold tracking-tight text-slate/90">
    {item.icon && (
      <img
        src={item.icon}
        alt=""
        width={32}
        height={32}
        loading="lazy"
        className="h-8 w-8 shrink-0 opacity-80"
      />
    )}
    <span className="whitespace-nowrap">{item.name}</span>
  </span>
);

export const ToolMarquee: React.FC = () => {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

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

  const isPaused = tabHidden || userPaused;

  return (
    <div aria-label="Tools and technologies" className="mt-5 w-full max-w-full overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-y border-ink/10 py-2.5">
        <div className="min-w-0 flex-1 overflow-hidden select-none">
          {reducedMotion ? (
            <div className="flex flex-wrap items-center gap-x-1 gap-y-1.5">
              {TOOLS.map((tool) => (
                <ToolBadge key={tool.name} item={tool} />
              ))}
            </div>
          ) : (
            <div className="marquee-mask overflow-hidden">
              <div
                className="animate-tool-marquee flex w-max"
                style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
              >
                <div className="flex items-center">
                  {TOOLS.map((tool) => (
                    <ToolBadge key={`a-${tool.name}`} item={tool} />
                  ))}
                </div>
                <div aria-hidden="true" className="flex items-center">
                  {TOOLS.map((tool) => (
                    <ToolBadge key={`b-${tool.name}`} item={tool} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {!reducedMotion && (
          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-pressed={userPaused}
            aria-label={userPaused ? 'Play tools marquee' : 'Pause tools marquee'}
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-ink/15 bg-white px-3 font-display text-[14px] font-medium text-ink transition-colors hover:border-ink/35"
          >
            {userPaused ? (
              <Play size={14} aria-hidden="true" />
            ) : (
              <Pause size={14} aria-hidden="true" />
            )}
            <span className="sr-only sm:not-sr-only">{userPaused ? 'Play' : 'Pause'}</span>
          </button>
        )}
      </div>
    </div>
  );
};
