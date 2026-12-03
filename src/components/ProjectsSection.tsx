import { OSS_PRS, PROJECTS } from '../data/portfolio'
import { PencilLink } from './RedPencilMarks'

export function ProjectsSection({
  dusk,
  onToggleDusk,
}: {
  dusk: boolean
  onToggleDusk: () => void
}) {
  return (
    <section
      id="projects"
      aria-label="Selected Projects and Open Source"
      className="mx-auto w-full max-w-[1040px] px-6 pb-20 pt-14 sm:px-10 sm:pb-24 sm:pt-20 md:px-12"
    >
      {/* Selected Projects Header */}
      <div className="flex items-baseline justify-between border-b border-[var(--ink)]/20 pb-3.5">
        <div className="flex items-center gap-2">
          <span className="font-editorial text-[14px] italic text-[var(--sandstone)]">*</span>
          <h2 className="font-mono-label text-[11px] font-medium tracking-[0.12em] text-[var(--ink)]">
            SELECTED PROJECTS
          </h2>
        </div>
        <span className="font-mono-label text-[10.5px] tracking-[0.06em] text-[var(--subtle)]">
          05 SHIPPED
        </span>
      </div>

      {/* Cardless Hairline Sketchbook Index */}
      <div className="flex flex-col divide-y divide-[var(--hairline)]">
        {PROJECTS.map((project, idx) => (
          <article
            key={project.slug}
            className="group flex flex-col gap-3 py-6 sm:flex-row sm:items-start sm:gap-8 sm:py-7"
          >
            {/* Index & Category Lane */}
            <div className="flex shrink-0 items-baseline gap-3 sm:w-[148px] sm:flex-col sm:gap-1">
              <span className="font-mono-label text-[11px] font-medium text-[var(--subtle)]">
                {project.num}
              </span>
              <span className="font-mono-label text-[10px] tracking-[0.04em] text-[var(--sandstone)]">
                {project.category}
              </span>
            </div>

            {/* Title, Story & Stack */}
            <div className="flex flex-1 flex-col gap-2">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-editorial text-[21px] font-normal leading-snug text-[var(--ink)] sm:text-[23px]">
                  {project.title}
                </h3>
                <div className="flex items-center gap-4 font-mono-label text-[11px]">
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

              <p className="font-editorial text-[15.5px] leading-[1.6] text-[var(--ink)]/90 sm:text-[16.5px]">
                {project.oneLiner}
              </p>

              <p className="font-editorial text-[13.5px] italic leading-[1.55] text-[var(--muted)]">
                {project.highlight}
              </p>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 font-mono-label text-[10px] tracking-[0.03em] text-[var(--subtle)]">
                {project.stack.map((tech, tIdx) => (
                  <span key={tech} className="inline-flex items-center gap-2">
                    <span>{tech}</span>
                    {tIdx < project.stack.length - 1 && <span className="opacity-45">·</span>}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Compact Open-Source Contributions Ledger */}
      <div id="open-source" className="mt-14 sm:mt-16">
        <div className="flex items-baseline justify-between border-b border-[var(--ink)]/20 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="font-editorial text-[14px] italic text-[var(--neem)]">✦</span>
            <h2 className="font-mono-label text-[11px] font-medium tracking-[0.12em] text-[var(--ink)]">
              OPEN-SOURCE CONTRIBUTIONS
            </h2>
          </div>
          <span className="font-mono-label text-[10.5px] tracking-[0.06em] text-[var(--neem)]">
            06 MERGED PRS
          </span>
        </div>

        <ul className="flex flex-col divide-y divide-[var(--hairline)]">
          {OSS_PRS.map((item) => (
            <li
              key={item.prUrl}
              className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
            >
              <a
                href={item.prUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono-label inline-flex shrink-0 items-baseline gap-2 text-[11.5px] text-[var(--ink)] transition-colors hover:text-[var(--sandstone)] sm:w-[248px]"
              >
                <span className="font-medium">{item.repo}</span>
                <span className="text-[var(--sandstone)]">{item.pr} ↗</span>
              </a>
              <span className="font-editorial text-[14.5px] leading-relaxed text-[var(--muted)]">
                {item.summary}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Quiet Editorial Colophon */}
      <footer className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[var(--hairline)] pt-6 font-mono-label text-[10.5px] tracking-[0.04em] text-[var(--subtle)] sm:mt-16 sm:flex-row sm:items-center">
        <span>sketched in new delhi · b.tech cse ’27 · open to sde internships</span>
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={onToggleDusk}
            className="cursor-pointer transition-colors hover:text-[var(--ink)]"
          >
            {dusk ? 'morning paper [d]' : 'delhi dusk [d]'}
          </button>
          <a
            href="#top"
            className="transition-colors hover:text-[var(--sandstone)]"
          >
            ↑ back to top
          </a>
        </div>
      </footer>
    </section>
  )
}
