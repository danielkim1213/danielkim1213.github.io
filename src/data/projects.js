// Featured projects get a demo video. Set ONE of:
//   youtubeId: 'abc123XYZ'          (YouTube video ID)
//   video: 'videos/outliner.mp4'    (file placed in public/videos/)
//   poster: 'videos/outliner.jpg'   (optional still shown before a local video plays)
// With no video the card is shown as text only.
// hidden: true → the project is not rendered on the site.
export const featuredProjects = [
  {
    id: 'outliner',
    title: 'Outliner.study',
    period: 'Oct 2026 – present',
    tagline:
      "Turns a term's course-outline PDFs into a weekly schedule, a grade calculator and a course assistant that answers only from the outline.",
    highlights: [
      'Reads outlines with pdf.js, running Tesseract OCR on regions with no text layer and sending scans to a vision model. Gemini returns schema-constrained JSON that is validated, repaired on retry and escalated to a fallback model.',
      'Builds a weekly calendar with exams and deadline countdowns, and a grade calculator that handles “better of two schemes” marking and answers “what do I need on the final?”.',
      'RAG assistant with in-browser BM25 retrieval: each claim must cite outline lines, quotes are cut from the outline itself, and an LLM grounding check drops unsupported answers. Reweights grades when a student reports a missed assessment.',
      'Serverless API on Vercel with Upstash Redis for result caching, per-device rate limits and daily / monthly spend caps; React Native (Expo) mobile port.',
    ],
    stack: [
      'TypeScript',
      'React',
      'Node.js',
      'Gemini API',
      'pdf.js',
      'Tesseract.js',
      'Upstash Redis',
      'Vercel',
      'Expo',
    ],
    links: [
      { label: 'Live site', href: 'https://outliner.study' },
      { label: 'GitHub', href: 'https://github.com/danielkim1213/outliner' },
    ],
    youtubeId: '',
    video: '',
    poster: '',
  },
  {
    id: 'ow-aim-analysis',
    title: 'OW Aim Analysis',
    period: 'Dec 2026 – present',
    tagline:
      'Desktop app that measures a player’s aim in Overwatch from screen recordings alone — no game-memory reads, code injection or overlays.',
    highlights: [
      'Recovers per-frame camera yaw and pitch with feature tracking and rotation RANSAC, after filtering repeated frames from game / OBS frame drops.',
      'Finds every shot by OCR-reading the ammo counter and decoding it with a Viterbi model; attributes hits to individual shots from hit markers, crosshair position and per-recording marker latency.',
      'Trained a YOLO enemy detector with a built-in labelling tool: auto-proposed boxes, uncertainty-first review order and a held-out evaluation against the rule-based baseline.',
      'Produces an HTML report (accuracy, headshot rate, per-burst accuracy, flick and tracking metrics) and slowed-down replay clips with an aim HUD. PySide6 app drives OBS over WebSocket.',
    ],
    stack: ['Python', 'OpenCV', 'NumPy', 'PyTorch', 'Ultralytics YOLO', 'PySide6', 'OBS WebSocket', 'pytest'],
    links: [{ label: 'GitHub', href: 'https://github.com/danielkim1213/OW_aim_analysis' }],
    youtubeId: '',
    video: '',
    poster: '',
  },
  {
    id: 'hackathon-digital-health',
    title: 'Hackathon — Digital Health Data',
    period: '',
    tagline: 'Team project exploring digital health datasets and presentation of findings.',
    highlights: [],
    stack: [],
    links: [],
    youtubeId: 'SZShsA13kK0',
    hidden: true,
  },
];

export const otherProjects = [
  {
    id: 'derivative-calculator',
    title: 'Derivative Calculator',
    period: 'Jan – Apr 2023',
    description:
      'Team of four. Web app that computes derivatives and graphs them in real time, written in the purely functional language Elm; refined through user testing with calculus students.',
    stack: ['Elm', 'Functional programming'],
  },
  {
    id: 'set-hacks',
    title: 'SET.Hacks() — 1st place',
    period: 'Aug 2021',
    description:
      'Led a team that won first place with a responsive web app built for a given user persona.',
    stack: ['HTML / CSS', 'JavaScript'],
  },
];
