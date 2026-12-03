import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import rough from 'roughjs'
import type { Drawable, Options } from 'roughjs/bin/core'
import { playMetroChime } from '../utils/metroChime'
import { shuffleTo } from '../utils/shuffleText'

interface MetroStop {
  name: string
  line: string
  color: string
  stripeBg: string
}

const METRO_STOPS: MetroStop[] = [
  { name: 'central secretariat', line: 'yellow line', color: '#E29B1E', stripeBg: '#F7C948' },
  { name: 'rajiv chowk', line: 'blue line', color: '#2454D8', stripeBg: '#4B7BF5' },
  { name: 'hauz khas', line: 'magenta line', color: '#C22D74', stripeBg: '#DF5C9B' },
  { name: 'chandni chowk', line: 'yellow line', color: '#E29B1E', stripeBg: '#F7C948' },
  { name: 'khan market', line: 'violet line', color: '#7445B2', stripeBg: '#9B6FD6' },
  { name: 'jor bagh', line: 'yellow line', color: '#E29B1E', stripeBg: '#F7C948' },
]

interface RenderedPath {
  d: string
  stroke: string
  strokeWidth: number
  fill: string
  opacity?: number
}

const gen = rough.generator()

function toPaths(drawable: Drawable, opacity = 1): RenderedPath[] {
  return gen.toPaths(drawable).map((p) => ({
    d: p.d,
    stroke: p.stroke || 'none',
    strokeWidth: p.strokeWidth || 1,
    fill: p.fill || 'none',
    opacity,
  }))
}

function RoughGroup({ items }: { items: RenderedPath[] }) {
  return (
    <>
      {items.map((p, idx) => (
        <path
          key={idx}
          d={p.d}
          stroke={p.stroke}
          strokeWidth={p.strokeWidth}
          fill={p.fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={p.opacity}
        />
      ))}
    </>
  )
}

function addSoftTree(
  out: RenderedPath[],
  cx: number,
  groundY: number,
  scale: number,
  color: string,
  paperBg: string,
  trunkColor: string,
  seedBase: number,
) {
  const th = 34 * scale
  out.push(
    ...toPaths(
      gen.curve(
        [
          [cx - 2 * scale, groundY],
          [cx - 1.2 * scale, groundY - th * 0.55],
          [cx - 7 * scale, groundY - th],
        ],
        { stroke: trunkColor, strokeWidth: 1.35 * scale, roughness: 0.9, seed: seedBase },
      ),
    ),
    ...toPaths(
      gen.curve(
        [
          [cx + 2 * scale, groundY],
          [cx + 1.2 * scale, groundY - th * 0.5],
          [cx + 7 * scale, groundY - th * 0.95],
        ],
        { stroke: trunkColor, strokeWidth: 1.25 * scale, roughness: 0.9, seed: seedBase + 1 },
      ),
    ),
  )

  const lobes: [number, number, number, number, number][] = [
    [cx - 12 * scale, groundY - th - 10 * scale, 30 * scale, 23 * scale, -36],
    [cx + 13 * scale, groundY - th - 9 * scale, 28 * scale, 22 * scale, -44],
    [cx + 1 * scale, groundY - th - 20 * scale, 34 * scale, 27 * scale, -40],
  ]

  lobes.forEach(([lx, ly, w, h, angle], idx) => {
    out.push(
      ...toPaths(
        gen.ellipse(lx, ly, w, h, {
          fill: paperBg,
          fillStyle: 'solid',
          stroke: 'none',
          seed: seedBase + 10 + idx,
        }),
      ),
    )
    out.push(
      ...toPaths(
        gen.ellipse(lx, ly, w, h, {
          stroke: color,
          strokeWidth: 1.15,
          fill: color,
          fillStyle: 'hachure',
          hachureAngle: angle,
          hachureGap: 4.5,
          fillWeight: 0.85,
          roughness: 1.35,
          seed: seedBase + 20 + idx,
        }),
        0.78,
      ),
    )
  })
}

type TrainPhase = 'approaching' | 'boarding' | 'departing'

export function DelhiMetroScene({ dusk = false }: { dusk?: boolean }) {
  const [stopIdx, setStopIdx] = useState(0)
  const [stationLabel, setStationLabel] = useState(METRO_STOPS[0].name)
  const [phaseLabel, setPhaseLabel] = useState<'approaching' | 'boarding' | 'express'>('approaching')
  const [doorsOpen, setDoorsOpen] = useState(false)
  const [sparkKey, setSparkKey] = useState(0)

  const trainGroupRef = useRef<SVGGElement | null>(null)
  const mobileTrainRef = useRef<SVGGElement | null>(null)
  const bgLayerRef = useRef<SVGGElement | null>(null)
  const midLayerRef = useRef<SVGGElement | null>(null)
  const fgLayerRef = useRef<SVGGElement | null>(null)
  const waveLayerRef = useRef<SVGGElement | null>(null)
  const birdsRef = useRef<SVGGElement | null>(null)
  const petalRefs = useRef<(SVGGElement | null)[]>([])

  // Physics state refs
  const phaseRef = useRef<TrainPhase>('approaching')
  const trainXRef = useRef(-180)
  const velocityRef = useRef(135)
  const boardTimerRef = useRef(0)
  const expressBoostRef = useRef(0)
  const targetMouseRef = useRef(0)
  const smoothMouseRef = useRef(0)
  const cancelShuffleRef = useRef<(() => void) | null>(null)

  const currentStop = METRO_STOPS[stopIdx]

  const advanceStationName = useCallback(() => {
    setStopIdx((prev) => {
      const next = (prev + 1) % METRO_STOPS.length
      cancelShuffleRef.current?.()
      cancelShuffleRef.current = shuffleTo(METRO_STOPS[next].name, setStationLabel, 340)
      return next
    })
  }, [])

  const triggerExpressDispatch = useCallback(() => {
    playMetroChime()
    setSparkKey((k) => k + 1)
    advanceStationName()

    // If currently boarding, close doors and launch immediately!
    if (phaseRef.current === 'boarding') {
      phaseRef.current = 'departing'
      setDoorsOpen(false)
      setPhaseLabel('express')
      velocityRef.current = 110
      expressBoostRef.current = 240
    } else {
      expressBoostRef.current = 230
      setPhaseLabel('express')
    }
  }, [advanceStationName])

  // Keyboard Space listener
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && !e.repeat) {
        const tag = (e.target as HTMLElement | null)?.tagName
        if (tag === 'INPUT' || tag === 'TEXTAREA') return
        e.preventDefault()
        triggerExpressDispatch()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [triggerExpressDispatch])

  // Subtle horizontal mouse parallax tracker
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const norm = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2
      targetMouseRef.current = norm
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMouseMove)
  }, [])

  // 60fps Station Stop/Go Physics + Parallax + Drifting Waves/Birds/Petals
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      if (trainGroupRef.current) {
        trainGroupRef.current.setAttribute('transform', 'translate(148, 0)')
      }
      return
    }

    let raf = 0
    let last = performance.now()
    const LOOP_START = -475
    const STATION_STOP_X = 148
    const LOOP_END = 915

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now

      // Smoothly damp mouse parallax
      smoothMouseRef.current += (targetMouseRef.current - smoothMouseRef.current) * Math.min(1, dt * 4.5)
      const mx = smoothMouseRef.current
      if (bgLayerRef.current) bgLayerRef.current.setAttribute('transform', `translate(${(mx * -4).toFixed(2)}, 0)`)
      if (midLayerRef.current) midLayerRef.current.setAttribute('transform', `translate(${(mx * -8).toFixed(2)}, 0)`)
      if (fgLayerRef.current) fgLayerRef.current.setAttribute('transform', `translate(${(mx * -12).toFixed(2)}, 0)`)

      // Decay express boost
      expressBoostRef.current *= Math.pow(0.2, dt)
      if (expressBoostRef.current < 1) expressBoostRef.current = 0

      let tiltDeg = 0

      if (phaseRef.current === 'approaching') {
        const distToStation = STATION_STOP_X - trainXRef.current
        if (expressBoostRef.current > 40) {
          // Express pass right through!
          velocityRef.current = Math.min(340, velocityRef.current + 360 * dt)
          trainXRef.current += velocityRef.current * dt
          if (trainXRef.current > STATION_STOP_X + 20) {
            phaseRef.current = 'departing'
          }
        } else if (distToStation <= 1.2) {
          // Arrived cleanly at station platform
          trainXRef.current = STATION_STOP_X
          velocityRef.current = 0
          phaseRef.current = 'boarding'
          boardTimerRef.current = 0
          setDoorsOpen(true)
          setPhaseLabel('boarding')
        } else {
          // Smooth realistic braking curve into station
          const targetSpeed = Math.max(18, Math.min(175, distToStation * 1.15))
          velocityRef.current += (targetSpeed - velocityRef.current) * Math.min(1, dt * 5)
          trainXRef.current += velocityRef.current * dt
          if (distToStation < 140) {
            tiltDeg = 0.45 * (1 - distToStation / 140) // subtle nose dip while braking
          }
        }
      } else if (phaseRef.current === 'boarding') {
        boardTimerRef.current += dt
        if (boardTimerRef.current >= 2.2) {
          setDoorsOpen(false)
        }
        if (boardTimerRef.current >= 2.65) {
          phaseRef.current = 'departing'
          velocityRef.current = 16
          setSparkKey((k) => k + 1)
          setPhaseLabel('approaching')
        }
      } else if (phaseRef.current === 'departing') {
        // Smooth acceleration out of station
        const cruise = 225 + expressBoostRef.current
        velocityRef.current += (cruise - velocityRef.current) * Math.min(1, dt * 2.1)
        trainXRef.current += velocityRef.current * dt
        if (velocityRef.current < 160) {
          tiltDeg = -0.35 // subtle tail-squat on launch
        }
        if (trainXRef.current > LOOP_END) {
          trainXRef.current = LOOP_START
          velocityRef.current = 175
          phaseRef.current = 'approaching'
          setPhaseLabel('approaching')
        }
      }

      const speedFactor = Math.min(1, velocityRef.current / 180)
      const bounce = Math.sin(now * 0.013) * 0.55 * speedFactor
      if (trainGroupRef.current) {
        trainGroupRef.current.setAttribute(
          'transform',
          `translate(${trainXRef.current.toFixed(2)}, ${bounce.toFixed(2)}) rotate(${tiltDeg.toFixed(2)}, 220, 298)`,
        )
      }
      if (mobileTrainRef.current) {
        // Map desktop loop (-475..915, station at 148) cleanly to mobile viewBox (-210..270, station at 18)
        const mobileX = ((trainXRef.current - 148) * 0.36) + 18
        mobileTrainRef.current.setAttribute(
          'transform',
          `translate(${mobileX.toFixed(2)}, ${(bounce * 0.7).toFixed(2)})`,
        )
      }

      // Gently shimmering Yamuna waves
      if (waveLayerRef.current) {
        const wx = Math.sin(now * 0.00085) * 14
        waveLayerRef.current.setAttribute('transform', `translate(${wx.toFixed(2)}, 0)`)
      }

      // Slow-gliding birds across the upper sky
      if (birdsRef.current) {
        const bx = ((now * 0.014) % 1620) - 180
        const by = Math.sin(now * 0.0018) * 4.5
        birdsRef.current.setAttribute('transform', `translate(${bx.toFixed(1)}, ${by.toFixed(1)})`)
      }

      // Drifting marigold petals
      petalRefs.current.forEach((el, i) => {
        if (!el) return
        const t = now * 0.00055 + i * 1.7
        const dx = Math.sin(t) * 14
        const dy = Math.cos(t * 0.85) * 7
        const rot = Math.sin(t * 1.1) * 18
        el.setAttribute('transform', `translate(${dx.toFixed(1)}, ${dy.toFixed(1)}) rotate(${rot.toFixed(1)})`)
      })

      raf = requestAnimationFrame(animate)
    }

    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Theme-aware architectural palette
  const palette = useMemo(
    () =>
      dusk
        ? {
            paper: '#151412',
            sand: '#E06C47',
            rust: '#C95A38',
            ochre: '#F2B441',
            neem: '#5C9B74',
            yamuna: '#5B8AF5',
            ink: '#EAE3D7',
            trunk: '#948B7F',
            graphite: '#7A746B',
            light: '#3A3631',
            viaductFill: '#2C2621',
            coachFill: '#262420',
            windowFill: '#F7D27A',
            cabFill: '#F5C451',
          }
        : {
            paper: '#FFFFFF',
            sand: '#C64B28',
            rust: '#9A381D',
            ochre: '#E29B1E',
            neem: '#3F6E52',
            yamuna: '#2454D8',
            ink: '#191817',
            trunk: '#544E47',
            graphite: '#8A857C',
            light: '#D5D1C9',
            viaductFill: '#DFD6C8',
            coachFill: '#DEDAD2',
            windowFill: '#EDF1F5',
            cabFill: '#262C38',
          },
    [dusk],
  )

  // Static rough.js layers (Arched Heritage Viaduct, Station Canopy, Trees, India Gate, Yamuna Waves)
  const { viaductPaths, stationPaths, treesPaths, indiaGatePaths, wavePaths, petals } = useMemo(() => {
    const GROUND = 368
    const VIADUCT_Y = 296
    const VX_END = 876
    const { paper, sand, rust, ochre, neem, yamuna, ink, trunk, graphite, light, viaductFill } = palette

    const viaduct: RenderedPath[] = []
    const station: RenderedPath[] = []
    const trees: RenderedPath[] = []
    const gate: RenderedPath[] = []
    const waves: RenderedPath[] = []

    // 1. Delicate OHE catenary masts & overhead wire
    ;[96, 386, 676].forEach((mx, i) => {
      viaduct.push(
        ...toPaths(gen.line(mx, VIADUCT_Y, mx, VIADUCT_Y - 72, { stroke: light, strokeWidth: 1.1, roughness: 0.65, seed: 10 + i })),
        ...toPaths(gen.line(mx, VIADUCT_Y - 64, mx + 14, VIADUCT_Y - 64, { stroke: light, strokeWidth: 0.9, roughness: 0.55, seed: 20 + i })),
      )
    })
    viaduct.push(
      ...toPaths(gen.line(0, VIADUCT_Y - 64, VX_END - 20, VIADUCT_Y - 64, { stroke: graphite, strokeWidth: 0.75, roughness: 0.45, seed: 30 }), 0.48),
    )

    // 2. GRACEFUL ARCHED HERITAGE VIADUCT (5 Sweeping Elliptical Stone Arches!)
    // Solid sandstone/parchment masonry spandrel body
    viaduct.push(
      ...toPaths(gen.rectangle(-2, VIADUCT_Y + 8, VX_END + 2, GROUND - (VIADUCT_Y + 8), { fill: paper, fillStyle: 'solid', stroke: 'none', seed: 40 })),
      ...toPaths(
        gen.rectangle(-2, VIADUCT_Y + 8, VX_END + 2, GROUND - (VIADUCT_Y + 8), {
          stroke: 'none',
          fill: viaductFill,
          fillStyle: 'hachure',
          hachureAngle: -38,
          hachureGap: 5.4,
          fillWeight: 0.85,
          roughness: 1.0,
          seed: 41,
        }),
        0.75,
      ),
    )

    // Carve 5 graceful elliptical arches out of the viaduct body
    const archCenters = [88, 256, 424, 592, 760]
    const archRx = 66
    const archRy = 42
    const archSpringY = GROUND
    archCenters.forEach((acx, idx) => {
      const archPoly: [number, number][] = []
      for (let i = 0; i <= 16; i++) {
        const a = Math.PI + (Math.PI * i) / 16
        archPoly.push([acx + archRx * Math.cos(a), archSpringY + archRy * Math.sin(a)])
      }
      archPoly.push([acx + archRx, GROUND + 2], [acx - archRx, GROUND + 2])

      // White/paper cutout + warm sandstone/ink double arch rim
      viaduct.push(
        ...toPaths(gen.polygon(archPoly, { fill: paper, fillStyle: 'solid', stroke: 'none', seed: 50 + idx })),
        ...toPaths(
          gen.curve(archPoly.slice(0, 17), {
            stroke: rust,
            strokeWidth: 1.5,
            roughness: 1.0,
            seed: 60 + idx,
          }),
        ),
        // Subtle inner arch ring (stone voussoir depth!)
        ...toPaths(
          gen.curve(
            archPoly.slice(1, 16).map(([x, y]) => [x, y - 4.5]),
            { stroke: sand, strokeWidth: 0.85, roughness: 0.85, seed: 70 + idx },
          ),
          0.6,
        ),
      )

      // Pier vertical stone accent between arches
      if (idx < archCenters.length - 1) {
        const pierMid = acx + 84
        viaduct.push(
          ...toPaths(gen.line(pierMid - 12, GROUND, pierMid - 12, VIADUCT_Y + 14, { stroke: rust, strokeWidth: 0.9, roughness: 0.8, seed: 80 + idx }), 0.65),
          ...toPaths(gen.line(pierMid + 12, GROUND, pierMid + 12, VIADUCT_Y + 14, { stroke: rust, strokeWidth: 0.9, roughness: 0.8, seed: 90 + idx }), 0.65),
        )
      }
    })

    // Upper viaduct deck & sandstone parapet ledge
    viaduct.push(
      ...toPaths(gen.rectangle(-2, VIADUCT_Y, VX_END + 2, 10, { fill: paper, fillStyle: 'solid', stroke: 'none', seed: 95 })),
      ...toPaths(
        gen.rectangle(-2, VIADUCT_Y, VX_END + 2, 10, {
          stroke: ink,
          strokeWidth: 1.4,
          fill: sand,
          fillStyle: 'hachure',
          hachureAngle: -38,
          hachureGap: 6.2,
          fillWeight: 0.72,
          roughness: 0.95,
          seed: 96,
        }),
        0.82,
      ),
      ...toPaths(gen.line(0, GROUND, 1440, GROUND, { stroke: ink, strokeWidth: 1.35, roughness: 1.0, seed: 98 }), 0.78),
    )

    // 3. CHARMING MINIMAL DMRC HERITAGE STATION CANOPY (at x = 232..432 behind train!)
    const sx1 = 232
    const sx2 = 432
    const canopyTop = VIADUCT_Y - 70
    // Slender iron station columns
    ;[sx1 + 16, sx1 + 100, sx2 - 16].forEach((cx, i) => {
      station.push(
        ...toPaths(gen.line(cx, VIADUCT_Y, cx, canopyTop + 4, { stroke: ink, strokeWidth: 1.15, roughness: 0.7, seed: 110 + i }), 0.75),
      )
    })
    // Arched heritage station canopy roof
    station.push(
      ...toPaths(
        gen.curve(
          [
            [sx1, canopyTop + 6],
            [(sx1 + sx2) / 2, canopyTop - 8],
            [sx2, canopyTop + 6],
          ],
          { stroke: rust, strokeWidth: 1.6, roughness: 0.9, seed: 115 },
        ),
      ),
      ...toPaths(gen.line(sx1 + 4, canopyTop + 8, sx2 - 4, canopyTop + 8, { stroke: ink, strokeWidth: 1.05, roughness: 0.75, seed: 116 }), 0.7),
    )
    // 3 Tiny sketched commuters waiting on the station platform
    ;[264, 280, 396].forEach((px, i) => {
      const h = i === 1 ? 12 : 14
      station.push(
        ...toPaths(gen.circle(px, VIADUCT_Y - h - 3, 4.2, { fill: ink, fillStyle: 'solid', stroke: 'none', seed: 120 + i }), 0.72),
        ...toPaths(gen.line(px, VIADUCT_Y - h, px, VIADUCT_Y - 1, { stroke: ink, strokeWidth: 1.8, roughness: 0.6, seed: 125 + i }), 0.72),
      )
    })

    // 4. Shimmering Yamuna Blue Water Ripples under the viaduct arches
    ;[
      [34, 384], [148, 392], [254, 383], [372, 391], [488, 384],
      [602, 392], [718, 383], [834, 391], [984, 385], [1168, 392], [1338, 384],
    ].forEach(([wx, wy], i) => {
      waves.push(
        ...toPaths(
          gen.curve(
            [
              [wx, wy],
              [wx + 12, wy - 3.8],
              [wx + 24, wy],
              [wx + 36, wy - 3.8],
              [wx + 48, wy],
            ],
            { stroke: yamuna, strokeWidth: 1.35, roughness: 0.9, seed: 150 + i },
          ),
          0.72,
        ),
      )
    })

    // 5. Lush Lutyens Trees masking the viaduct transition + far framing trees
    addSoftTree(trees, 56, GROUND, 0.85, ochre, paper, trunk, 200)
    addSoftTree(trees, 858, GROUND, 1.24, neem, paper, trunk, 240)
    addSoftTree(trees, 898, GROUND, 1.06, ochre, paper, trunk, 280)
    addSoftTree(trees, 938, GROUND, 0.86, sand, paper, trunk, 320)
    addSoftTree(trees, 1286, GROUND, 0.98, ochre, paper, trunk, 360)

    // 6. Unobstructed Hero India Gate (ig = 1126)
    const ig = 1126
    const sandOpts = (seed: number, gap = 6.2): Options => ({
      stroke: sand,
      strokeWidth: 1.55,
      fill: sand,
      fillStyle: 'hachure',
      hachureAngle: -38,
      hachureGap: gap,
      fillWeight: 0.82,
      roughness: 1.15,
      seed,
    })

    gate.push(
      ...toPaths(gen.rectangle(ig - 48, 82, 96, 16, { fill: paper, fillStyle: 'solid', stroke: 'none', seed: 400 })),
      ...toPaths(gen.rectangle(ig - 48, 82, 96, 16, sandOpts(401, 6.0)), 0.85),
      ...toPaths(gen.curve([[ig - 28, 82], [ig, 66], [ig + 28, 82]], { stroke: sand, strokeWidth: 1.35, roughness: 1.1, seed: 402 })),
      ...toPaths(gen.rectangle(ig - 76, 94, 152, 8.5, { fill: paper, fillStyle: 'solid', stroke: rust, strokeWidth: 1.2, roughness: 1.0, seed: 403 })),
      ...toPaths(gen.rectangle(ig - 98, 102.5, 196, 26, { fill: paper, fillStyle: 'solid', stroke: 'none', seed: 404 })),
      ...toPaths(gen.rectangle(ig - 98, 102.5, 196, 26, sandOpts(405, 6.8)), 0.78),
    )

    const cornicePts: [number, number][] = [
      [ig - 126, 139],
      [ig - 115, 128.5],
      [ig + 115, 128.5],
      [ig + 126, 139],
    ]
    gate.push(
      ...toPaths(gen.polygon(cornicePts, { fill: paper, fillStyle: 'solid', stroke: 'none', seed: 406 })),
      ...toPaths(gen.polygon(cornicePts, { ...sandOpts(407, 4.6), stroke: rust, strokeWidth: 1.6 })),
      ...toPaths(gen.rectangle(ig - 115, 139, 230, 6.5, { fill: paper, fillStyle: 'solid', stroke: rust, strokeWidth: 1.15, roughness: 0.9, seed: 408 })),
      ...toPaths(gen.rectangle(ig - 106, 145.5, 212, GROUND - 145.5, { fill: paper, fillStyle: 'solid', stroke: 'none', seed: 409 })),
      ...toPaths(gen.rectangle(ig - 106, 145.5, 212, GROUND - 145.5, sandOpts(410, 6.4)), 0.85),
    )

    ;[ig - 77, ig + 77].forEach((mx, i) => {
      gate.push(
        ...toPaths(gen.circle(mx, 186, 24, { fill: paper, fillStyle: 'solid', stroke: rust, strokeWidth: 1.2, roughness: 0.9, seed: 415 + i })),
        ...toPaths(gen.circle(mx, 186, 10, { fill: paper, fillStyle: 'solid', stroke: sand, strokeWidth: 0.9, roughness: 0.75, seed: 420 + i })),
      )
    })

    const archOuter: [number, number][] = [
      [ig - 46, GROUND],
      [ig - 46, 228],
    ]
    for (let i = 0; i <= 14; i++) {
      const a = Math.PI + (Math.PI * i) / 14
      archOuter.push([ig + 46 * Math.cos(a), 228 + 48 * Math.sin(a)])
    }
    archOuter.push([ig + 46, GROUND])

    const archDepth: [number, number][] = [
      [ig - 36, GROUND],
      [ig - 36, 230],
    ]
    for (let i = 0; i <= 14; i++) {
      const a = Math.PI + (Math.PI * i) / 14
      archDepth.push([ig + 36 * Math.cos(a) + 4.5, 230 + 39 * Math.sin(a) + 3])
    }
    archDepth.push([ig + 40.5, GROUND])

    gate.push(
      ...toPaths(gen.polygon(archOuter, { fill: paper, fillStyle: 'solid', stroke: rust, strokeWidth: 1.6, roughness: 1.1, seed: 425 })),
      ...toPaths(gen.curve(archDepth, { stroke: rust, strokeWidth: 1.05, roughness: 0.9, seed: 426 }), 0.65),
    )

    ;[ig - 77, ig + 77].forEach((nx, i) => {
      gate.push(
        ...toPaths(
          gen.polygon(
            [
              [nx - 13, 256],
              [nx, 246],
              [nx + 13, 256],
            ],
            { fill: paper, fillStyle: 'solid', stroke: rust, strokeWidth: 1.15, roughness: 0.9, seed: 430 + i },
          ),
        ),
        ...toPaths(
          gen.polygon(
            [
              [nx - 10.5, GROUND],
              [nx - 10.5, 268],
              [nx, 258],
              [nx + 10.5, 268],
              [nx + 10.5, GROUND],
            ],
            { fill: paper, fillStyle: 'solid', stroke: rust, strokeWidth: 1.2, roughness: 0.95, seed: 435 + i },
          ),
        ),
      )
    })

    gate.push(
      ...toPaths(
        gen.polygon(
          [
            [ig - 122, GROUND],
            [ig - 116, GROUND - 8],
            [ig + 116, GROUND - 8],
            [ig + 122, GROUND],
          ],
          { fill: paper, fillStyle: 'solid', stroke: 'none', seed: 440 },
        ),
      ),
      ...toPaths(
        gen.polygon(
          [
            [ig - 122, GROUND],
            [ig - 116, GROUND - 8],
            [ig + 116, GROUND - 8],
            [ig + 122, GROUND],
          ],
          { ...sandOpts(441, 4.6), stroke: rust, strokeWidth: 1.45 },
        ),
      ),
      ...toPaths(
        gen.polygon(
          [
            [ig - 16, GROUND],
            [ig - 12, GROUND - 13],
            [ig + 12, GROUND - 13],
            [ig + 16, GROUND],
          ],
          { fill: ink, fillStyle: 'hachure', hachureGap: 3.4, stroke: ink, strokeWidth: 1.25, roughness: 0.9, seed: 442 },
        ),
      ),
    )

    const petalConfigs = [
      { cx: 340, cy: 138, color: ochre },
      { cx: 586, cy: 168, color: sand },
      { cx: 812, cy: 118, color: ochre },
      { cx: 962, cy: 146, color: sand },
      { cx: 1296, cy: 162, color: ochre },
    ]

    return {
      viaductPaths: viaduct,
      stationPaths: station,
      treesPaths: trees,
      indiaGatePaths: gate,
      wavePaths: waves,
      petals: petalConfigs,
    }
  }, [palette])

  // Dynamic 2-car Delhi Metro paths (with open/closed sliding doors!)
  const trainPaths = useMemo(() => {
    const ty = 295
    const { paper, ink, rust, graphite, coachFill, windowFill, cabFill } = palette
    const stripeColor = currentStop.color
    const stripeBg = currentStop.stripeBg
    const out: RenderedPath[] = []

    // Trailing motion wisps (hidden while stopped at station)
    if (!doorsOpen) {
      out.push(
        ...toPaths(gen.line(-44, ty - 30, -14, ty - 30, { stroke: graphite, strokeWidth: 1.15, roughness: 0.65, seed: 500 }), 0.5),
        ...toPaths(gen.line(-34, ty - 19, -12, ty - 19, { stroke: graphite, strokeWidth: 0.95, roughness: 0.65, seed: 501 }), 0.38),
      )
    }

    const drawDoor = (dx: number, dw: number, seedBase: number) => {
      if (doorsOpen) {
        // Warm illuminated open Metro doorway!
        out.push(
          ...toPaths(
            gen.rectangle(dx, ty - 36, dw, 30, {
              fill: dusk ? '#F5C451' : '#FFF3CE',
              fillStyle: 'solid',
              stroke: ink,
              strokeWidth: 1.1,
              roughness: 0.7,
              seed: seedBase,
            }),
          ),
          // Slid-back door leaves on edges
          ...toPaths(gen.line(dx + 3.5, ty - 36, dx + 3.5, ty - 6, { stroke: ink, strokeWidth: 0.9, roughness: 0.45, seed: seedBase + 1 })),
          ...toPaths(gen.line(dx + dw - 3.5, ty - 36, dx + dw - 3.5, ty - 6, { stroke: ink, strokeWidth: 0.9, roughness: 0.45, seed: seedBase + 2 })),
        )
      } else {
        out.push(
          ...toPaths(gen.rectangle(dx, ty - 36, dw, 30, { fill: paper, fillStyle: 'solid', stroke: ink, strokeWidth: 1.1, roughness: 0.75, seed: seedBase })),
          ...toPaths(gen.line(dx + dw / 2, ty - 36, dx + dw / 2, ty - 6, { stroke: ink, strokeWidth: 0.95, roughness: 0.5, seed: seedBase + 1 })),
          ...toPaths(gen.rectangle(dx + 3.5, ty - 33, dw - 7, 11.5, { fill: windowFill, fillStyle: 'solid', stroke: ink, strokeWidth: 0.85, roughness: 0.6, seed: seedBase + 2 })),
        )
      }
    }

    // Coach 1 (x = 0..200)
    const c1w = 200
    out.push(
      ...toPaths(gen.rectangle(48, ty - 48, 86, 6.5, { fill: paper, fillStyle: 'solid', stroke: ink, strokeWidth: 1.15, roughness: 0.8, seed: 505 })),
      ...toPaths(gen.rectangle(0, ty - 42, c1w, 37, { fill: paper, fillStyle: 'solid', stroke: 'none', seed: 506 })),
      ...toPaths(
        gen.rectangle(0, ty - 42, c1w, 37, {
          stroke: ink,
          strokeWidth: 1.6,
          fill: coachFill,
          fillStyle: 'hachure',
          hachureAngle: -38,
          hachureGap: 6.4,
          fillWeight: 0.65,
          roughness: 0.95,
          seed: 507,
        }),
      ),
      ...toPaths(gen.rectangle(1, ty - 17, c1w - 2, 6.5, { fill: stripeBg, fillStyle: 'solid', stroke: 'none', seed: 508 })),
      ...toPaths(
        gen.rectangle(1, ty - 17, c1w - 2, 6.5, {
          stroke: 'none',
          fill: stripeColor,
          fillStyle: 'hachure',
          hachureAngle: -20,
          hachureGap: 2.0,
          fillWeight: 1.4,
          roughness: 0.7,
          seed: 509,
        }),
      ),
      ...toPaths(gen.line(1, ty - 17.5, c1w - 1, ty - 17.5, { stroke: rust, strokeWidth: 0.85, roughness: 0.55, seed: 510 }), 0.65),
    )

    ;[14, 86, 158].forEach((wx, i) => {
      out.push(
        ...toPaths(gen.rectangle(wx, ty - 35, 26, 13, { fill: windowFill, fillStyle: 'solid', stroke: ink, strokeWidth: 1.15, roughness: 0.75, seed: 512 + i })),
      )
    })
    drawDoor(50, 26, 518)
    drawDoor(122, 26, 524)
    ;[36, c1w - 36].forEach((bx, i) => {
      out.push(
        ...toPaths(gen.rectangle(bx - 16, ty - 5, 32, 5, { fill: ink, fillStyle: 'hachure', hachureGap: 2.8, stroke: ink, strokeWidth: 1.15, roughness: 0.65, seed: 530 + i })),
      )
    })

    // Articulated gangway
    out.push(
      ...toPaths(gen.rectangle(c1w, ty - 39, 10, 33, { fill: coachFill, fillStyle: 'solid', stroke: ink, strokeWidth: 1.2, roughness: 0.7, seed: 535 })),
    )

    // Coach 2 (Lead driving coach: x = 210..438)
    const c2x = c1w + 10
    const px = c2x + 126
    out.push(
      ...toPaths(gen.rectangle(c2x + 30, ty - 48, 70, 6.5, { fill: paper, fillStyle: 'solid', stroke: ink, strokeWidth: 1.15, roughness: 0.8, seed: 540 })),
      ...toPaths(gen.line(px - 10, ty - 42, px - 20, ty - 53, { stroke: ink, strokeWidth: 1.2, roughness: 0.6, seed: 541 })),
      ...toPaths(gen.line(px - 20, ty - 53, px - 3, ty - 62.5, { stroke: ink, strokeWidth: 1.2, roughness: 0.6, seed: 542 })),
      ...toPaths(gen.line(px + 8, ty - 42, px + 18, ty - 53, { stroke: ink, strokeWidth: 1.2, roughness: 0.6, seed: 543 })),
      ...toPaths(gen.line(px + 18, ty - 53, px + 3, ty - 62.5, { stroke: ink, strokeWidth: 1.2, roughness: 0.6, seed: 544 })),
      ...toPaths(gen.line(px - 12, ty - 63, px + 12, ty - 63, { stroke: ink, strokeWidth: 1.55, roughness: 0.5, seed: 545 })),
    )

    const leadPts: [number, number][] = [
      [c2x, ty - 5],
      [c2x, ty - 42],
      [c2x + 186, ty - 42],
      [c2x + 222, ty - 22],
      [c2x + 228, ty - 9],
      [c2x + 218, ty - 5],
    ]
    const stripe2: [number, number][] = [
      [c2x + 1, ty - 17],
      [c2x + 223, ty - 17],
      [c2x + 225, ty - 10.5],
      [c2x + 1, ty - 10.5],
    ]
    const cabWin: [number, number][] = [
      [c2x + 172, ty - 38],
      [c2x + 188, ty - 38],
      [c2x + 214, ty - 22],
      [c2x + 172, ty - 22],
    ]

    out.push(
      ...toPaths(gen.polygon(leadPts, { fill: paper, fillStyle: 'solid', stroke: 'none', seed: 546 })),
      ...toPaths(
        gen.polygon(leadPts, {
          stroke: ink,
          strokeWidth: 1.65,
          fill: coachFill,
          fillStyle: 'hachure',
          hachureAngle: -38,
          hachureGap: 6.4,
          fillWeight: 0.65,
          roughness: 0.95,
          seed: 547,
        }),
      ),
      ...toPaths(gen.polygon(stripe2, { fill: stripeBg, fillStyle: 'solid', stroke: 'none', seed: 548 })),
      ...toPaths(
        gen.polygon(stripe2, {
          stroke: 'none',
          fill: stripeColor,
          fillStyle: 'hachure',
          hachureAngle: -20,
          hachureGap: 2.0,
          fillWeight: 1.4,
          roughness: 0.7,
          seed: 549,
        }),
      ),
      ...toPaths(gen.line(c2x + 1, ty - 17.5, c2x + 221, ty - 17.5, { stroke: rust, strokeWidth: 0.85, roughness: 0.55, seed: 550 }), 0.65),
      ...toPaths(gen.polygon(cabWin, { fill: cabFill, fillStyle: 'solid', stroke: ink, strokeWidth: 1.35, roughness: 0.7, seed: 551 })),
      ...toPaths(gen.circle(c2x + 222, ty - 13.5, 6.4, { fill: '#FFF2B2', fillStyle: 'solid', stroke: rust, strokeWidth: 1.05, roughness: 0.5, seed: 552 })),
    )

    ;[
      [c2x + 14, 26],
      [c2x + 86, 26],
      [c2x + 146, 18],
    ].forEach(([wx, ww], i) => {
      out.push(
        ...toPaths(gen.rectangle(wx, ty - 35, ww, 13, { fill: windowFill, fillStyle: 'solid', stroke: ink, strokeWidth: 1.15, roughness: 0.75, seed: 555 + i })),
      )
    })
    drawDoor(c2x + 50, 24, 560)
    drawDoor(c2x + 118, 24, 566)
    ;[c2x + 38, c2x + 166].forEach((bx, i) => {
      out.push(
        ...toPaths(gen.rectangle(bx - 16, ty - 5, 32, 5, { fill: ink, fillStyle: 'hachure', hachureGap: 2.8, stroke: ink, strokeWidth: 1.15, roughness: 0.65, seed: 572 + i })),
      )
    })

    return out
  }, [currentStop.color, currentStop.stripeBg, doorsOpen, dusk, palette])

  const statusVerb =
    phaseLabel === 'boarding' ? 'now at:' : phaseLabel === 'express' ? 'express →' : 'next:'

  return (
    <div
      onClick={triggerExpressDispatch}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') triggerExpressDispatch()
      }}
      aria-label="Delhi Metro animated scene — press Space or click to dispatch express train"
      className="relative w-full shrink-0 cursor-pointer select-none overflow-hidden focus:outline-none"
    >
      {/* Interactive Station Margin Annotation */}
      <div className="pointer-events-none absolute left-[24px] bottom-[56%] z-10 flex flex-col items-start gap-[2px] sm:left-[26%] sm:bottom-[48%]">
        <div className="flex items-center gap-[7px]">
          <span
            className={`h-[7px] w-[7px] rounded-full transition-all duration-300 ${doorsOpen ? 'scale-125' : ''}`}
            style={{ backgroundColor: currentStop.color }}
          />
          <span className="font-editorial text-[12px] italic leading-[17px] text-[var(--sandstone)] sm:text-[13.5px]">
            {statusVerb} {stationLabel}
          </span>
        </div>
        <div className="flex items-start gap-[6px] pl-[14px]">
          <svg width="32" height="22" viewBox="0 0 38 28" fill="none" aria-hidden="true">
            <path d="M6 2 Q10 18 32 22" stroke="var(--sandstone)" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M26 17 L33 22 L26 26" stroke="var(--sandstone)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-mono-label pt-[2px] text-[8.5px] tracking-[0.04em] text-[var(--subtle)] sm:text-[9.5px]">
            <span className="hidden sm:inline">space · express stop</span>
            <span className="sm:hidden">tap · express stop</span>
          </span>
        </div>
      </div>

      {/* DEDICATED MOBILE SCENE (< 640px): Both Gliding Metro + Arched Viaduct + India Gate Fit Cleanly! */}
      <svg
        viewBox="0 0 420 225"
        preserveAspectRatio="xMidYMax meet"
        className="block h-[220px] w-full sm:hidden"
        fill="none"
      >
        <defs>
          <clipPath id="mobile-metro-clip">
            <rect x="0" y="95" width="234" height="110" />
          </clipPath>
        </defs>

        {/* Soft watercolor blush behind India Gate */}
        <ellipse cx="334" cy="145" rx="68" ry="48" fill={palette.sand} opacity={dusk ? 0.14 : 0.08} filter="url(#watercolor-blur)" />

        {/* Dusk moon & stars on mobile */}
        {dusk && (
          <g>
            <path d="M272 28 A8 8 0 1 1 264 38 A6.5 6.5 0 1 0 272 28 Z" fill="#F2B441" fillOpacity="0.88" />
            <circle cx="242" cy="44" r="1.2" fill="#F2EDE4" opacity="0.65" />
            <circle cx="386" cy="36" r="1.2" fill="#F2EDE4" opacity="0.6" />
            <circle cx="192" cy="32" r="1.1" fill="#F2EDE4" opacity="0.55" />
          </g>
        )}

        {/* Mobile Unobstructed India Gate (scaled cleanly from our rough.js hero!) */}
        <g transform="translate(334, 198) scale(0.54) translate(-1126, -368)">
          <RoughGroup items={indiaGatePaths} />
          <text
            x="1126"
            y="119"
            textAnchor="middle"
            fontFamily="Besley, Georgia, serif"
            fontSize="12"
            letterSpacing="4.5"
            fill={palette.rust}
            opacity="0.85"
          >
            INDIA
          </text>
          {dusk && <circle cx="1126" cy="344" r="38" fill="url(#flame-halo)" />}
          <g className="animate-flame">
            <path
              d="M1126 353 Q1121 344 1126 334 Q1131 344 1126 353 Z"
              fill={palette.ochre}
              stroke={palette.sand}
              strokeWidth="1.2"
            />
          </g>
        </g>

        {/* Mobile Curved Heritage Station Canopy */}
        <g opacity="0.85">
          <path d="M52 162 V124 M110 162 V120 M168 162 V124" stroke={palette.ink} strokeWidth="1.05" strokeLinecap="round" />
          <path d="M40 126 Q110 113 180 126" stroke={palette.rust} strokeWidth="1.45" strokeLinecap="round" />
          <path d="M44 128 H176" stroke={palette.ink} strokeWidth="0.9" strokeLinecap="round" opacity="0.65" />
        </g>

        {/* Mobile 3-Arch Sandstone Yamuna Viaduct */}
        <g>
          <path d="M0 124 H232" stroke={palette.graphite} strokeWidth="0.65" opacity="0.5" />
          <rect x="0" y="166" width="236" height="32" fill={palette.viaductFill} opacity="0.5" />
          {/* 3 elliptical arches */}
          {[40, 118, 196].map((ax, i) => (
            <g key={i}>
              <path d={`M${ax - 30} 198 A30 22 0 0 1 ${ax + 30} 198 Z`} fill={palette.paper} />
              <path d={`M${ax - 30} 198 A30 22 0 0 1 ${ax + 30} 198`} stroke={palette.rust} strokeWidth="1.35" strokeLinecap="round" />
            </g>
          ))}
          <rect x="0" y="161" width="236" height="6" fill={palette.paper} stroke={palette.ink} strokeWidth="1.2" />
          <path d="M0 198 H420" stroke={palette.ink} strokeWidth="1.15" opacity="0.78" />
        </g>

        {/* Mobile Gliding Lead Yellow Line Metro Coach */}
        <g clipPath="url(#mobile-metro-clip)">
          <g ref={mobileTrainRef} transform="translate(18, 0)">
            <g transform="translate(0, 160) scale(0.68) translate(-210, -295)">
              {dusk && (
                <polygon points="434,282 515,270 515,294 434,288" fill="url(#headlight-cone)" />
              )}
              <RoughGroup items={trainPaths} />
              {sparkKey > 0 && (
                <g key={`m-${sparkKey}`} className="animate-spark">
                  <path
                    d="M336 232 L330 219 M336 232 L344 220 M336 232 L322 229 M336 232 L350 230"
                    stroke="#F2B441"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="336" cy="232" r="4" fill="#FFF4C2" />
                </g>
              )}
            </g>
          </g>
        </g>

        {/* Two warm Lutyens Trees masking the viaduct transition */}
        <g transform="translate(238, 198) scale(0.55) translate(-858, -368)">
          <RoughGroup items={treesPaths} />
        </g>

        {/* Yamuna blue water ripples */}
        {[24, 96, 174, 260, 344].map((wx, i) => (
          <path
            key={i}
            d={`M${wx} ${i % 2 === 0 ? 210 : 215} Q${wx + 8} ${i % 2 === 0 ? 207 : 212} ${wx + 16} ${i % 2 === 0 ? 210 : 215} T${wx + 32} ${i % 2 === 0 ? 210 : 215}`}
            stroke={palette.yamuna}
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.72"
          />
        ))}
      </svg>

      {/* DESKTOP FULL-BLEED RESPONSIVE ROUGH.JS SVG SCENE (>= 640px) */}
      <svg
        viewBox="0 0 1440 410"
        preserveAspectRatio="xMidYMax slice"
        className="og-scene-svg hidden h-[325px] w-full sm:block md:h-[375px] lg:h-[400px]"
        fill="none"
      >
        <defs>
          <clipPath id="metro-viaduct-clip">
            <rect x="-20" y="170" width="880" height="190" />
          </clipPath>
          <filter id="watercolor-blur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
          <radialGradient id="flame-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F2B441" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#F2B441" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="headlight-cone" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#FFF0B8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFF0B8" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* LAYER 1: BACKGROUND (Soft Watercolor Washes, Dusk Sky, Gliding Birds, India Gate) */}
        <g ref={bgLayerRef}>
          {/* Whisper-soft hand-painted watercolor washes */}
          <g filter="url(#watercolor-blur)" opacity={dusk ? 0.12 : 0.085}>
            <ellipse cx="1126" cy="245" rx="170" ry="115" fill={palette.sand} />
            <ellipse cx="900" cy="310" rx="120" ry="62" fill={palette.ochre} />
            <ellipse cx="340" cy="330" rx="220" ry="54" fill={palette.ochre} />
          </g>

          {/* Dusk Stars & Crescent Moon above India Gate */}
          {dusk && (
            <g>
              <path
                d="M998 44 A12 12 0 1 1 986 58 A9.5 9.5 0 1 0 998 44 Z"
                fill="#F2B441"
                fillOpacity="0.88"
              />
              {[
                [914, 70, 1.5],
                [1054, 36, 1.2],
                [1238, 50, 1.6],
                [1324, 90, 1.2],
                [762, 60, 1.3],
                [484, 86, 1.2],
              ].map(([sx, sy, sr], idx) => (
                <circle key={idx} cx={sx} cy={sy} r={sr} fill="#F2EDE4" opacity="0.65" />
              ))}
            </g>
          )}

          {/* Slow-gliding sketched birds across upper sky */}
          <g ref={birdsRef} opacity={dusk ? 0.45 : 0.55}>
            <path d="M0 54 Q6 48 12 54 Q18 48 24 54" stroke={palette.ink} strokeWidth="1.2" strokeLinecap="round" />
            <path d="M32 40 Q37 35 42 40 Q47 35 52 40" stroke={palette.ink} strokeWidth="1.05" strokeLinecap="round" />
            <path d="M68 62 Q73 57 78 62 Q83 57 88 62" stroke={palette.ink} strokeWidth="1.0" strokeLinecap="round" />
          </g>

          {/* Unobstructed Hero India Gate + Flickering Amar Jawan Jyoti */}
          <RoughGroup items={indiaGatePaths} />
          <text
            x="1126"
            y="119"
            textAnchor="middle"
            fontFamily="Besley, Georgia, serif"
            fontSize="10"
            letterSpacing="4.8"
            fill={palette.rust}
            opacity="0.85"
          >
            INDIA
          </text>
          {dusk && <circle cx="1126" cy="344" r="36" fill="url(#flame-halo)" />}
          <g className="animate-flame">
            <path
              d="M1126 353 Q1121 344 1126 334 Q1131 344 1126 353 Z"
              fill={palette.ochre}
              stroke={palette.sand}
              strokeWidth="1.05"
            />
          </g>
        </g>

        {/* LAYER 2: MIDGROUND (Heritage Station Canopy & Commuters) */}
        <g ref={midLayerRef}>
          <RoughGroup items={stationPaths} />
        </g>

        {/* LAYER 3: FOREGROUND (Arched Heritage Viaduct, Gliding Metro, Lutyens Trees, Yamuna Ripples) */}
        <g ref={fgLayerRef}>
          {/* Arched Heritage Viaduct & OHE Wire */}
          <RoughGroup items={viaductPaths} />

          {/* 60fps Animated Delhi Metro (Arrive -> Open Doors -> Depart!) */}
          <g clipPath="url(#metro-viaduct-clip)">
            <g ref={trainGroupRef} transform="translate(148, 0)">
              {dusk && (
                <polygon points="434,282 522,268 522,296 434,288" fill="url(#headlight-cone)" />
              )}
              <RoughGroup items={trainPaths} />

              {/* Express Pantograph Electric Spark */}
              {sparkKey > 0 && (
                <g key={sparkKey} className="animate-spark">
                  <path
                    d="M336 232 L330 219 M336 232 L344 220 M336 232 L322 229 M336 232 L350 230 M336 232 L336 217"
                    stroke="#F2B441"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <circle cx="336" cy="232" r="4" fill="#FFF4C2" />
                </g>
              )}
            </g>
          </g>

          {/* Lush Lutyens Trees masking the viaduct transition */}
          <RoughGroup items={treesPaths} />

          {/* Shimmering Yamuna Blue Water Ripples */}
          <g ref={waveLayerRef}>
            <RoughGroup items={wavePaths} />
          </g>
        </g>

        {/* Drifting Marigold & Gulmohar Petals */}
        {petals.map((p, i) => (
          <g
            key={i}
            ref={(el) => {
              petalRefs.current[i] = el
            }}
          >
            <ellipse
              cx={p.cx}
              cy={p.cy}
              rx="4.8"
              ry="2.6"
              fill={p.color}
              fillOpacity="0.32"
              stroke={p.color}
              strokeWidth="1.05"
            />
          </g>
        ))}
      </svg>
    </div>
  )
}
