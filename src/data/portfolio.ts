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
    slug: 'labexam-ai',
    title: 'LabExam AI',
    category: 'AI · EdTech',
    oneLiner:
      'AI platform for cheat-resistant lab practical exams — unique question per student, hidden tests, and a voice viva on their code.',
    highlight:
      'Dockerized code sandbox for hidden-test grading, copy checker, and AI-code detector guiding a targeted voice viva — teacher signs off every mark.',
    stack: ['FastAPI', 'React', 'TypeScript', 'Docker', 'Python'],
    github: 'https://github.com/nawazish2/labexam-ai',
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
