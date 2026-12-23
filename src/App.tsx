import { useCallback, useEffect, useRef, useState } from 'react'
import { DelhiMetroScene } from './components/DelhiMetroScene'
import { DelhiStamp } from './components/DelhiStamp'
import { HoverPreviewLink } from './components/HoverPreviewLink'
import { LetterpressFilter } from './components/LetterpressFilter'
import { ProjectsSection } from './components/ProjectsSection'
import {
  GlobeDoodle,
  MiniIndiaGateIcon,
  PencilLink,
  RedPencilSwoosh,
} from './components/RedPencilMarks'
import { shuffleTo } from './utils/shuffleText'
import { LINKS, MERGED_COUNT, PROJECTS } from './data/portfolio'

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
})
const modes = ['auto', 'morning', 'evening', 'dusk'] as const
type Mode = typeof modes[number]

function savedMode(): Mode {
  try {
    const saved = localStorage.getItem('delhi-theme')
    return modes.find(mode => mode === saved) ?? 'auto'
  } catch { return 'auto' }
}

export default function App() {
  const [emailText, setEmailText] = useState('email')
  const [copied, setCopied] = useState(false)
  const [mode, setMode] = useState<Mode>(savedMode)
  const [delhiTime, setDelhiTime] = useState(() => clock.format(new Date()))
  const hour = Number(delhiTime.slice(0, 2))
  const theme = mode !== 'auto' ? mode : hour < 6 || hour >= 19 ? 'dusk' : hour >= 16 ? 'evening' : 'morning'
  const dusk = theme === 'dusk'
  const cancelShuffleRef = useRef<(() => void) | null>(null)
  const timerRef = useRef<number | null>(null)

  const toggleDusk = useCallback(() => {
    setMode(theme === 'dusk' ? 'morning' : 'dusk')
  }, [theme])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('delhi-theme', mode) } catch { /* Private storage can be unavailable. */ }
  }, [mode, theme])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.key === 'd' || e.key === 'D') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const tag = (e.target as HTMLElement | null)?.tagName
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
        toggleDusk()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [toggleDusk])

  useEffect(() => {
    const id = window.setInterval(() => {
      setDelhiTime(clock.format(new Date()))
    }, 15_000)
    return () => window.clearInterval(id)
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email)
    } catch {
      window.location.href = 'mailto:' + LINKS.email
      return
    }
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


      <div className="flex min-h-[min(78svh,650px)] md:min-h-[min(84svh,820px)] w-full flex-col justify-between">
        <main className="og-main mx-auto flex w-full max-w-[1040px] flex-1 flex-col justify-start px-6 pt-7 sm:px-10 sm:pt-14 md:px-12 md:pt-20 lg:pt-20">
          <div className="flex w-full flex-col justify-between gap-7 md:flex-row md:items-start md:gap-12">
            {/* Left Personal Editorial Column */}
            <div className="flex max-w-[630px] flex-col gap-5 sm:gap-7">
              <header className="reveal reveal-1 flex items-start justify-between gap-3 pr-1">
                <div className="flex flex-col gap-2">
                  <div className="flex w-fit flex-col gap-0.5">
                    <h1 className="byline">
                      Nawazish Khan
                    </h1>
                    <RedPencilSwoosh className="w-full" />
                  </div>

                  <div className="location flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <MiniIndiaGateIcon />
                    <span className=" text-[var(--muted)]">
                      New Delhi, India
                    </span>
                    <span className=" text-[var(--subtle)] opacity-60">·</span>
                    <span className=" text-[var(--subtle)]">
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

              <section className="intro flex flex-col gap-3">
                <p className="reveal reveal-2">
                  I’m a software engineer building{' '}
                  <span className="inline-flex items-baseline gap-1.5 whitespace-nowrap">
                    <GlobeDoodle /><PencilLink href="#projects">AI web apps</PencilLink>
                  </span>{' '}
                  and <HoverPreviewLink href={LINKS.cuprim} variant={2} preview="cuprim" dusk={dusk}>Mac tools</HoverPreviewLink>.
                </p>
                <p className="reveal reveal-3">
                  Lately, I’ve been working on <PencilLink href={LINKS.labexam} variant={2}>LabExam AI</PencilLink> and contributing to{' '}
                  <HoverPreviewLink href="#open-source" variant={1} preview="oss" dusk={dusk}>open source</HoverPreviewLink>, usually over kulhad chai.
                </p>
                <p className="reveal reveal-4 contacts flex flex-wrap items-center">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={copied ? 'Email copied' : 'Copy email address'}
                      aria-live="polite"
                      title={`Copy ${LINKS.email}`}
                      className="circled-link"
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
                  <PencilLink href={LINKS.github} variant={1}><svg className="social-mark" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 21v-4C2 16 2 11 4 8L4 4q2 0 4 1.6Q12 4 16 5.6Q18 4 20 4l-.2 4C22 12 21 16 16 17v4M8 19c-5 2-4-3-7-3"/>
                  </svg>GitHub</PencilLink>
                  <PencilLink href={LINKS.linkedin}><svg className="social-mark" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 3Q13 2 21 3V21L3 21ZM7 10v7M7 7h.1M11 10v7M11 13q6-7 6 0v4"/>
                  </svg>LinkedIn</PencilLink>
                  <PencilLink href={LINKS.x} variant={2}>X</PencilLink>
                </p>
              </section>

              <div className="reveal reveal-4 md:hidden"><WorkLinks /></div>
            </div>
            <aside className="hidden shrink-0 flex-col items-end gap-9 md:flex">
              <DelhiStamp dusk={dusk} onToggleDusk={toggleDusk} />
              <WorkLinks />
            </aside>
          </div>
        </main>

        {/* Bottom Interactive Rough.js Delhi Metro + India Gate Scene (Desktop + Dedicated Mobile View) */}
        <DelhiMetroScene dusk={dusk} />
      </div>

      {/* SECOND SECTION: Projects, contributions and contact */}
      <ProjectsSection dusk={dusk} themeControl={
        <label>Delhi light{' '}
          <select className="theme-select" value={mode} onChange={e => setMode(e.target.value as Mode)}>
            {modes.map(item => <option value={item} key={item}>{item === 'dusk' ? 'Night' : item[0].toUpperCase() + item.slice(1)}</option>)}
          </select>
        </label>
      } />
    </div>
  )
}

function WorkLinks() {
  return (
    <nav aria-label="Portfolio" className="work-links">
      <a href="#projects">{PROJECTS.length} projects ↓</a>
      <a href="#open-source">{MERGED_COUNT} merged PRs ↓</a>
      <a href="#toolkit">Toolkit ↓</a>
      <a href="/resume.pdf" target="_blank" rel="noreferrer">Résumé ↗</a>
    </nav>
  )
}
