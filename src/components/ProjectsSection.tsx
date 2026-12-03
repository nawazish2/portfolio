import { useState } from 'react'
import { OSS_PRS, PROJECTS } from '../data/portfolio'
import { PencilLink } from './RedPencilMarks'

function SketchDivider({ strong = false }: { strong?: boolean }) {
  return (
    <svg
      className="h-[6px] w-full overflow-visible"
      viewBox="0 0 800 6"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 3.2 Q200 1.8 400 3.4 T800 2.8"
        stroke={strong ? 'var(--ink)' : 'var(--hairline)'}
        strokeWidth={strong ? '1.15' : '1.1'}
        strokeLinecap="round"
        opacity={strong ? 0.35 : 0.95}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

function ProjectDoodle({ slug }: { slug: string }) {
  const cls = 'h-[18px] w-[18px] shrink-0 text-[var(--ink)]'
  switch (slug) {
    case 'arjuna-agri':
      return (
        <svg viewBox="0 0 20 20" fill="none" className={cls} aria-hidden="true">
          <path
            d="M4 16 C4 9 9 4 16 4 C16 11 11 16 4 16 Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path d="M4 16 C7.5 12.5 10.5 9.5 14 6.5" stroke="var(--neem)" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
      )
    case 'cuprim':
      return (
        <svg viewBox="0 0 20 20" fill="none" className={cls} aria-hidden="true">
          <rect x="2.5" y="4" width="15" height="12" rx="2" stroke="currentColor" strokeWidth="1.35" />
          <path d="M2.5 8 H17.5" stroke="currentColor" strokeWidth="1.15" />
          <path d="M5.5 11.5 H12.5" stroke="var(--sandstone)" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    case 'campusforms':
      return (
        <svg viewBox="0 0 20 20" fill="none" className={cls} aria-hidden="true">
          <path d="M4.5 2.5 H12.5 L15.5 5.5 V17.5 H4.5 V2.5 Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M7.5 9 H12.5 M7.5 12.5 H11.5" stroke="var(--sandstone)" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
      )
    case 'parkit':
      return (
        <svg viewBox="0 0 20 20" fill="none" className={cls} aria-hidden="true">
          <path
            d="M10 17.5 C10 17.5 15.5 12.5 15.5 8.5 A5.5 5.5 0 1 0 4.5 8.5 C4.5 12.5 10 17.5 10 17.5 Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="8.5" r="2" stroke="var(--sandstone)" strokeWidth="1.25" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 19 22" fill="none" className={cls} aria-hidden="true">
          <path d="M6 6 Q5 3 7 1 M11 5 Q10 2.5 12 1" stroke="var(--sandstone)" strokeWidth="1.25" strokeLinecap="round" />
          <path d="M3.5 9 L5 19 Q9.5 21 14 19 L15.5 9 Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M3.5 9 Q9.5 11.2 15.5 9" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      )
  }
}

export function ProjectsSection({
  dusk,
  onToggleDusk,
}: {
  dusk: boolean
  onToggleDusk: () => void
}) {
  const [expandedSlug, setExpandedSlug] = useState<string | null>('arjuna-agri')
  const [showAllOss, setShowAllOss] = useState(false)

  const visibleOss = showAllOss ? OSS_PRS : OSS_PRS.slice(0, 3)

  return (
    <section
      id="projects"
      aria-label="Selected Projects and Open Source"
      className="mx-auto w-full max-w-[1040px] px-6 pb-16 pt-12 sm:px-10 sm:pb-24 sm:pt-20 md:px-12"
    >
      {/* Selected Projects Header */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-baseline justify-between">
          <div className="flex items-center gap-2">
            <span className="font-editorial text-[14px] italic text-[var(--sandstone)]">*</span>
            <h2 className="font-mono-label text-[10.5px] font-medium tracking-[0.12em] text-[var(--ink)] sm:text-[11px]">
              THINGS I&apos;VE BUILT
            </h2>
          </div>
          <span className="font-mono-label text-[10px] tracking-[0.05em] text-[var(--subtle)]">
            tap any row for notes
          </span>
        </div>
        <SketchDivider strong />
      </div>

      {/* Breezy Sketchbook Project List */}
      <div className="flex flex-col">
        {PROJECTS.map((project, idx) => {
          const isOpen = expandedSlug === project.slug
          return (
            <div key={project.slug}>
              <article className="py-5 sm:py-6">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="pt-[4px]">
                    <ProjectDoodle slug={project.slug} />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    {/* Top row: Title + Category + Live/Code links */}
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <button
                        type="button"
                        onClick={() => setExpandedSlug(isOpen ? null : project.slug)}
                        aria-expanded={isOpen}
                        className="group inline-flex cursor-pointer items-baseline gap-2.5 text-left focus:outline-none"
                      >
                        <h3 className="ink-press font-editorial text-[19px] font-normal leading-snug text-[var(--ink)] transition-colors group-hover:text-[var(--sandstone)] sm:text-[22px]">
                          {project.title}
                        </h3>
                        <span className="font-mono-label text-[9.5px] tracking-[0.04em] text-[var(--subtle)] sm:text-[10px]">
                          {project.category}
                        </span>
                      </button>

                      <div className="flex shrink-0 items-center gap-3.5 font-mono-label text-[10.5px] sm:gap-4 sm:text-[11px]">
                        {project.live && (
                          <PencilLink href={project.live} variant={(idx % 3) as 0 | 1 | 2}>
                            <span className="text-[var(--sandstone)]">{project.liveLabel ?? 'live ↗'}</span>
                          </PencilLink>
                        )}
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
                        >
                          code ↗
                        </a>
                      </div>
                    </div>

                    {/* Concise 1-line summary */}
                    <p
                      onClick={() => setExpandedSlug(isOpen ? null : project.slug)}
                      className="cursor-pointer font-editorial text-[15px] leading-[1.6] text-[var(--muted)] sm:text-[16px]"
                    >
                      {project.oneLiner}
                    </p>

                    {/* Expandable Technical Note & Stack */}
                    {isOpen && (
                      <div className="mt-1.5 flex flex-col gap-2 pl-0.5">
                        <p className="font-editorial text-[13.5px] italic leading-[1.55] text-[var(--ink)]/85 sm:text-[14px]">
                          <span className="mr-1.5 text-[var(--sandstone)]">↳</span>
                          {project.highlight}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono-label text-[10px] tracking-[0.03em] text-[var(--subtle)]">
                          {project.stack.map((tech, tIdx) => (
                            <span key={tech} className="inline-flex items-center gap-2">
                              <span>{tech}</span>
                              {tIdx < project.stack.length - 1 && <span className="opacity-45">·</span>}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </article>
              {idx < PROJECTS.length - 1 && <SketchDivider />}
            </div>
          )
        })}
      </div>

      {/* Light, Expandable Open-Source Contributions Ledger */}
      <div id="open-source" className="mt-12 sm:mt-16">
        <div className="flex flex-col gap-2.5">
          <div className="flex items-baseline justify-between">
            <div className="flex items-center gap-2">
              <span className="font-editorial text-[14px] italic text-[var(--neem)]">✦</span>
              <h2 className="font-mono-label text-[10.5px] font-medium tracking-[0.12em] text-[var(--ink)] sm:text-[11px]">
                OPEN-SOURCE CONTRIBUTIONS
              </h2>
            </div>
            <span className="font-mono-label text-[10px] tracking-[0.05em] text-[var(--neem)]">
              06 MERGED PRS
            </span>
          </div>
          <SketchDivider strong />
        </div>

        <ul className="flex flex-col">
          {visibleOss.map((item, idx) => (
            <li key={item.prUrl}>
              <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:gap-6 sm:py-4">
                <a
                  href={item.prUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-label inline-flex shrink-0 items-baseline gap-2 text-[11px] text-[var(--ink)] transition-colors hover:text-[var(--sandstone)] sm:w-[244px] sm:text-[11.5px]"
                >
                  <span className="font-medium">{item.repo}</span>
                  <span className="text-[var(--sandstone)]">{item.pr} ↗</span>
                </a>
                <span className="font-editorial text-[14px] leading-relaxed text-[var(--muted)] sm:text-[14.5px]">
                  {item.summary}
                </span>
              </div>
              {idx < visibleOss.length - 1 && <SketchDivider />}
            </li>
          ))}
        </ul>

        <div className="pt-3">
          <button
            type="button"
            onClick={() => setShowAllOss((v) => !v)}
            className="font-mono-label cursor-pointer text-[10.5px] tracking-[0.04em] text-[var(--sandstone)] transition-opacity hover:opacity-80"
          >
            {showAllOss ? '− show fewer PRs' : `+ ${OSS_PRS.length - 3} more merged PRs`}
          </button>
        </div>
      </div>

      {/* Quiet Editorial Colophon */}
      <footer className="mt-12 flex flex-col gap-3 sm:mt-16">
        <SketchDivider />
        <div className="flex flex-col items-start justify-between gap-2.5 pt-3 font-mono-label text-[10px] tracking-[0.04em] text-[var(--subtle)] sm:flex-row sm:items-center sm:text-[10.5px]">
          <span>sketched in new delhi · b.tech cse ’27 · open to sde roles</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={onToggleDusk}
              className="cursor-pointer transition-colors hover:text-[var(--ink)]"
            >
              {dusk ? 'morning paper [d]' : 'delhi dusk [d]'}
            </button>
            <a href="#top" className="transition-colors hover:text-[var(--sandstone)]">
              ↑ top
            </a>
          </div>
        </div>
      </footer>
    </section>
  )
}
