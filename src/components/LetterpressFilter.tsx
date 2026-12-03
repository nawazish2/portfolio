export function LetterpressFilter({ dusk = false }: { dusk?: boolean }) {
  return (
    <>
      <svg className="pointer-events-none fixed h-0 w-0 overflow-hidden" aria-hidden="true">
        <defs>
          <filter id="ink-press" x="-2%" y="-2%" width="104%" height="104%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="2"
              seed="11"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="0.45"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          <filter id="paper-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
      </svg>
      {/* Subtle 2.5% archival cotton-paper grain overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-500"
        style={{
          opacity: dusk ? 0.045 : 0.025,
          filter: 'url(#paper-grain)',
          backgroundColor: dusk ? '#ffffff' : '#000000',
        }}
      />
    </>
  )
}
