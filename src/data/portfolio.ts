export const LINKS = {
  email: 'knawazish153@gmail.com',
  github: 'https://github.com/nawazish2',
  x: 'https://x.com/nawazish_khan1',
  linkedin: 'https://www.linkedin.com/in/nawazishkhan8/',
  cuprim: 'https://github.com/nawazish2/cuprim',
  labexam: 'https://github.com/nawazish2/labexam-ai',
  chaiTailwind: 'https://nawazish2.github.io/chai-tailwind',
}

export interface ProjectItem {
  slug: 'labexam-ai' | 'cuprim' | 'parkit'
  title: string
  oneLiner: string
  live?: string
  liveLabel?: string
  github: string
}

export interface OssRepoGroup {
  repo: string
  name?: string
  prs: {
    label: string
    detail: string
    url: string
  }[]
  summary: string
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'labexam-ai',
    title: 'LabExam AI',
    oneLiner: 'Coding exams with automated grading and a spoken viva based on your code.',
    github: 'https://github.com/nawazish2/labexam-ai',
  },
  {
    slug: 'cuprim',
    title: 'Cuprim',
    oneLiner: 'Four AI usage limits, one Mac menu bar. Everything stays on your Mac.',
    live: 'https://github.com/nawazish2/cuprim/releases/latest',
    liveLabel: 'release ↗',
    github: 'https://github.com/nawazish2/cuprim',
  },
  {
    slug: 'parkit',
    title: 'ParkIt',
    oneLiner: 'Find, reserve and pay for an open parking spot on a live map.',
    live: 'https://parkit-kappa.vercel.app/',
    liveLabel: 'live ↗',
    github: 'https://github.com/nawazish2/parkit',
  },
]

export const OSS_GROUPS: OssRepoGroup[] = [
  {
    repo: 'assistant-ui/assistant-ui',
    prs: [{ label: '#11527', detail: 'Keep backticks inside Slack diagram blocks', url: 'https://github.com/assistant-ui/assistant-ui/pull/11527' }],
    summary: 'Fixed diagrams that broke Slack code blocks.',
  },
  {
    repo: 'middleapi/orpc',
    name: 'oRPC',
    prs: [{ label: '#2554', detail: 'Show how to inject NestJS providers with forRootAsync', url: 'https://github.com/middleapi/orpc/pull/2554' }],
    summary: 'Documented NestJS dependency injection for middleware.',
  },
  {
    repo: 'libredb/libredb-studio',
    prs: [{ label: '#989', detail: 'Explain missing proxy denials in the admin audit log', url: 'https://github.com/libredb/libredb-studio/pull/989' }],
    summary: 'Clarified which blocked requests the audit log omits.',
  },
  {
    repo: 'ConvoBrains/zero-cost-crm',
    prs: [{ label: '#89', detail: 'Map champion statuses to pipeline stages', url: 'https://github.com/ConvoBrains/zero-cost-crm/pull/89' }],
    summary: 'Built a settings editor for pipeline stages.',
  },
  {
    repo: 'workersio/breakscale',
    prs: [
      { label: '#56', detail: 'Enforce load balancer capacity limits', url: 'https://github.com/workersio/breakscale/pull/56' },
      { label: '#71', detail: 'Suggest a fix for overloaded components', url: 'https://github.com/workersio/breakscale/pull/71' },
    ],
    summary: 'Fixed capacity limits and suggested fixes for overloaded services.',
  },
  {
    repo: 'navyabijoy/invisible-notes',
    prs: [
      { label: '#27', detail: 'Keep toolbar controls visible on narrow notes', url: 'https://github.com/navyabijoy/invisible-notes/pull/27' },
      { label: '#11', detail: 'Add a monospace toggle to the toolbar', url: 'https://github.com/navyabijoy/invisible-notes/pull/11' },
    ],
    summary: 'Fixed toolbar overflow and added a monospace option.',
  },
]

export const MERGED_COUNT = OSS_GROUPS.reduce((count, group) => count + group.prs.length, 0)
