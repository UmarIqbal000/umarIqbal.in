export const siteMeta = {
  name: 'Umar Iqbal',
  url: 'https://www.umariqbal.in',
  title: 'Umar Iqbal — AI products and research systems',
  description:
    'Data science student, founder, and researcher in Greater Noida building on-device AI tools and empirical ML systems.',
  email: 'umariq.cse@gmail.com',
  location: 'Greater Noida, India',
  university: 'IILM University, Greater Noida',
  degree: 'B.Tech CSE (Data Science and Big Data Analytics), 2024 to 2028',
  portrait: {
    src: '/images/portrait.webp',
    alt: 'Black-and-white portrait of Umar Iqbal seated',
    width: 800,
    height: 1000,
    source: 'public/Gemini_Generated_Image_7mgti7mgti7mgti7.png',
  },
  hero: {
    animatedPrefix: 'I build AI that runs ',
    correctedPhrase: 'in the cloud, no wait,',
    finalSentence: 'I build AI that runs on ordinary hardware, and I show the numbers.',
    contextLine: 'Umar Iqbal. Data science student, founder and researcher in Greater Noida.',
  },
  nav: [
    { label: 'Work', href: '/#work' },
    { label: 'Index', href: '/#index' },
    { label: 'Path', href: '/#path' },
    { label: 'Contact', href: '/#contact' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/UmarIqbal000' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/umariqbal000/' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/UmarIqbal000/' },
    { label: 'X', href: 'https://x.com/UmarIqbal000' },
  ],
  about: [
    'I am a B.Tech Computer Science student at IILM University in Greater Noida, specializing in Data Science and Big Data Analytics. Most of my work sits between applied machine learning and the desktop or web software needed to put a model in front of someone.',
    'I prefer software that runs locally, measures its own errors, and publishes its baselines. When a model fails on a new hospital camera or a carbon-aware router trades latency for cleaner power, I want the trade-off visible on screen.',
    'Outside coursework, I run Ninzae for engineering students, publish The UmarIqbal Newsletter, build client web systems through Umar Iqbal Store, and serve as Vice President of our ACM Student Chapter.',
  ],
  toolsNarrative:
    'I write Python with PyTorch, scikit-learn, SimPy, and FastAPI for training pipelines, simulations, and local media workers. On the desktop and web I use Tauri 2 with Rust for Utter, and Next.js, React, TypeScript, and Tailwind CSS across web products. For data, email, and deployment I rely on Supabase, Firebase, Google Cloud, Docker, Resend, and Vercel.',
  contactHeading: 'Have a hard problem, a research question, or a product to ship?',
} as const;
