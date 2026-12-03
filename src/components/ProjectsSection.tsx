import { OSS_GROUPS, PROJECTS } from '../data/portfolio'
import { PencilLink } from './RedPencilMarks'
import { SpecimenPlateSketch } from './SpecimenPlateSketch'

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

export function ProjectsSection({
  dusk,
  onToggleDusk,
}: {
  dusk: boolean
  onToggleDusk: () => void
}) {
  const plateSurface = dusk
    ? 'bg-[#24201C] border-[#3A342E] hover:border-[#E57A54]/60'
    : 'bg-[#FAF8F4] border-[#DFDAD0] hover:border-[#C85A32]/55'

  return (
    <section
      id="projects"
      aria-label="Selected Specimens and Open-Source Field Ledger"
      className="mx-auto w-full max-w-[1040px] px-6 pb-14 pt-12 sm:px-10 sm:pb-20 sm:pt-16 md:px-12"
    >
      {/* Selected Specimens Header */}
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-editorial text-[15px] italic text-[var(--sandstone)]">*</span>
            <h2 className="font-mono-label text-[10.5px] font-medium tracking-[0.14em] text-[var(--ink)] sm:text-[11px]">
              SELECTED SPECIMENS — THINGS I&apos;VE BUILT
            </h2>
          </div>
          <span className="font-mono-label hidden text-[10px] tracking-[0.06em] text-[var(--subtle)] sm:inline">
            FIG. 01 — 03 · NEW DELHI SKETCHBOOK
          </span>
        </div>
        <SketchDivider strong />
      </div>

      {/* 3-Column Specimen Plates Grid (Stacks cleanly on Mobile) */}
      <div className="mt-7 grid grid-cols-1 gap-8 md:mt-8 md:grid-cols-3 md:gap-7">
        {PROJECTS.map((project, idx) => {
          const primaryHref = project.live ?? project.github
          return (
            <article key={project.slug} className="group flex flex-col gap-3.5">
              {/* Hand-drawn Rough.js Specimen Plate */}
              <a
                href={primaryHref}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.title}`}
                className={`flex flex-col justify-between rounded-[3px] border px-4 py-3.5 transition-colors duration-200 ${plateSurface}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-label truncate text-[9px] tracking-[0.08em] text-[var(--subtle)]">
                    {project.figLabel}
                  </span>
                  <span className="font-mono-label shrink-0 text-[9px] tracking-[0.06em] text-[var(--sandstone)]">
                    {project.plateTag}
                  </span>
                </div>

                <div className="my-1.5">
                  <SpecimenPlateSketch slug={project.slug} dusk={dusk} />
                </div>

                <div className="font-mono-label flex flex-wrap items-center gap-x-1.5 text-[9px] tracking-[0.03em] text-[var(--muted)]">
                  {project.stack.map((tech, tIdx) => (
                    <span key={tech} className="inline-flex items-center gap-1.5">
                      <span>{tech}</span>
                      {tIdx < project.stack.length - 1 && <span className="opacity-45">·</span>}
                    </span>
                  ))}
                </div>
              </a>

              {/* Title + Links + Concise Editorial Description */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="ink-press font-editorial text-[20px] font-normal leading-snug text-[var(--ink)] sm:text-[21px]">
                    {project.title}
                  </h3>
                  <div className="flex shrink-0 items-center gap-3 font-mono-label text-[10.5px]">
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

                <p className="font-editorial text-[13.5px] leading-[1.6] text-[var(--muted)] sm:text-[14px]">
                  {project.oneLiner}
                </p>
              </div>
            </article>
          )
        })}
      </div>

      {/* Compact 2-Column Open-Source Field Ledger */}
      <div id="open-source" className="mt-12 sm:mt-14">
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-editorial text-[14px] text-[var(--neem)]">✦</span>
              <h2 className="font-mono-label text-[10.5px] font-medium tracking-[0.14em] text-[var(--ink)] sm:text-[11px]">
                OPEN-SOURCE FIELD LEDGER
              </h2>
            </div>
            <span className="font-mono-label text-[10px] tracking-[0.06em] text-[var(--neem)]">
              06 MERGED UPSTREAM PRS · 4 REPOS
            </span>
          </div>
          <SketchDivider strong />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-2">
          {OSS_GROUPS.map((group) => (
            <div
              key={group.repo}
              className="flex flex-col gap-1 border-b border-dashed border-[var(--hairline)] pb-3.5"
            >
              <div className="flex items-baseline justify-between gap-3 font-mono-label">
                <span className="truncate text-[11px] font-medium text-[var(--ink)] sm:text-[11.5px]">
                  {group.repo}
                </span>
                <div className="flex shrink-0 items-center gap-1.5 text-[10.5px] text-[var(--sandstone)]">
                  {group.prs.map((pr, pIdx) => (
                    <span key={pr.url} className="inline-flex items-center gap-1.5">
                      <a
                        href={pr.url}
                        target="_blank"
                        rel="noreferrer"
                        className="transition-opacity hover:underline hover:opacity-80"
                      >
                        {pr.label} ↗
                      </a>
                      {pIdx < group.prs.length - 1 && (
                        <span className="text-[var(--subtle)] opacity-60">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
              <p className="font-editorial text-[13.5px] leading-[1.55] text-[var(--muted)]">
                {group.summary}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Quiet Editorial Colophon */}
      <footer className="mt-10 flex flex-col gap-3 sm:mt-12">
        <SketchDivider />
        <div className="flex flex-col items-start justify-between gap-2.5 pt-2.5 font-mono-label text-[10px] tracking-[0.04em] text-[var(--subtle)] sm:flex-row sm:items-center sm:text-[10.5px]">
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
