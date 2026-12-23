import type { ReactNode } from 'react'

export function RedPencilSwoosh({ className = 'w-[172px] sm:w-[224px]' }: { className?: string }) {
  return (
    <svg className={className} preserveAspectRatio="none" height="10" viewBox="0 0 224 10" fill="none" aria-hidden="true">
      <path
        className="animate-swoosh"
        d="M2 7.5 Q56 2 118 5.5 T222 3.5"
        stroke="var(--sandstone)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        className="animate-swoosh"
        d="M14 9 Q84 4.8 162 7.2 T218 5.4"
        stroke="var(--sandstone)"
        strokeWidth="1.0"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  )
}

export function PencilLink({
  href,
  children,
  variant = 0,
}: {
  href: string
  children: ReactNode
  variant?: 0 | 1 | 2
}) {
  const paths = [
    'M1 3.5 Q25 1 50 3 T99 2',
    'M1 3 Q28 1 54 3.4 T99 1.8',
    'M1 3.6 Q22 1.2 48 2.8 T99 2.2',
  ]
  const isInternal = href.startsWith('#')
  return (
    <a
      href={href}
      target={isInternal ? undefined : '_blank'}
      rel={isInternal ? undefined : 'noreferrer'}
      className="pencil-link group align-baseline"
    >
      <span>{children}</span>
      <svg
        className="pointer-events-none absolute -bottom-[2px] left-0 h-[5px] w-full overflow-visible"
        viewBox="0 0 100 5"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d={paths[variant]}
          stroke="var(--sandstone)"
          strokeWidth="1.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </a>
  )
}

export function MiniIndiaGateIcon() {
  return (
    <svg width="15" height="14" viewBox="0 0 24 22" fill="none" className="shrink-0" aria-hidden="true">
      <path
        d="M2 20H22M4 20V7.5L3 6H21L20 7.5V20M9 20V13.5C9 11.2 10.3 10 12 10C13.7 10 15 11.2 15 13.5V20"
        stroke="var(--sandstone)"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function GlobeDoodle() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 20 20"
      fill="none"
      className="inline-block shrink-0 translate-y-[2.5px]"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="8" stroke="var(--ink)" strokeWidth="1.4" />
      <ellipse cx="10" cy="10" rx="3.8" ry="8" stroke="var(--ink)" strokeWidth="1.2" />
      <path d="M2.5 7.5H17.5M2.5 12.5H17.5" stroke="var(--ink)" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

export function SparkDoodle() {
  return (
    <svg
      width="15"
      height="17"
      viewBox="0 0 16 18"
      fill="none"
      className="inline-block shrink-0 translate-y-[2px]"
      aria-hidden="true"
    >
      <path
        d="M8 2L9.5 7L14 9L9.5 11L8 16L6.5 11L2 9L6.5 7L8 2Z"
        stroke="var(--ink)"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function KulhadChaiDoodle() {
  return (
    <svg
      width="17"
      height="20"
      viewBox="0 0 19 22"
      fill="none"
      className="inline-block shrink-0 translate-y-[3px]"
      aria-hidden="true"
    >
      <path d="M6 6 Q5 3 7 1 M11 5 Q10 2.5 12 1" stroke="var(--sandstone)" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M3.5 9 L5 19 Q9.5 21 14 19 L15.5 9 Z" stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M3.5 9 Q9.5 11.2 15.5 9" stroke="var(--ink)" strokeWidth="1.2" />
    </svg>
  )
}
