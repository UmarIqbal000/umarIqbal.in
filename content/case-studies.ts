import { CaseStudy } from './types';

export const caseStudies: Record<CaseStudy['slug'], CaseStudy> = {
  utter: {
    slug: 'utter',
    title: 'Utter',
    subtitle: 'On-device dictation for Windows 10 and 11, v0.1.0.',
    status: 'Live · v0.1.0',
    year: '2026',
    links: [
      { label: 'Visit tryutter.vercel.app', href: 'https://tryutter.vercel.app/', external: true },
    ],
    facts: [
      {
        value: '0 ms',
        label: 'Cloud latency claimed by product site',
        source: 'https://tryutter.vercel.app/',
      },
      {
        value: '< 80 MB',
        label: 'Idle RAM footprint claimed on Windows 10 & 11',
        source: 'https://tryutter.vercel.app/',
      },
      {
        value: '150+ WPM',
        label: 'Dictation throughput claimed by product site',
        source: 'https://tryutter.vercel.app/',
      },
    ],
    diagramTitle: 'Local audio-to-cursor pipeline',
    diagramSteps: [
      { label: 'Capture', detail: 'Global Windows hotkey captures microphone buffer locally.' },
      { label: 'Whisper', detail: 'On-device Whisper model transcribes speech with zero audio upload.' },
      { label: 'Format', detail: 'Smart punctuation, capitalization, and line formatting.' },
      { label: 'Inject', detail: 'Text lands directly at the active cursor in any Windows app.' },
    ],
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          'Writing documentation, drafting emails, or commenting functions breaks flow when you have to switch windows or wait on cloud speech-to-text round trips. Cloud dictation tools also stream raw microphone audio to remote servers, which creates privacy friction for engineers working in private codebases or internal notes.',
        ],
      },
      {
        heading: 'My role',
        paragraphs: [
          'I built Utter as a native Windows 10 and 11 desktop application using Tauri 2, Rust, and local Whisper inference, alongside the product site at tryutter.vercel.app.',
        ],
      },
      {
        heading: 'How it works',
        paragraphs: [
          'Utter sits quietly in the background on Windows. When triggered, it captures speech on-device, runs local Whisper inference without sending audio to a cloud server, applies automatic punctuation and capitalization, and inserts the transcript directly at the cursor across editors and browsers such as VS Code, Cursor, Notion, Slack, Windows Terminal, and Obsidian.',
          'Optional sync stores only transcript text while raw audio stays strictly on the machine.',
        ],
      },
      {
        heading: 'Decisions and trade-offs',
        paragraphs: [
          'Choosing Tauri 2 and Rust instead of an Electron shell keeps idle memory usage light enough to stay resident all day; the product site claims an idle RAM footprint under 80 MB on Windows 10 and 11.',
          'Running Whisper locally trades first-run model download size and local CPU/GPU compute for zero cloud audio upload and zero network latency during dictation.',
        ],
      },
      {
        heading: 'Results and claims',
        paragraphs: [
          'According to the product site (tryutter.vercel.app), Utter v0.1.0 targets 0 ms cloud latency, 150+ words per minute dictation speed, and under 80 MB idle RAM on Windows 10 and 11.',
        ],
      },
      {
        heading: 'Limitations and what is next',
        paragraphs: [
          'The current release targets Windows 10 and 11 only. The product roadmap notes a proprietary Utter Engine foundation model in training to complement the bundled local Whisper models.',
        ],
      },
    ],
  },
  clipzilla: {
    slug: 'clipzilla',
    title: 'Clipzilla',
    subtitle: 'Local-first six-stage pipeline turning long YouTube videos into vertical shorts.',
    status: 'Open source · MIT',
    year: '2026',
    links: [
      { label: 'GitHub repository', href: 'https://github.com/UmarIqbal000/Clipzilla', external: true },
    ],
    facts: [
      {
        value: '6 stages',
        label: 'Download, transcript, LLM analysis, MediaPipe reframe, captions, export',
        source: 'Clipzilla/README.md',
      },
      {
        value: '8 GB RAM',
        label: 'Runs on CPU-only hardware with no GPU required',
        source: 'Clipzilla/README.md',
      },
      {
        value: '1080×1920',
        label: 'Vertical output with 480p proxy timeline editing',
        source: 'Clipzilla/README.md',
      },
    ],
    diagramTitle: 'Six-stage local video pipeline',
    diagramSteps: [
      { label: '1. Ingest', detail: 'yt-dlp downloads capped at 1080p plus 480p proxy.' },
      { label: '2. Transcript', detail: 'YouTube captions or int8 faster-whisper word timestamps.' },
      { label: '3. Analyze', detail: 'Ollama / OpenAI LLM + Pydantic validation & heuristics.' },
      { label: '4–6. Reframe & Render', detail: 'MediaPipe face tracking, ASS karaoke captions, FFmpeg export.' },
    ],
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          'Creators spend hours scrubbing through long-form YouTube videos to find self-contained short clips, reframe horizontal 16:9 speakers into 9:16 vertical video, and burn in word-highlighted subtitles. Cloud clipping tools charge recurring subscriptions and upload full source videos remotely.',
        ],
      },
      {
        heading: 'My role',
        paragraphs: [
          'I architected and built Clipzilla end to end: the Python 3.11 and FastAPI backend, the Click CLI, the React 18 and Tailwind CSS Web UI, the Docker setup, and the automated test suite.',
        ],
      },
      {
        heading: 'How it works',
        paragraphs: [
          'Clipzilla chains six atomic stages writing via .tmp.mp4 files so interrupted jobs can resume cleanly. It downloads source video with yt-dlp, builds word-level transcripts from existing captions or int8 faster-whisper, selects 3 to 8 high-retention moments using an interchangeable LLM (Ollama Local, Ollama Cloud, or OpenAI-compatible APIs) with Pydantic validation and mid-sentence heuristics, tracks the speaker every 0.5 seconds with MediaPipe and EMA deadband smoothing, and renders 1080×1920 clips with FFmpeg.',
          'The Web UI generates a 480p proxy for smooth timeline scrubbing, lets users drag the 9:16 crop box manually, and selectively re-renders only modified shorts from the 1080p source.',
        ],
      },
      {
        heading: 'Decisions and trade-offs',
        paragraphs: [
          'Using int8 CTranslate2 quantization in faster-whisper and streaming frames directly through FFmpeg subprocesses keeps memory usage within 8 GB RAM on CPU-only machines, at the cost of slower CPU transcription compared to GPU inference.',
          'Adding a 480p proxy for the browser editor avoids decoding 1080p frames during scrubbing while preserving full 1080p quality on final export.',
          'For Instagram and Facebook publishing, Meta Graph API requires a public video URL, so optional AWS S3 temporary hosting bridges local renders to social auto-publishing.',
        ],
      },
      {
        heading: 'Limitations and what is next',
        paragraphs: [
          'Face-tracking reframe falls back to blurred background fill on slides, tutorials, and gameplay without a clear primary speaker. Selective re-rendering and batch history are already shipped in the repository.',
        ],
      },
    ],
  },
  uncertacat: {
    slug: 'uncertacat',
    title: 'UncertaCat',
    subtitle: 'Multi-hospital retinal cataract screening with unsupervised domain adaptation and epistemic uncertainty.',
    status: 'Research demo · Not a medical device',
    year: '2026',
    links: [
      { label: 'Hugging Face Space', href: 'https://huggingface.co/spaces/UmarIqbal000/uncertacat-cataract-screening', external: true },
      { label: 'GitHub repository', href: 'https://github.com/UmarIqbal000/UncertaCat-Modules', external: true },
    ],
    facts: [
      {
        value: '5,179',
        label: 'Curated fundus scans across 5 datasets (869 held-out external)',
        source: 'UncertaCat-Modules/README.md',
      },
      {
        value: '53.8% → 73.6%',
        label: 'External sensitivity gain after adaptation (v6_1.0 to v6_2.0)',
        source: 'UncertaCat-Modules/results/evaluation_results_v6/results_v6_2.0.json',
      },
      {
        value: '87.6% → 77.3%',
        label: 'External specificity trade-off after adaptation (p = 0.018)',
        source: 'UncertaCat-Modules/results/evaluation_results_v6/results_v6_2.0.json',
      },
    ],
    diagramTitle: 'Six-stage preprocessing & two-stage hospital adaptation',
    diagramSteps: [
      { label: 'FOV & Normalize', detail: 'Green-channel circular crop, 288×288 resize, Ben-Graham & CLAHE.' },
      { label: 'Dual Backbone', detail: 'DenseNet-121 + ConvNeXt-Tiny binary and severity heads.' },
      { label: 'MC Dropout (T=10)', detail: 'Flags scans with epistemic doubt (sigma >= 8%) for referral.' },
      { label: 'Two-Stage UDA', detail: 'CORAL covariance alignment + confidence-filtered pseudo-labeling.' },
    ],
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          'Deep learning models trained on fundus photographs from one clinic often degrade sharply when deployed on different camera sensors, flash illumination, and patient populations at an external hospital.',
        ],
      },
      {
        heading: 'My role',
        paragraphs: [
          'I built the data deduplication pipeline, the six iterations (v1 to v6) of training and evaluation notebooks, the two-stage unsupervised domain adaptation workflow, and the Gradio demo deployed on Hugging Face Spaces.',
        ],
      },
      {
        heading: 'How it works',
        paragraphs: [
          'Scans from five public repositories (ODIR-5K, EyeDiseases, RFMiD, CataractDataset, and CSDI) were harmonized and perceptually deduplicated with 64-bit dHash and patient-aware splits, leaving 5,179 scans including an 869-scan external holdout (RFMiD).',
          'At 288×288 resolution, each scan passes through circular FOV cropping, Ben-Graham illumination normalization, and green-channel CLAHE. A DenseNet-121 + ConvNeXt-Tiny ensemble runs T=10 Monte Carlo Dropout passes so scans with high epistemic uncertainty (sigma >= 8%) trigger safety referrals. To adapt to a new hospital without manual labels, Stage 1 aligns feature covariances with CORAL loss and Stage 2 applies confidence-filtered pseudo-labeling.',
        ],
      },
      {
        heading: 'Decisions and trade-offs',
        paragraphs: [
          'In v5, balanced sampling caused prior probability shift that collapsed external sensitivity to 21.4%. Isolating the source model (v6_1.0) from unsupervised target adaptation (v6_2.0) fixed that failure mode.',
          'Adaptation is not a free lunch: on the 869-scan external holdout, sensitivity rose from 53.8% to 73.6% and external AUC improved from 0.8021 to 0.8172 (p = 0.018), while specificity moved from 87.6% to 77.3%.',
        ],
      },
      {
        heading: 'Limitations',
        paragraphs: [
          'UncertaCat is an academic research demonstration and not a cleared medical device. External validation relies on the RFMiD holdout rather than a prospective clinical trial.',
        ],
      },
    ],
  },
  carbon: {
    slug: 'carbon',
    title: 'Carbon-aware LLM scheduling',
    subtitle: 'Phase-disaggregated inference and serverless keep-alive evaluated under ISO/IEC 21031:2024 SCI.',
    status: 'Preprint · SSRN',
    year: '2026',
    links: [
      { label: 'SSRN preprint', href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7715978', external: true },
      { label: 'GitHub repository', href: 'https://github.com/UmarIqbal000/carbon-aware-llm-scheduling', external: true },
    ],
    facts: [
      {
        value: '3,510 runs',
        label: 'Main SimPy 4.1.2 simulations across 351 configurations × 10 paired seeds',
        source: 'carbon-aware-llm-scheduling/README.md',
      },
      {
        value: '-60.7% to -60.8%',
        label: 'Operational SCI reduction (P4 vs B1, conversational simulation)',
        source: 'carbon-aware-llm-scheduling/experiments/results/summary_e1_1h.csv & summary_e1_24h.csv',
      },
      {
        value: '0.81% to 0.82%',
        label: 'SLO violations for P4 in conversational simulation',
        source: 'carbon-aware-llm-scheduling/experiments/results/summary_e1_1h.csv & summary_e1_24h.csv',
      },
    ],
    diagramTitle: 'Dual-track control plane (Cluster Track A + Serverless Track B)',
    diagramSteps: [
      { label: 'Traces & Grid CI', detail: 'Open Azure Conv/Code LLM traces + UK NESO & Japan TSO carbon intensity.' },
      { label: 'Track A: P4 Router', detail: 'Prefill/KV gate checks TTFT slack and WAN carbon crossover across 4 paths.' },
      { label: 'Track B: Keep-Alive', detail: 'EWMA gap-hazard + grid CI selects dynamic GPU keep-alive window k*.' },
      { label: 'ISO 21031 Meter', detail: 'Computes operational + GreenSKU embodied carbon per 1k tokens.' },
    ],
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          'Interactive LLM serving splits into compute-bound prefill (TTFT) and memory-bandwidth-bound decode (TPOT) connected by large Key-Value caches. Existing cloud carbon-aware schedulers route jobs across regional grids without modeling KV-cache WAN transfer energy, GPU checkpoint cold starts (10.3 to 84.0 s), or embodied hardware carbon.',
        ],
      },
      {
        heading: 'My role',
        paragraphs: [
          'As sole author, I conducted the PRISMA-2020-guided literature review (65 retained works), built the deterministic SimPy 4.1.2 discrete-event simulator, ran all experiments and statistical tests, and prepared the manuscript.',
        ],
      },
      {
        heading: 'How it works',
        paragraphs: [
          'The simulator replays open CC-BY-4.0 Azure LLM traces alongside 30-minute UK NESO and Japan FY2024 TSO grid carbon telemetry and Azure GreenSKU hardware carbon tables. Track A evaluates the P4 hybrid router against carbon-agnostic baselines (B1), pruning cross-region prefill/decode when WAN KV transfer carbon exceeds the grid differential. Track B pairs an inter-arrival EWMA hazard model with grid carbon intensity to pick dynamic serverless GPU keep-alive windows.',
        ],
      },
      {
        heading: 'Results and trade-offs',
        paragraphs: [
          'In conversational traffic simulations (1-hour and 24-hour horizons), P4 reduced operational carbon intensity by 60.7% to 60.8% (from 0.08431 to 0.03307 g/1k tok at 1h; 0.08150 to 0.03203 at 24h) and lifecycle carbon intensity including embodied hardware by 54.6% to 54.9%, while keeping SLO violations at 0.81% to 0.82% (mean TTFT moved from ~88 ms to ~213 ms).',
          'Cross-region prefill/decode was pruned at 0% on a 10G WAN because KV-cache transfer energy outweighed regional carbon savings.',
        ],
      },
      {
        heading: 'Limitations and status',
        paragraphs: [
          'These figures come from discrete-event simulation rather than a live multi-region GPU cluster, and conversational findings should not be generalized directly to bursty code-completion traces. The repository holds the final-review manuscript prepared for submission.',
        ],
      },
    ],
  },
};
