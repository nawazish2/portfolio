export interface ProjectItem {
  num: string
  slug: string
  title: string
  category: string
  oneLiner: string
  highlight: string
  stack: string[]
  live?: string
  liveLabel?: string
  github: string
}

export interface OssPr {
  repo: string
  pr: string
  prUrl: string
  summary: string
}

export const PROJECTS: ProjectItem[] = [
  {
    num: '01',
    slug: 'arjuna-agri',
    title: 'Arjuna Agri',
    category: 'AI · Web App',
    oneLiner: 'AI farming assistant for Indian farmers — soil analysis, crop disease photo detection, and irrigation planning.',
    highlight: 'Groq (Llama 3.3 70B) with automatic Gemini fallback, 24h caching & key rotation.',
    stack: ['Next.js', 'TypeScript', 'Gemini API', 'Groq', 'Supabase'],
    live: 'https://arjuna-agri.vercel.app',
    liveLabel: 'live ↗',
    github: 'https://github.com/nawazish2/arjunaAgri',
  },
  {
    num: '02',
    slug: 'cuprim',
    title: 'Cuprim',
    category: 'macOS · Native',
    oneLiner: 'Native macOS menu-bar tracker for Claude, Codex, Cursor, and Grok AI quotas.',
    highlight: 'Local-only SwiftUI + AppKit utility — zero backend, zero telemetry.',
    stack: ['Swift', 'SwiftUI', 'AppKit'],
    live: 'https://github.com/nawazish2/cuprim/releases/latest',
    liveLabel: 'release ↗',
    github: 'https://github.com/nawazish2/cuprim',
  },
  {
    num: '03',
    slug: 'campusforms',
    title: 'CampusForms',
    category: 'Full-Stack',
    oneLiner: 'Campus form builder with 10 question types, 14 templates, and a public notice board.',
    highlight: 'Server-enforced anonymity (never stores name, email, or IP) with flood limits.',
    stack: ['Next.js', 'TypeScript', 'Convex', 'Tailwind CSS'],
    live: 'https://campusforms.vercel.app',
    liveLabel: 'live ↗',
    github: 'https://github.com/nawazish2/campusforms',
  },
  {
    num: '04',
    slug: 'parkit',
    title: 'ParkIt',
    category: 'Full-Stack · Realtime',
    oneLiner: 'Real-time smart parking platform with 3 role-based portals and 22 REST endpoints.',
    highlight: 'Sub-second Socket.io slot updates and HMAC SHA-256 verified Razorpay payments.',
    stack: ['React', 'TypeScript', 'Node.js', 'Socket.io', 'MySQL'],
    live: 'https://parkit-kappa.vercel.app/',
    liveLabel: 'live ↗',
    github: 'https://github.com/nawazish2/parkit',
  },
  {
    num: '05',
    slug: 'chai-tailwind',
    title: 'ChaiTailwind',
    category: 'From Scratch',
    oneLiner: 'Utility-first CSS engine built from scratch that parses chai-* classes straight through DOM APIs.',
    highlight: 'Zero-dependency parser and live DOM composition pipeline.',
    stack: ['JavaScript', 'DOM APIs'],
    live: 'https://nawazish2.github.io/chai-tailwind',
    liveLabel: 'demo ↗',
    github: 'https://github.com/nawazish2/chai-tailwind',
  },
]

export const OSS_PRS: OssPr[] = [
  {
    repo: 'libredb/libredb-studio',
    pr: '#989',
    prUrl: 'https://github.com/libredb/libredb-studio/pull/989',
    summary: 'Disclosed proxy-recorded denial omissions in the Admin Audit security surface.',
  },
  {
    repo: 'xevrion/breakscale',
    pr: '#56',
    prUrl: 'https://github.com/xevrion/breakscale/pull/56',
    summary: 'Fixed load-balancer admission control to route strictly through active pools.',
  },
  {
    repo: 'xevrion/breakscale',
    pr: '#71',
    prUrl: 'https://github.com/xevrion/breakscale/pull/71',
    summary: 'Added backpressure-aware fix suggestions for overloaded system components.',
  },
  {
    repo: 'ConvoBrains/zero-cost-crm',
    pr: '#89',
    prUrl: 'https://github.com/ConvoBrains/zero-cost-crm/pull/89',
    summary: 'Built Settings UI editor for championStatusToStage pipeline mapping.',
  },
  {
    repo: 'navyabijoy/invisible-notes',
    pr: '#27',
    prUrl: 'https://github.com/navyabijoy/invisible-notes/pull/27',
    summary: 'Fixed default-width toolbar overflow so editor controls stay visible.',
  },
  {
    repo: 'navyabijoy/invisible-notes',
    pr: '#11',
    prUrl: 'https://github.com/navyabijoy/invisible-notes/pull/11',
    summary: 'Shipped monospace font toggle in the note editor toolbar.',
  },
]
