export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'ai-research' | 'products' | 'systems';
  year: string;
  badge: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  period: string;
  location: string;
  category: 'work' | 'leadership' | 'education';
  tag: string;
  summary: string;
  bullets: string[];
  skills: string[];
}

export interface PublicationItem {
  title: string;
  venue: string;
  status: string;
  metric: string;
  description: string;
  link?: string;
  linkLabel?: string;
  tags: string[];
}

export interface CertItem {
  title: string;
  issuer: string;
  detail: string;
  image?: string;
}

export const profile = {
  name: 'Umar Iqbal',
  handle: 'umariqbal000',
  role: 'Data Scientist, AI Researcher & Full-Stack Systems Builder',
  statusBadge: 'UTokyo GCI World 2026 · Open to AI & Full-Stack Collabs',
  headline: 'Building intelligent AI systems, research pipelines, and products that ship.',
  subheadline:
    '3rd-year B.Tech CSE (Data Science & Big Data Analytics) at IILM University. UTokyo Matsuo-Iwasawa Lab GCI World 2026 student, 3x Harvard CS50 & 18x GCP certified, ACM Vice President, and founder of Utter, Ninzae & Umar Iqbal Store.',
  location: 'Greater Noida / Delhi NCR, India',
  email: 'umariq.cse@gmail.com',
  businessEmail: 'umariqbal.business@gmail.com',
  phone: '+91 79067 32247',
  avatar: '/head.png',
  socials: {
    github: 'https://github.com/UmarIqbal000',
    linkedin: 'https://www.linkedin.com/in/umariqbal000/',
    leetcode: 'https://leetcode.com/u/UmarIqbal000/',
    website: 'https://umariqbal.in',
  },
  stats: [
    { label: 'Client Builds Shipped', value: '50+', detail: 'Umar Iqbal Store' },
    { label: 'GCP Silver League', value: 'Rank #1', detail: '15,320 pts · 18x Badges' },
    { label: 'Active Ventures', value: '4+', detail: 'Utter · Ninzae · News · Store' },
    { label: 'Research & Models', value: '98.6%', detail: 'NLP & Carbon-Aware LLMs' },
  ],
};

export const projects: ProjectItem[] = [
  {
    id: 'utter',
    title: 'Utter',
    subtitle: 'On-Device Whisper Dictation Engine for Windows',
    category: 'products',
    year: '2026',
    badge: 'Live Product · Windows',
    featured: true,
    description:
      'Fast, quiet, system-wide dictation engineered for Windows 10/11. Processes voice 100% locally via on-device Whisper inference—zero cloud latency, zero audio upload, under 80 MB idle RAM.',
    highlights: [
      '150+ WPM real-time dictation directly at your cursor via Win + Ctrl + Space',
      'Works natively across VS Code, Cursor, Notion, Slack, Terminal, and Obsidian',
      'Automatic smart punctuation, capitalization, and optional transcript-only sync',
    ],
    stack: ['On-Device Whisper', 'Next.js', 'Windows Native', 'Local AI', 'TypeScript'],
    liveUrl: 'https://tryutter.vercel.app/',
  },
  {
    id: 'clipzilla',
    title: 'Clipzilla',
    subtitle: 'Local-First AI YouTube-to-Shorts Engine',
    category: 'systems',
    year: '2026',
    badge: 'Open Source · Full-Stack + CLI',
    featured: true,
    description:
      'Converts long-form YouTube videos into viral 1080×1920 vertical shorts with MediaPipe speaker face tracking, faster-whisper (int8) word-highlighted subtitles, and LLM retention scoring—running on 8 GB RAM with no GPU required.',
    highlights: [
      'Direct FFmpeg subprocess media streaming + interchangeable Ollama / OpenAI LLM scoring',
      'Ships with both a retro celluloid-themed React 18 + FastAPI Web UI and full CLI',
      'Docker-ready with optional AWS S3 + Lambda auto-publishing to YouTube, Instagram & Facebook',
    ],
    stack: ['Python 3.11', 'FastAPI', 'React 18', 'faster-whisper', 'MediaPipe', 'FFmpeg', 'Docker'],
    githubUrl: 'https://github.com/UmarIqbal000/Clipzilla',
  },
  {
    id: 'carbon-aware-llm',
    title: 'Carbon-Aware LLM Scheduling',
    subtitle: 'Phase-Disaggregated Inference & ISO/IEC 21031:2024 SCI Simulation',
    category: 'ai-research',
    year: '2026',
    badge: 'Research · IEEE T-SUSC / Elsevier',
    featured: true,
    description:
      'Dual-track control plane modeling compute-bound prefill vs. memory-bound decode disaggregation, KV-cache WAN transfer costs, GPU checkpoint cold starts, and GreenSKU embodied carbon across 3,510+ SimPy 4.1.2 simulation runs.',
    highlights: [
      'Track A multi-region cluster P/D dispatch + Track B serverless GPU dynamic keep-alive',
      'Driven by open CC-BY-4.0 Azure LLM traces, UK NESO & Japan FY2024 TSO carbon telemetry',
      'Includes PRISMA-2020 review (65 works), 120 ablation runs, and multi-target LaTeX manuscripts',
    ],
    stack: ['Python', 'SimPy 4.1.2', 'Azure LLM Traces', 'ISO 21031 SCI', 'Carbon Telemetry'],
    githubUrl: 'https://github.com/UmarIqbal000/carbon-aware-llm-scheduling',
  },
  {
    id: 'ninzae',
    title: 'Ninzae',
    subtitle: 'AI-Powered Engineering Learning & Exam Prep Platform',
    category: 'products',
    year: '2025',
    badge: 'Founder · Live Platform',
    description:
      'Full-stack EdTech platform for engineering students featuring Exam Gennie (PYQ analysis to predict sample test papers), a Resume Builder with tailored prompts for 200+ companies, student dashboards, and a competitive leaderboard.',
    highlights: [
      'Built from scratch with Next.js, React, and Firebase backend',
      'Integrated PayPal & Razorpay checkout for premium learning roadmaps',
    ],
    stack: ['Next.js', 'React', 'Firebase', 'AI Agents', 'Razorpay', 'PayPal'],
    liveUrl: 'https://ninzae.in',
    image: '/ninzae_preview.png',
  },
  {
    id: 'newsletter',
    title: 'The UmarIqbal Newsletter',
    subtitle: 'Automated Daily Tech, AI & Science Publication',
    category: 'products',
    year: '2026',
    badge: '1,000+ Builders',
    description:
      'Daily AI and engineering newsletter powered by an automated "Free Daily Dose" pipeline that scrapes trending topics via Jina AI API and drafts articles with NVIDIA NIM LLMs, hosted on Vercel with optimized cron-jobs.',
    highlights: [
      'High-deliverability email dispatch via Resend & Brevo with Supabase asset storage',
      'Razorpay subscription billing and React + Firebase reader portal',
    ],
    stack: ['React', 'Firebase', 'Jina AI', 'NVIDIA NIM', 'Resend', 'Supabase'],
    liveUrl: 'https://news.umariqbal.in',
    image: '/newsletter_preview.png',
  },
  {
    id: 'store',
    title: 'Umar Iqbal Store',
    subtitle: 'Web, Automation & AI Solutions Studio',
    category: 'products',
    year: '2025',
    badge: '50+ Client Projects',
    description:
      'Freelance web development and automation studio delivering 50+ client projects end-to-end, backed by an internal operations dashboard for project tracking, revenue monitoring, and automated PDF receipt dispatch via Resend.',
    highlights: [
      '50+ custom web builds, business automations, and AI integrations delivered',
      'Automated PDF invoicing and live project status portal',
    ],
    stack: ['React', 'Next.js', 'Supabase', 'Resend', 'Stripe', 'Automations'],
    liveUrl: 'https://store.umariqbal.in',
    image: '/store_preview.png',
  },
  {
    id: 'ilpedia',
    title: 'ILPedia.com',
    subtitle: 'Global Ionic Liquid Research Platform & AI Chatbot',
    category: 'ai-research',
    year: '2024',
    badge: 'Full-Stack + ML',
    description:
      'Built the entire ilpedia.com platform from scratch to connect the global ionic liquid research community, complete with an integrated admin panel, domain-specific AI chatbot, and an ML model predicting ionic liquid properties and synthesis.',
    highlights: [
      'Full-stack React, Next.js, Supabase, Firebase, and GCP deployment',
      'Custom domain-trained AI assistant for researchers',
    ],
    stack: ['Next.js', 'React', 'Supabase', 'GCP', 'AI Chatbot', 'ML Modeling'],
    liveUrl: 'https://ilpedia.com',
  },
  {
    id: 'plant-disease',
    title: 'Plant Disease Detection System',
    subtitle: 'MobileNetV2 Transfer Learning (38 Classes)',
    category: 'ai-research',
    year: '2025',
    badge: '97.6% Val Accuracy',
    description:
      'Led a team of 5 to train a MobileNetV2 deep learning classifier across 54,000+ PlantVillage images covering 38 plant disease categories, deployed to Hugging Face Spaces.',
    highlights: [
      '97.6% validation accuracy using transfer learning on Google Colab',
      'Research paper in progress under faculty mentorship',
    ],
    stack: ['TensorFlow', 'Keras', 'MobileNetV2', 'Computer Vision', 'Hugging Face'],
  },
  {
    id: 'fake-news',
    title: 'Fake News Detection Pipeline',
    subtitle: 'Published NLP Research · 44,000+ Articles',
    category: 'ai-research',
    year: '2024',
    badge: '98.63% Accuracy',
    description:
      'Independently published NLP research pipeline combining custom stemming, stopword removal, and 5,000-feature TF-IDF vectorization with Logistic Regression to classify real vs. fake news.',
    highlights: [
      'Achieved 98.63% classification accuracy on 44,000+ news articles',
      'Published on ResearchGate (DOI: 10.13140/RG.2.2.25770.27844)',
    ],
    stack: ['Python', 'Scikit-learn', 'NLP', 'TF-IDF', 'Logistic Regression'],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'utokyo-gci',
    role: 'GCI World 2026 Student',
    org: 'Matsuo-Iwasawa Lab, University of Tokyo',
    period: 'Sep 2026 – Present',
    location: 'Tokyo, Japan · Remote',
    category: 'work',
    tag: 'Global Cohort',
    summary:
      'Selected for GCI World 2026, a competitive global data science & AI program run by Prof. Yutaka Matsuo and Assoc. Prof. Yusuke Iwasawa’s lab across 400+ universities worldwide.',
    bullets: [
      'Studying core data science and machine learning theory alongside real-world EDA, feature engineering, and ensemble modeling.',
      'Competing in international data science challenges and end-of-course assessments with a global cohort.',
    ],
    skills: ['Data Science', 'Machine Learning', 'EDA', 'Feature Engineering', 'Ensemble Methods'],
  },
  {
    id: 'newsletter-exp',
    role: 'Founder & Author',
    org: 'The UmarIqbal Newsletter',
    period: 'Mar 2026 – Present',
    location: 'New Delhi, India',
    category: 'work',
    tag: '1,000+ Readers',
    summary:
      'Built and operate a daily tech, AI, and science newsletter—from automated content scraping and LLM drafting to subscriber billing.',
    bullets: [
      'Engineered "Free Daily Dose" pipeline scraping topics via Jina AI API and generating articles with NVIDIA NIM LLMs.',
      'Hosted React + Firebase platform on Vercel with optimized cron-jobs, Resend/Brevo dispatch, and Razorpay billing.',
    ],
    skills: ['React', 'Firebase', 'Jina AI API', 'NVIDIA NIM', 'Resend', 'Razorpay'],
  },
  {
    id: 'acm-vp',
    role: 'Vice President, ACM Student Chapter',
    org: 'IILM University, Greater Noida',
    period: 'Oct 2025 – Present',
    location: 'Greater Noida, India',
    category: 'leadership',
    tag: 'Executive Lead',
    summary:
      'Leading the university technical community, building chapter infrastructure, and orchestrating campus-wide hackathons and workshops.',
    bullets: [
      'Developed and deployed the official ACM chapter website (iilm-gn.acm.org).',
      'Structured organizational hierarchy and led core student teams to run coding events and workshops.',
    ],
    skills: ['Leadership', 'Web Engineering', 'Hackathons', 'Community Building'],
  },
  {
    id: 'store-exp',
    role: 'Founder',
    org: 'Umar Iqbal Store',
    period: 'Jul 2025 – Present',
    location: 'New Delhi, India',
    category: 'work',
    tag: '50+ Client Builds',
    summary:
      'Freelance web development and AI automation studio delivering end-to-end production systems for clients.',
    bullets: [
      'Delivered 50+ client web projects using React and modern full-stack architectures.',
      'Built an internal operations dashboard for project status, revenue tracking, and automated PDF receipts via Resend.',
    ],
    skills: ['React', 'Next.js', 'Supabase', 'Resend', 'Full-Stack Delivery'],
  },
  {
    id: 'outlier',
    role: 'Frontend AI Chat Model Refiner',
    org: 'Outlier',
    period: 'Jun 2025 – Jul 2025',
    location: 'New Delhi, India · Remote',
    category: 'work',
    tag: 'AI Evaluation',
    summary:
      'Evaluated and refined frontend-facing AI chat model outputs for correctness, clarity, and code quality across diverse prompt categories.',
    bullets: [
      'Provided structured RLHF/evaluation feedback to improve model training data and reliability.',
    ],
    skills: ['LLM Evaluation', 'Frontend Engineering', 'Prompt Analysis'],
  },
  {
    id: 'ninzae-exp',
    role: 'Founder',
    org: 'Ninzae',
    period: 'Oct 2024 – Present',
    location: 'New Delhi, India',
    category: 'work',
    tag: 'EdTech Startup',
    summary:
      'Founded and engineered an AI-powered educational platform serving engineering students with exam prep and career tools.',
    bullets: [
      'Built Exam Gennie (AI PYQ analyzer predicting sample test papers) and a Resume Builder with prompts for 200+ companies.',
      'Integrated PayPal & Razorpay payments alongside student dashboards, leaderboards, and learning roadmaps.',
    ],
    skills: ['Next.js', 'React', 'Firebase', 'AI Tools', 'PayPal', 'Razorpay'],
  },
  {
    id: 'ilpedia-exp',
    role: 'Full Stack Developer & AI Model Trainer',
    org: 'ILPedia.com',
    period: 'Jun 2024 – Present',
    location: 'Remote',
    category: 'work',
    tag: 'Research Platform',
    summary:
      'Built ilpedia.com from scratch to connect the global ionic liquid research community with custom admin tooling and AI.',
    bullets: [
      'Engineered platform with React, Next.js, Supabase, Firebase, and GCP, plus a custom integrated admin panel.',
      'Built a domain-specific AI chatbot and am developing an ML model to predict ionic liquid properties and synthesis.',
    ],
    skills: ['React', 'Next.js', 'Supabase', 'Firebase', 'GCP', 'Machine Learning'],
  },
  {
    id: 'sih-coord',
    role: 'Lead Student Coordinator — Internal SIH',
    org: 'IILM University, Greater Noida',
    period: 'Sep 2025 – Oct 2025',
    location: 'Greater Noida, India',
    category: 'leadership',
    tag: '1,500+ Students',
    summary:
      'Directed organization, technical infrastructure, mentoring sessions, and faculty evaluation for the Internal Smart India Hackathon.',
    bullets: [
      'Achieved record campus engagement coordinating participation for 1,500+ students across cross-functional teams.',
    ],
    skills: ['Event Operations', 'Technical Infrastructure', 'Team Leadership'],
  },
  {
    id: 'aspire-fellow',
    role: 'Aspire Leader Program Fellow & Alumni',
    org: 'Aspire Institute',
    period: 'Mar 2025 – Present',
    location: 'Cambridge, MA · Remote',
    category: 'leadership',
    tag: 'Top 22% Global',
    summary:
      'Selected from 25,000+ global applicants as one of 5,500 graduates of the Harvard-founded leadership curriculum.',
    bullets: [
      'Completed global leadership & social impact curriculum and attended masterclasses by leaders like Kunal Bahl (Snapdeal).',
    ],
    skills: ['Global Leadership', 'Venture Thinking', 'Social Impact'],
  },
  {
    id: 'gssoc-ambassadors',
    role: 'Open Source Contributor & Campus Ambassador',
    org: 'GSSoC · MyGov India · NSS IIT Delhi (Kaizen ’25)',
    period: 'Nov 2024 – Jan 2026',
    location: 'India',
    category: 'leadership',
    tag: 'Community & OSS',
    summary:
      'Contributed to open-source repositories in GirlScript Summer of Code and led campus outreach for MyGov India and NSS IIT Delhi.',
    bullets: [
      'Fixed issues, refactored features across OSS repos (GSSoC), and organized digital literacy & civic outreach drives.',
    ],
    skills: ['Open Source', 'Git/GitHub', 'Public Outreach', 'Campus Leadership'],
  },
  {
    id: 'iilm-btech',
    role: 'B.Tech in Computer Science & Engineering',
    org: 'IILM University, Greater Noida',
    period: 'Aug 2024 – Jul 2028',
    location: 'Greater Noida, India',
    category: 'education',
    tag: 'Data Science & Big Data',
    summary:
      '3rd-year undergraduate specializing in Data Science and Big Data Analytics while founding and shipping multiple AI products.',
    bullets: [
      'Core coursework in Data Structures, Algorithms, Machine Learning, AI, and Big Data Analytics.',
    ],
    skills: ['Data Structures', 'Algorithms', 'Machine Learning', 'Big Data Analytics'],
  },
  {
    id: 'harvard-stanford',
    role: 'CS50 Scholar (3x) & IoT Learner',
    org: 'Harvard University (HarvardX) & Stanford Online',
    period: 'Oct 2024 – Nov 2025',
    location: 'Online',
    category: 'education',
    tag: '4 Certifications',
    summary:
      'Completed Harvard’s CS50x (Computer Science), CS50P (Python), and CS50AI (Artificial Intelligence), plus Stanford Online’s Introduction to IoT.',
    bullets: [
      'Built capstone projects including a Web-Based Stock Manager (CS50x), Secure Password Manager (CS50P), and AI search/NLP agents (CS50AI).',
    ],
    skills: ['C', 'Python', 'SQL', 'Neural Networks', 'IoT Systems'],
  },
];

export const publications: PublicationItem[] = [
  {
    title: 'Carbon-Aware Scheduling for Phase-Disaggregated LLM Inference in Cloud and Serverless Platforms',
    venue: 'IEEE T-SUSC / Elsevier (Final-Review Manuscript & SimPy Suite)',
    status: 'Research & Simulation',
    metric: '3,510+ SimPy Runs',
    description:
      'Models prefill/decode disaggregation, KV-cache WAN transfer crossovers, GPU checkpoint cold starts (10.3–84.0 s), and embodied carbon under ISO/IEC 21031:2024 SCI.',
    link: 'https://github.com/UmarIqbal000/carbon-aware-llm-scheduling',
    linkLabel: 'View Paper & Code',
    tags: ['LLM Inference', 'Carbon-Aware Computing', 'SimPy', 'ISO 21031'],
  },
  {
    title: 'Fake News Detection using NLP & Statistical Text Classification',
    venue: 'ResearchGate Independent Publication',
    status: 'Published · DOI: 10.13140/RG.2.2.25770.27844',
    metric: '98.63% Accuracy',
    description:
      'Designed a Python NLP pipeline (stemming, stopword removal, 5,000-feature TF-IDF, Logistic Regression) evaluated across 44,000+ news articles.',
    tags: ['NLP', 'Text Classification', 'TF-IDF', 'Scikit-learn'],
  },
  {
    title: 'Plant Disease Detection using Transfer Learning (MobileNetV2)',
    venue: 'Faculty-Mentored Team Research (5 Members)',
    status: 'Paper in Progress',
    metric: '97.6% Val Accuracy',
    description:
      'Trained a MobileNetV2 CNN across 54,000+ PlantVillage images to classify 38 plant disease categories, deployed live on Hugging Face Spaces.',
    tags: ['Computer Vision', 'MobileNetV2', 'Deep Learning', 'TensorFlow'],
  },
];

export const skillGroups = [
  {
    title: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'C', 'Java', 'Dart', 'HTML / CSS'],
  },
  {
    title: 'AI, ML & Data Science',
    items: [
      'PyTorch',
      'TensorFlow',
      'Keras',
      'Scikit-learn',
      'HuggingFace',
      'NLP & LLMs',
      'Computer Vision',
      'NumPy / Pandas / GeoPandas',
    ],
  },
  {
    title: 'AI APIs & Local Inference',
    items: [
      'Claude API',
      'Gemini API',
      'ChatGPT API',
      'Ollama (Local LLMs)',
      'faster-whisper',
      'MediaPipe',
      'NVIDIA NIM',
      'Jina AI API',
    ],
  },
  {
    title: 'Frontend & Mobile',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Vite', 'Flutter'],
  },
  {
    title: 'Backend, Cloud & Ops',
    items: [
      'FastAPI',
      'Node.js',
      'Supabase',
      'Firebase',
      'Google Cloud (18x)',
      'AWS Foundations',
      'Docker',
      'Vercel & Cron-jobs',
      'n8n',
      'Resend & Razorpay',
    ],
  },
];

export const certifications: CertItem[] = [
  {
    title: 'Google Cloud Skill Boost — Rank #1 Silver League',
    issuer: 'Google Cloud',
    detail: '15,320 League pts · 17,950 cumulative · 18x GCP Certified',
  },
  {
    title: '3x CS50 Certified (CS50x, CS50P, CS50AI)',
    issuer: 'Harvard University (HarvardX)',
    detail: 'Computer Science, Python Programming & AI with Python',
    image: '/Screenshot 2025-11-25 174110.png',
  },
  {
    title: 'AWS Cloud Foundations',
    issuer: 'Amazon Web Services',
    detail: 'Cloud architecture, compute, storage & security',
    image: '/Screenshot 2025-11-25 174050.png',
  },
  {
    title: 'Python AD141-RHA',
    issuer: 'Red Hat',
    detail: 'Enterprise Python development',
    image: '/Screenshot 2025-11-25 174433.png',
  },
  {
    title: 'Introduction to Data Science',
    issuer: 'Cisco',
    detail: 'Data analytics & statistical foundations',
  },
  {
    title: 'Introduction to Internet of Things',
    issuer: 'Stanford Online',
    detail: 'Sensors, connectivity protocols & edge computing',
  },
  {
    title: 'Aspire Leaders Program Alumni (ALP’25)',
    issuer: 'Aspire Institute',
    detail: '5,500 graduates from 25,000+ global applicants',
    image: '/Screenshot 2025-11-25 174336.png',
  },
  {
    title: 'GDG Solution Challenge & Bring AI to Work',
    issuer: 'Google Developer Groups / Workspace',
    detail: 'Applied AI & solution engineering',
    image: '/Screenshot 2025-11-25 174236.png',
  },
];

export const credentialGallery = [
  { src: '/Screenshot 2025-11-25 174050.png', title: 'AWS Cloud Foundations' },
  { src: '/Screenshot 2025-11-25 174110.png', title: 'CS50AI — Harvard University' },
  { src: '/Screenshot 2025-11-25 174151.png', title: 'Cloud Computing — Infosys' },
  { src: '/Screenshot 2025-11-25 174236.png', title: 'GDG Solution Challenge' },
  { src: '/Screenshot 2025-11-25 174316.png', title: 'Bring AI to Work — Google' },
  { src: '/Screenshot 2025-11-25 174336.png', title: 'Aspire Leaders Program' },
  { src: '/Screenshot 2025-11-25 174433.png', title: 'Python AD141-RHA — Red Hat' },
  { src: '/Screenshot 2025-11-25 174656.png', title: 'CS50x — Harvard University' },
  { src: '/Screenshot 2025-11-25 174528.png', title: "Kaizen'25 — IIT Delhi" },
  { src: '/Screenshot 2025-11-25 174821.png', title: 'Data Visualisation — Tata' },
];
