import { useCallback, useEffect, useRef, useState } from 'react'
import { DelhiMetroScene } from './components/DelhiMetroScene'
import { DelhiStamp } from './components/DelhiStamp'
import { HoverPreviewLink } from './components/HoverPreviewLink'
import { LetterpressFilter } from './components/LetterpressFilter'
import { ProjectsSection } from './components/ProjectsSection'
import {
  GlobeDoodle,
  KulhadChaiDoodle,
  MiniIndiaGateIcon,
  PencilLink,
  RedPencilSwoosh,
  SparkDoodle,
} from './components/RedPencilMarks'
import { shuffleTo } from './utils/shuffleText'

const LINKS = {
  email: 'knawazish153@gmail.com',
  github: 'https://github.com/nawazish2',
  x: 'https://x.com/nawazish_khan1',
  linkedin: 'https://www.linkedin.com/in/nawazishkhan8/',
  cuprim: 'https://github.com/nawazish2/cuprim',
  labexam: 'https://github.com/nawazish2/labexam-ai',
  chaiTailwind: 'https://nawazish2.github.io/chai-tailwind',
}

function formatDelhiTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return '13:25'
  }
}

export default function App() {
  const [emailText, setEmailText] = useState('email')
  const [copied, setCopied] = useState(false)
  const [dusk, setDusk] = useState(false)
  const [delhiTime, setDelhiTime] = useState(formatDelhiTime)
  const cancelShuffleRef = useRef<(() => void) | null>(null)
  const timerRef = useRef<number | null>(null)

  const toggleDusk = useCallback(() => {
    setDusk((prev) => !prev)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = dusk ? 'dusk' : 'morning'
  }, [dusk])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.key === 'd' || e.key === 'D') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const tag = (e.target as HTMLElement | null)?.tagName
        if (tag === 'INPUT' || tag === 'TEXTAREA') return
        toggleDusk()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [toggleDusk])

  useEffect(() => {
    const id = window.setInterval(() => {
      setDelhiTime(formatDelhiTime())
    }, 15_000)
    return () => window.clearInterval(id)
  }, [])

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(LINKS.email).catch(() => {})
    setCopied(true)
    cancelShuffleRef.current?.()
    cancelShuffleRef.current = shuffleTo('copied!', setEmailText, 280)

    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      setCopied(false)
      cancelShuffleRef.current?.()
      cancelShuffleRef.current = shuffleTo('email', setEmailText, 260)
    }, 1800)
  }

  return (
    <div id="top" className="relative w-full overflow-x-hidden bg-[var(--bg)] text-[var(--ink)] transition-colors duration-500">
      <LetterpressFilter dusk={dusk} />

      {/* FIRST VIEWPORT: Pure, Uncluttered Delhi Sketchbook Hero */}
      <div className="flex min-h-dvh w-full flex-col justify-between">
        <main className="og-main mx-auto flex w-full max-w-[1040px] flex-1 flex-col justify-start px-6 pt-7 sm:px-10 sm:pt-14 md:px-12 md:pt-20 lg:pt-24">
          <div className="flex w-full flex-col justify-between gap-7 md:flex-row md:items-start md:gap-12">
            {/* Left Personal Editorial Column */}
            <div className="flex max-w-[630px] flex-col gap-5 sm:gap-7">
              <header className="reveal reveal-1 flex items-start justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex flex-col gap-0.5">
                    <h1 className="ink-press font-editorial text-[34px] font-normal leading-[40px] tracking-[-0.025em] text-[var(--ink)] sm:text-[48px] sm:leading-[54px]">
                      Nawazish
                    </h1>
                    <RedPencilSwoosh className="w-[164px] sm:w-[224px]" />
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <MiniIndiaGateIcon />
                    <span className="font-mono-label text-[10px] font-medium tracking-[0.04em] text-[var(--muted)] sm:text-[11px]">
                      New Delhi, India
                    </span>
                    <span className="font-mono-label text-[10.5px] text-[var(--subtle)] opacity-60">·</span>
                    <span className="font-mono-label text-[10px] tracking-[0.04em] text-[var(--subtle)] sm:text-[11px]">
                      {delhiTime} IST
                    </span>
                    <span className="font-mono-label hidden text-[11px] text-[var(--subtle)] opacity-60 sm:inline">·</span>
                    <span className="font-mono-label hidden text-[11px] tracking-[0.04em] text-[var(--subtle)] sm:inline">
                      28.6139° N
                    </span>
                  </div>
                </div>

                {/* Compact Stamp on Mobile (tap to toggle Delhi Dusk) */}
                <div className="md:hidden">
                  <DelhiStamp compact dusk={dusk} onToggleDusk={toggleDusk} />
                </div>
              </header>

              {/* Rewritten Authentic Editorial Bio */}
              <section className="ink-press flex flex-col gap-4 pt-0.5 text-[16px] leading-[1.68] text-[var(--ink)] sm:gap-6 sm:pt-1 sm:text-[20px] sm:leading-[1.68]">
                <p className="reveal reveal-2">
                  I build{' '}
                  <span className="inline-flex items-baseline gap-1.5 whitespace-nowrap">
                    <GlobeDoodle />
                    <PencilLink href="#projects" variant={0}>
                      AI web apps
                    </PencilLink>
                  </span>{' '}
                  &amp; native{' '}
                  <HoverPreviewLink href={LINKS.cuprim} variant={2} preview="cuprim" dusk={dusk}>
                    macOS apps
                  </HoverPreviewLink>{' '}
                  — obsessing over clean interfaces and fast, reliable software.
                </p>

                <p className="reveal reveal-3">
                  Lately I&apos;ve been contributing to{' '}
                  <span className="inline-flex items-baseline gap-1.5 whitespace-nowrap">
                    <SparkDoodle />
                    <HoverPreviewLink href="#open-source" variant={1} preview="oss" dusk={dusk}>
                      open-source
                    </HoverPreviewLink>
                  </span>{' '}
                  and shipping{' '}
                  <PencilLink href={LINKS.labexam} variant={2}>
                    LabExam AI
                  </PencilLink>{' '}
                  — mostly late at night with{' '}
                  <span className="inline-flex items-baseline gap-1.5 whitespace-nowrap">
                    <KulhadChaiDoodle />
                    <HoverPreviewLink href={LINKS.chaiTailwind} variant={0} preview="chai" dusk={dusk}>
                      kulhad chai.
                    </HoverPreviewLink>
                  </span>
                </p>

                <p className="reveal reveal-4">
                  Say hi via{' '}
                  <span className="inline-flex items-baseline">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      title={`Copy ${LINKS.email}`}
                      className="circled-link px-[7px] font-editorial text-inherit focus:outline-none"
                    >
                      <svg
                        className="pointer-events-none absolute -left-[1px] -top-[3px] h-[calc(100%+7px)] w-[calc(100%+2px)] overflow-visible"
                        viewBox="0 0 72 36"
                        preserveAspectRatio="none"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M12 6 C28 1 60 2 68 13 C73 22 58 32 34 33 C12 34 2 25 4 15 C6 8 18 4 32 4"
                          stroke={copied ? 'var(--neem)' : 'var(--sandstone)'}
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className={copied ? 'text-[var(--neem)]' : ''}>{emailText}</span>
                    </button>
                    <span>,</span>
                  </span>{' '}
                  browse my{' '}
                  <span className="inline-flex items-baseline">
                    <PencilLink href={LINKS.github} variant={1}>
                      github
                    </PencilLink>
                    <span>,</span>
                  </span>{' '}
                  or find me on{' '}
                  <PencilLink href={LINKS.x} variant={2}>
                    X
                  </PencilLink>{' '}
                  &amp;{' '}
                  <PencilLink href={LINKS.linkedin} variant={0}>
                    linkedin
                  </PencilLink>{' '}
                  between walks at Lodhi Garden.
                </p>
              </section>

              {/* Mobile Compact Field Notes + Quick Jump to Projects & Resume */}
              <aside className="reveal reveal-4 flex flex-col gap-1.5 border-t border-[var(--hairline)] pt-3 md:hidden">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="font-editorial text-[12px] italic text-[var(--sandstone)]">*</span>
                    <span className="font-mono-label text-[9.5px] font-medium tracking-[0.1em] text-[var(--subtle)]">
                      FIELD NOTES
                    </span>
                  </div>
                  <a
                    href="#projects"
                    className="font-mono-label text-[10px] font-medium tracking-[0.04em] text-[var(--sandstone)]"
                  >
                    3 projects ↓
                  </a>
                </div>
                <p className="font-editorial text-[12.5px] italic leading-[18px] text-[var(--muted)]">
                  Swift &amp; TypeScript · 6 merged OSS PRs ·{' '}
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--sandstone)] underline decoration-[var(--sandstone)]/50 underline-offset-2"
                  >
                    résumé ↗
                  </a>
                </p>
              </aside>
            </div>

            {/* Right Margin Stamp & Field Notes (Desktop) */}
            <aside className="reveal reveal-5 hidden shrink-0 flex-col items-end gap-8 md:flex">
              <DelhiStamp dusk={dusk} onToggleDusk={toggleDusk} />
              <div className="flex flex-col items-end gap-2.5 pr-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-editorial text-[13px] italic text-[var(--sandstone)]">*</span>
                  <span className="font-mono-label text-[10px] font-medium tracking-[0.1em] text-[var(--subtle)]">
                    FIELD NOTES
                  </span>
                </div>
                <div className="flex flex-col items-end gap-1 font-editorial text-[13px] italic leading-[19px] text-[var(--muted)]">
                  <span>
                    work —{' '}
                    <a
                      href="#projects"
                      className="text-[var(--sandstone)] underline decoration-[var(--sandstone)]/50 underline-offset-2 transition-colors hover:decoration-[var(--sandstone)]"
                    >
                      3 projects ↓
                    </a>
                  </span>
                  <span>stack — Swift &amp; TypeScript</span>
                  <span>
                    résumé —{' '}
                    <a
                      href="/resume.pdf"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[var(--sandstone)] underline decoration-[var(--sandstone)]/50 underline-offset-2 transition-colors hover:decoration-[var(--sandstone)]"
                    >
                      view pdf ↗
                    </a>
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </main>

        {/* Bottom Interactive Rough.js Delhi Metro + India Gate Scene (Desktop + Dedicated Mobile View) */}
        <DelhiMetroScene dusk={dusk} />
      </div>

      {/* SECOND SECTION: Minimal Hairline Selected Projects & Open-Source Ledger */}
      <ProjectsSection dusk={dusk} onToggleDusk={toggleDusk} />
    </div>
  )
}
