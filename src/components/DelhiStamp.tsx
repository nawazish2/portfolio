export function DelhiStamp({
  compact = false,
  dusk = false,
  onToggleDusk,
}: {
  compact?: boolean
  dusk?: boolean
  onToggleDusk?: () => void
}) {
  const ink = dusk ? '#F1ECE3' : '#191817'
  const paper = dusk ? '#1B1916' : '#FFFFFF'
  const stampRed = dusk ? '#E26D47' : '#C64B28'
  const sunFill = dusk ? '#F2B441' : '#DE9A26'

  const label = dusk ? 'Switch back to Morning Paper (D)' : 'Switch to Delhi Dusk mode (D)'

  if (compact) {
    return (
      <button
        type="button"
        onClick={onToggleDusk}
        title={label}
        aria-label={label}
        className="relative inline-flex shrink-0 rotate-[3.5deg] cursor-pointer select-none items-center justify-center transition-transform duration-300 hover:rotate-[0.5deg] active:scale-95 focus:outline-none"
      >
        <svg width="64" height="72" viewBox="80 8 80 80" fill="none">
          <path
            d="M84 12 C86 15 90 15 92 12 C94 15 98 15 100 12 C102 15 106 15 108 12 C110 15 114 15 116 12 C118 15 122 15 124 12 C126 15 130 15 132 12 C134 15 138 15 140 12 C142 15 146 15 148 12 C150 15 154 15 156 12 L156 20 C153 22 153 26 156 28 C153 30 153 34 156 36 C153 38 153 42 156 44 C153 46 153 50 156 52 C153 54 153 58 156 60 C153 62 153 66 156 68 C153 70 153 74 156 76 L156 84 C154 81 150 81 148 84 C146 81 142 81 140 84 C138 81 134 81 132 84 C130 81 126 81 124 84 C122 81 118 81 116 84 C114 81 110 81 108 84 C106 81 102 81 100 84 C98 81 94 81 92 84 C90 81 86 81 84 84 L84 76 C87 74 87 70 84 68 C87 66 87 62 84 60 C87 58 87 54 84 52 C87 50 87 46 84 44 C87 42 87 38 84 36 C87 34 87 30 84 28 C87 26 87 22 84 20 Z"
            fill={paper}
            stroke={ink}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <rect x="91" y="19" width="58" height="58" stroke={ink} strokeWidth="0.9" opacity="0.6" />
          {dusk ? (
            <path d="M138 27 A4.5 4.5 0 1 1 133 34 A3.5 3.5 0 1 0 138 27 Z" fill={sunFill} />
          ) : (
            <circle cx="136" cy="31" r="4.5" fill={sunFill} fillOpacity="0.45" stroke={stampRed} strokeWidth="1" />
          )}
          <path
            d="M104 54 H136 M108 54 V36 L106 34 H134 L132 36 V54 M115 54 V44 C115 41 117 39.5 120 39.5 C123 39.5 125 41 125 44 V54"
            stroke={ink}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span
          className="font-mono-label absolute bottom-[13px] text-[6.5px] font-bold tracking-[0.06em]"
          style={{ color: stampRed }}
        >
          DL·110001
        </span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={onToggleDusk}
      title={label}
      aria-label={label}
      className="group relative inline-flex shrink-0 rotate-[3.5deg] cursor-pointer select-none items-center transition-transform duration-300 hover:rotate-[0.5deg] active:scale-[0.97] focus:outline-none"
    >
      <svg width="166" height="96" viewBox="0 0 166 96" fill="none">
        <circle cx="48" cy="48" r="26" stroke={stampRed} strokeWidth="1.15" strokeDasharray="3 2" opacity="0.72" />
        <circle cx="48" cy="48" r="20" stroke={stampRed} strokeWidth="0.9" opacity="0.65" />
        <path d="M26 48 H70 M32 41 H64 M32 55 H64" stroke={stampRed} strokeWidth="0.8" opacity="0.5" />
        <path d="M68 38 Q78 33 88 38 T108 38 T126 38" stroke={stampRed} strokeWidth="1.05" strokeLinecap="round" opacity="0.58" />
        <path d="M68 48 Q78 43 88 48 T108 48 T126 48" stroke={stampRed} strokeWidth="1.05" strokeLinecap="round" opacity="0.58" />
        <path d="M68 58 Q78 53 88 58 T108 58 T126 58" stroke={stampRed} strokeWidth="1.05" strokeLinecap="round" opacity="0.58" />
        <path
          d="M84 12 C86 15 90 15 92 12 C94 15 98 15 100 12 C102 15 106 15 108 12 C110 15 114 15 116 12 C118 15 122 15 124 12 C126 15 130 15 132 12 C134 15 138 15 140 12 C142 15 146 15 148 12 C150 15 154 15 156 12 L156 20 C153 22 153 26 156 28 C153 30 153 34 156 36 C153 38 153 42 156 44 C153 46 153 50 156 52 C153 54 153 58 156 60 C153 62 153 66 156 68 C153 70 153 74 156 76 L156 84 C154 81 150 81 148 84 C146 81 142 81 140 84 C138 81 134 81 132 84 C130 81 126 81 124 84 C122 81 118 81 116 84 C114 81 110 81 108 84 C106 81 102 81 100 84 C98 81 94 81 92 84 C90 81 86 81 84 84 L84 76 C87 74 87 70 84 68 C87 66 87 62 84 60 C87 58 87 54 84 52 C87 50 87 46 84 44 C87 42 87 38 84 36 C87 34 87 30 84 28 C87 26 87 22 84 20 Z"
          fill={paper}
          stroke={ink}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <rect x="91" y="19" width="58" height="58" stroke={ink} strokeWidth="0.85" opacity="0.6" />
        {dusk ? (
          <path d="M138 27 A4.5 4.5 0 1 1 133 34 A3.5 3.5 0 1 0 138 27 Z" fill={sunFill} />
        ) : (
          <circle cx="136" cy="31" r="4.5" fill={sunFill} fillOpacity="0.45" stroke={stampRed} strokeWidth="1" />
        )}
        <path
          d="M104 54 H136 M108 54 V36 L106 34 H134 L132 36 V54 M115 54 V44 C115 41 117 39.5 120 39.5 C123 39.5 125 41 125 44 V54"
          stroke={ink}
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M102 64 H138" stroke={stampRed} strokeWidth="0.9" opacity="0.5" />
      </svg>
      <span
        className="font-mono-label absolute left-[92px] top-[63px] w-[56px] text-center text-[7.5px] font-bold tracking-[0.08em]"
        style={{ color: stampRed }}
      >
        DL·110001
      </span>
      <span
        className="font-mono-label absolute left-[26px] top-[43px] w-[44px] text-center text-[6.5px] font-semibold tracking-[0.06em]"
        style={{ color: stampRed }}
      >
        DELHI GPO
      </span>
      <span className="font-mono-label pointer-events-none absolute -bottom-4 right-1 text-[8.5px] tracking-[0.06em] text-[var(--subtle)] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        {dusk ? 'morning [d]' : 'dusk [d]'}
      </span>
    </button>
  )
}
