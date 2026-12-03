export interface ProjectItem {
  num: string
  slug: 'labexam-ai' | 'cuprim' | 'parkit'
  figLabel: string
  plateTag: string
  title: string
  category: string
  oneLiner: string
  highlight: string
  stack: string[]
  live?: string
  liveLabel?: string
  github: string
}

export interface OssRepoGroup {
  repo: string
  prs: {
    label: string
    url: string
  }[]
  summary: string
}

export const PROJECTS: ProjectItem[] = [
  {
    num: '01',
    slug: 'labexam-ai',
    figLabel: 'FIG. 01 · SANDBOX + VIVA',
    plateTag: 'AI · EDTECH',
    title: 'LabExam AI',
    category: 'AI · EdTech',
    oneLiner:
      'Cheat-resistant lab exams — unique question per student, Docker hidden-test grading, copy & AI detector, and a voice viva on their code.',
    highlight:
      'Teacher signs off every final mark after reviewing the sandbox test results and voice viva transcript.',
    stack: ['FastAPI', 'React', 'Docker', 'Python'],
    github: 'https://github.com/nawazish2/labexam-ai',
  },
  {
    num: '02',
    slug: 'cuprim',
    figLabel: 'FIG. 02 · MACOS MENU BAR',
    plateTag: 'SWIFT · NATIVE',
    title: 'Cuprim',
    category: 'macOS · Native',
    oneLiner:
      'Native macOS menu-bar utility for tracking Claude, Codex, Cursor, and Grok AI quotas locally with zero backend.',
    highlight:
      'Built purely in SwiftUI + AppKit with zero telemetry and instant menu-bar popover inspection.',
    stack: ['Swift', 'SwiftUI', 'AppKit'],
    live: 'https://github.com/nawazish2/cuprim/releases/latest',
    liveLabel: 'release ↗',
    github: 'https://github.com/nawazish2/cuprim',
  },
  {
    num: '03',
    slug: 'parkit',
    figLabel: 'FIG. 03 · REALTIME SLOT MAP',
    plateTag: 'FULL-STACK',
    title: 'ParkIt',
    category: 'Full-Stack · Realtime',
    oneLiner:
      'Real-time smart parking platform with 3 role-based portals, 22 REST endpoints, Socket.io slot sync, and Razorpay checkout.',
    highlight:
      'Sub-second live bay updates over WebSockets with HMAC SHA-256 verified payment webhooks.',
    stack: ['React', 'Node', 'Socket.io', 'MySQL'],
    live: 'https://parkit-kappa.vercel.app/',
    liveLabel: 'live ↗',
    github: 'https://github.com/nawazish2/parkit',
  },
]

export const OSS_GROUPS: OssRepoGroup[] = [
  {
    repo: 'libredb/libredb-studio',
    prs: [{ label: '#989', url: 'https://github.com/libredb/libredb-studio/pull/989' }],
    summary: 'Disclosed proxy-recorded denial omissions in the Admin Audit security surface.',
  },
  {
    repo: 'ConvoBrains/zero-cost-crm',
    prs: [{ label: '#89', url: 'https://github.com/ConvoBrains/zero-cost-crm/pull/89' }],
    summary: 'Built Settings UI editor for championStatusToStage pipeline mapping.',
  },
  {
    repo: 'xevrion/breakscale',
    prs: [
      { label: '#56', url: 'https://github.com/xevrion/breakscale/pull/56' },
      { label: '#71', url: 'https://github.com/xevrion/breakscale/pull/71' },
    ],
    summary: 'Fixed load-balancer admission control & added backpressure-aware fix suggestions.',
  },
  {
    repo: 'navyabijoy/invisible-notes',
    prs: [
      { label: '#27', url: 'https://github.com/navyabijoy/invisible-notes/pull/27' },
      { label: '#11', url: 'https://github.com/navyabijoy/invisible-notes/pull/11' },
    ],
    summary: 'Fixed default-width toolbar overflow & shipped monospace font toggle.',
  },
]
