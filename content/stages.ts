import { StageData } from './types';

export const stages: StageData[] = [
  {
    id: 'utter',
    slug: 'utter',
    name: 'Utter',
    sentence: 'On-device dictation for Windows 10 and 11, v0.1.0. Built with Tauri 2, Rust and Whisper.',
    status: 'Live · v0.1.0',
    facts: [
      {
        value: '0 ms',
        label: 'Cloud latency claimed by product site (pure on-device Whisper)',
        source: 'https://tryutter.vercel.app/',
      },
      {
        value: '< 80 MB',
        label: 'Idle RAM footprint claimed by product site on Windows 10 & 11',
        source: 'https://tryutter.vercel.app/',
      },
      {
        value: '150+ WPM',
        label: 'Dictation throughput claimed by product site',
        source: 'https://tryutter.vercel.app/',
      },
    ],
    links: [
      { label: 'Visit tryutter.vercel.app', href: 'https://tryutter.vercel.app/', external: true },
      { label: 'Read the case study', href: '/work/utter' },
    ],
  },
  {
    id: 'clipzilla',
    slug: 'clipzilla',
    name: 'Clipzilla',
    sentence: 'Turns long YouTube videos into vertical shorts, locally. Six-stage pipeline that runs on 8 GB RAM with no GPU.',
    status: 'Open source · MIT',
    facts: [
      {
        value: '6 stages',
        label: 'Download, word transcript, LLM analysis, MediaPipe reframe, captions, export',
        source: 'Clipzilla/README.md',
      },
      {
        value: '8 GB RAM',
        label: 'Minimum CPU-only footprint using int8 faster-whisper and FFmpeg streams',
        source: 'Clipzilla/README.md',
      },
      {
        value: '1080×1920',
        label: 'Vertical output with word-highlighted subtitles and manual crop override',
        source: 'Clipzilla/README.md',
      },
    ],
    links: [
      { label: 'GitHub repository', href: 'https://github.com/UmarIqbal000/Clipzilla', external: true },
      { label: 'Read the case study', href: '/work/clipzilla' },
    ],
  },
  {
    id: 'uncertacat',
    slug: 'uncertacat',
    name: 'UncertaCat',
    sentence: 'Retinal cataract screening that adapts to a new hospital’s cameras and flags uncertain scans for referral.',
    status: 'Research demo · Not a medical device',
    facts: [
      {
        value: '5,179',
        label: 'Curated and dHash-deduplicated fundus scans across 5 clinical datasets',
        source: 'UncertaCat-Modules/README.md',
      },
      {
        value: '53.8% → 73.6%',
        label: 'External target-hospital sensitivity after two-stage adaptation (v6_1.0 to v6_2.0)',
        source: 'UncertaCat-Modules/results/evaluation_results_v6/results_v6_2.0.json',
      },
      {
        value: '87.6% → 77.3%',
        label: 'External target-hospital specificity trade-off after adaptation (p = 0.018)',
        source: 'UncertaCat-Modules/results/evaluation_results_v6/results_v6_2.0.json',
      },
    ],
    links: [
      { label: 'Hugging Face Space', href: 'https://huggingface.co/spaces/UmarIqbal000/uncertacat-cataract-screening', external: true },
      { label: 'GitHub repository', href: 'https://github.com/UmarIqbal000/UncertaCat-Modules', external: true },
      { label: 'Read the case study', href: '/work/uncertacat' },
    ],
  },
  {
    id: 'carbon',
    slug: 'carbon',
    name: 'Carbon-aware LLM scheduling',
    sentence: 'A single-author review and simulation study of where and when to run LLM inference to cut carbon without breaking latency targets.',
    status: 'Preprint · SSRN',
    facts: [
      {
        value: '-60.7% to -60.8%',
        label: 'Operational carbon intensity (P4 vs B1, conversational traffic simulation)',
        source: 'carbon-aware-llm-scheduling/experiments/results/summary_e1_1h.csv & summary_e1_24h.csv',
      },
      {
        value: '-54.6% to -54.9%',
        label: 'Lifecycle carbon intensity including embodied hardware (P4 vs B1, conversational simulation)',
        source: 'carbon-aware-llm-scheduling/experiments/results/summary_e1_1h.csv & summary_e1_24h.csv',
      },
      {
        value: '0.81% to 0.82%',
        label: 'SLO violations across 3,510 main simulation runs (conversational simulation)',
        source: 'carbon-aware-llm-scheduling/README.md & summary_e1_1h.csv / summary_e1_24h.csv',
      },
    ],
    links: [
      { label: 'SSRN preprint', href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7715978', external: true },
      { label: 'GitHub repository', href: 'https://github.com/UmarIqbal000/carbon-aware-llm-scheduling', external: true },
      { label: 'Read the case study', href: '/work/carbon' },
    ],
  },
];

export const carbonChartData = {
  source: 'carbon-aware-llm-scheduling/experiments/results/summary_e1_1h.csv & summary_e1_24h.csv',
  horizons: [
    {
      id: '1h',
      label: '1-hour window (conversational simulation)',
      b1: { sciOp: 0.08431, sciTot: 0.09329, sloViol: 0.001, ttftMs: 88.1, tpotMs: 32.33 },
      p4: { sciOp: 0.03307, sciTot: 0.04205, sloViol: 0.809, ttftMs: 213.6, tpotMs: 30.08 },
    },
    {
      id: '24h',
      label: '24-hour window (conversational simulation)',
      b1: { sciOp: 0.0815, sciTot: 0.09055, sloViol: 0.0, ttftMs: 87.5, tpotMs: 32.49 },
      p4: { sciOp: 0.03203, sciTot: 0.04108, sloViol: 0.824, ttftMs: 212.6, tpotMs: 30.08 },
    },
  ],
} as const;
