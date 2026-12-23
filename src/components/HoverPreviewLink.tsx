import { useState, type ReactNode } from 'react'
import { PencilLink } from './RedPencilMarks'

export type PreviewKind = 'cuprim' | 'chai' | 'oss'

const PREVIEW_META: Record<
  PreviewKind,
  { title: string; subtitle: string; tag: string; accent: string }
> = {
  cuprim: {
    title: 'Cuprim',
    subtitle: 'macOS menu-bar AI quota tracker',
    tag: 'Swift · AppKit',
    accent: '#C64B28',
  },
  chai: {
    title: 'chai-tailwind',
    subtitle: 'Warm, tactile Tailwind CSS presets',
    tag: 'CSS · Design',
    accent: '#E29B1E',
  },
  oss: {
    title: 'Open Source',
    subtitle: 'Merged PRs & small developer tools',
    tag: 'TypeScript',
    accent: '#3F6E52',
  },
}

export function HoverPreviewLink({
  href,
  children,
  variant = 0,
  preview,
  dusk = false,
}: {
  href: string
  children: ReactNode
  variant?: 0 | 1 | 2
  preview: PreviewKind
  dusk?: boolean
}) {
  const [hovered, setHovered] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, rot: -1.5 })
  const meta = PREVIEW_META[preview]

  const onMouseMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const rel = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5
    setTilt({ x: rel * 14, rot: rel * 6 - 1.2 })
  }

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false)
        setTilt({ x: 0, rot: -1.5 })
      }}
      onMouseMove={onMouseMove}
    >
      <PencilLink href={href} variant={variant}>
        {children}
      </PencilLink>

      {hovered && (
        <span
          aria-hidden="true"
          className="hover-card-enter pointer-events-none absolute bottom-[calc(100%+12px)] left-1/2 z-40 hidden w-[212px] md:block"
          style={{
            transform: `translate(calc(-50% + ${tilt.x.toFixed(1)}px), 0px) rotate(${tilt.rot.toFixed(1)}deg)`,
          }}
        >
          <span
            className="flex flex-col gap-2 rounded-[6px] border px-3 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-colors"
            style={{
              backgroundColor: dusk ? '#1E1C19' : '#FFFFFF',
              borderColor: dusk ? '#3A352E' : '#191817',
            }}
          >
            {/* Mini Sketch Visual */}
            {preview === 'cuprim' && (
              <span className="flex flex-col gap-1.5 rounded-[4px] border border-dashed border-[#C64B28]/40 px-2 py-1.5">
                <span className="flex items-center justify-between font-mono-label text-[10px] text-[var(--muted)]">
                  <span>⌘ Cuprim</span>
                  <span className="text-[#C64B28]">84%</span>
                </span>
                <span className="h-[4px] w-full overflow-hidden rounded-full bg-[var(--hairline)]">
                  <span className="block h-full w-[84%] rounded-full bg-[#C64B28]" />
                </span>
                <span className="h-[4px] w-full overflow-hidden rounded-full bg-[var(--hairline)]">
                  <span className="block h-full w-[52%] rounded-full bg-[#E29B1E]" />
                </span>
              </span>
            )}
            {preview === 'chai' && (
              <span className="flex items-center gap-1.5 rounded-[4px] border border-dashed border-[#E29B1E]/50 px-2 py-2">
                <span className="h-4 w-4 rounded-full bg-[#C64B28]" />
                <span className="h-4 w-4 rounded-full bg-[#E29B1E]" />
                <span className="h-4 w-4 rounded-full bg-[#3F6E52]" />
                <span className="ml-auto font-mono-label text-[10px] text-[var(--muted)]">v1.0</span>
              </span>
            )}
            {preview === 'oss' && (
              <span className="flex items-center justify-between rounded-[4px] border border-dashed border-[#3F6E52]/45 px-2 py-1.5 font-mono-label text-[10px]">
                <span className="text-[#3F6E52]">● merged</span>
                <span className="text-[var(--muted)]">github.com/nawazish2</span>
              </span>
            )}

            <span className="flex flex-col gap-0.5">
              <span className="flex items-center justify-between">
                <span className="font-editorial text-[15px] font-medium leading-tight text-[var(--ink)]">
                  {meta.title}
                </span>
                <span
                  className="font-mono-label text-[11px] font-medium tracking-[0.04em]"
                  style={{ color: meta.accent }}
                >
                  {meta.tag}
                </span>
              </span>
              <span className="font-editorial text-[13px] italic leading-snug text-[var(--muted)]">
                {meta.subtitle}
              </span>
            </span>
          </span>
        </span>
      )}
    </span>
  )
}
