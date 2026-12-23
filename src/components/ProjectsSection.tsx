import { LINKS, MERGED_COUNT, OSS_GROUPS, PROJECTS } from '../data/portfolio'
import { PencilLink } from './RedPencilMarks'
import { Desk, Preview } from './Desk'
import { useState, type ReactNode } from 'react'

function SketchDivider({ strong = false }: { strong?: boolean }) {
  return (
    <svg
      className="h-[6px] w-full overflow-visible"
      viewBox="0 0 1040 6"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 3.2 Q260 1.6 520 3.4 T1040 2.7"
        stroke={strong ? 'var(--ink)' : 'var(--hairline)'}
        strokeWidth={strong ? '1.15' : '1.05'}
        strokeLinecap="round"
        opacity={strong ? 0.3 : 0.95}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export function ProjectsSection({ dusk, themeControl }: { dusk: boolean; themeControl: ReactNode }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <section
      id="projects"
      aria-label="Projects and contributions"
      className="mx-auto w-full max-w-[1040px] px-6 pb-14 pt-12 sm:px-10 sm:pb-20 sm:pt-16 md:px-12"
    >
      <h2 className="section-heading">Things I’ve built</h2>
      <SketchDivider strong />
      <div className="mt-7 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-7">
        {PROJECTS.map((project, idx) => {
          return (
            <article key={project.slug} className="group flex flex-col gap-2 sm:max-lg:grid sm:max-lg:grid-cols-2 sm:max-lg:items-center sm:max-lg:gap-7">
              <Preview project={project} dusk={dusk} />

              {/* Title + Links + Concise Editorial Description */}
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <h3 className="ink-press font-editorial text-[24px] font-normal leading-snug text-[var(--ink)] sm:text-[25px]">
                    {project.title}
                  </h3>
                  <div className="project-links flex shrink-0 items-center gap-3 font-mono-label text-[12px]">
                    {project.live ? (
                      <>
                        <PencilLink href={project.live} variant={(idx % 3) as 0 | 1 | 2}>
                          <span className="text-[var(--sandstone)]">
                            {project.liveLabel ?? 'live ↗'}
                          </span>
                        </PencilLink>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
                        >
                          code ↗
                        </a>
                      </>
                    ) : (
                      <PencilLink href={project.github} variant={(idx % 3) as 0 | 1 | 2}>
                        <span className="text-[var(--sandstone)]">code ↗</span>
                      </PencilLink>
                    )}
                  </div>
                </div>

                <p className="font-editorial text-[15px] leading-[1.7] text-[var(--muted)]">
                  {project.oneLiner}
                </p>
              </div>
            </article>
          )
        })}
      </div>

      <section id="open-source" className="mt-16 scroll-mt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6">
          <h2 className="section-heading">Open source</h2>
          <a className="font-mono-label text-[12px] text-[var(--neem)] hover:underline" href={LINKS.github}>
            {MERGED_COUNT} merged PRs across {OSS_GROUPS.length} repos ↗
          </a>
        </div>
        <SketchDivider strong />
        <div id="merged-list" className="grid gap-x-12 md:grid-cols-2">
          {(expanded ? OSS_GROUPS : OSS_GROUPS.slice(0, 2)).map(group => (
            <article key={group.repo} className="border-b border-dashed border-[var(--hairline)] py-5">
              <div className="flex flex-wrap items-center justify-between gap-x-2 font-mono-label">
                <h3 className="flex items-center gap-2 text-[14px] font-semibold">
                  <svg width="21" height="23" viewBox="0 0 24 26" fill="none" stroke="var(--neem)" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 7 Q5 13 6 18 M6 7 Q8 15 16 14" />
                    <path d="M6 2c4 0 4 5.6 0 5.5S2 2 6 2ZM6 18c4-.4 4 6-.2 5.7S2.3 18 6 18ZM19 11c4 0 4 6 0 6s-4-5.5 0-6Z" />
                  </svg>
                  <a href={`https://github.com/${group.repo}`} className="hover:underline">{group.name ?? group.repo.split('/')[1]}</a>
                </h3>
                <div className="flex gap-3 text-[12px] text-[var(--sandstone)]">
                  {group.prs.map(pr => (
                    <a key={pr.url} href={pr.url} aria-label={group.repo + ' pull request ' + pr.label + ' ' + pr.detail} data-detail={pr.detail} className="pr-link py-2 hover:underline">{pr.label} ↗</a>
                  ))}
                </div>
              </div>
              <p className="mt-1 text-[15px] leading-relaxed text-[var(--muted)]">{group.summary}</p>
            </article>
          ))}
        </div>
        <button type="button" className="more-work" aria-controls="merged-list" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Show fewer contributions −' : 'All ' + MERGED_COUNT + ' contributions +'}
        </button>
      </section>

      <Desk />

      <footer className="mt-16">
        <div className="postcard">
          <div>
            <h2 className="section-heading">Let’s talk over chai.</h2>
            <p className="text-[var(--muted)]">B.Tech CSE ’27 · Open to software engineering roles</p>
            <a className="send" href={'mailto:' + LINKS.email}>{LINKS.email}
              <svg width="27" height="27" viewBox="0 0 32 32" stroke="currentColor" fill="none" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 13L29 4L21 28L14 19L9 24L10 17ZM10 17L29 4L14 19M10 17L14 19"/>
              </svg>
            </a>
          </div>
          <div className="signoff">
            <Chai />
            <img src="/signature.svg" alt="Nawazish" width="104" />
          </div>
        </div>
        <SketchDivider />
        <div className="flex flex-col items-start justify-between gap-2.5 pt-2.5 font-mono-label text-[10px] tracking-[0.04em] text-[var(--subtle)] sm:flex-row sm:items-center sm:text-[10.5px]">
          <span>Sketched in New Delhi · NK</span>
          <div className="flex items-center gap-5">
            {themeControl}
            <a href="#top" className="transition-colors hover:text-[var(--sandstone)]">
              ↑ top
            </a>
          </div>
        </div>
      </footer>
    </section>
  )
}

function Chai() {
  return (
    <svg className="chai w-14 shrink-0 sm:w-20" viewBox="0 0 94 104" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <g stroke="var(--sandstone)">
        <path d="M36 30C23 18 46 18 35 6M48 28C34 19 58 14 46 2M60 30Q53 25 60 19T60 9" />
      </g>
      <path d="M17 43Q19 56 29 88Q47 98 65 88L76 42" fill="var(--sandstone)" fillOpacity=".13"/>
      <path d="M17 43C9 31 83 30 76 43S16 53 17 42ZM19 49Q46 62 75 48M26 79Q49 89 67 78M30 59L35 75M38 60L41 77M47 61V78M56 60L53 77M64 58L60 75"/>
      <path d="M22 44Q43 33 71 43Q51 54 22 44" fill="var(--sandstone)" stroke="none"/>
      <path d="M7 94Q40 98 87 93M26 98L66 97" opacity=".55"/>
    </svg>
  )
}
