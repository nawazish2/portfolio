import { useEffect, useRef } from 'react'
import rough from 'roughjs'
import type { ProjectItem } from '../data/portfolio'

interface SpecimenPlateSketchProps {
  slug: ProjectItem['slug']
  dusk: boolean
}

export function SpecimenPlateSketch({ slug, dusk }: SpecimenPlateSketchProps) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    while (svg.firstChild) svg.removeChild(svg.firstChild)

    const rc = rough.svg(svg)
    const ink = dusk ? '#EDE6D6' : '#1C1B19'
    const inkSoft = dusk ? 'rgba(237, 230, 214, 0.55)' : 'rgba(28, 27, 25, 0.55)'
    const inkFaint = dusk ? 'rgba(237, 230, 214, 0.25)' : 'rgba(28, 27, 25, 0.28)'
    const paper = dusk ? '#1E1B18' : '#FFFFFF'
    const terracotta = dusk ? '#E57A54' : '#C85A32'
    const neem = dusk ? '#6EA982' : '#3D6B4F'
    const subtle = dusk ? '#9E9689' : '#6E6A63'

    const ns = 'http://www.w3.org/2000/svg'
    const addText = (
      x: number,
      y: number,
      content: string,
      size: number,
      fill: string,
      letterSpacing = '0.04em'
    ) => {
      const t = document.createElementNS(ns, 'text')
      t.setAttribute('x', String(x))
      t.setAttribute('y', String(y))
      t.setAttribute('fill', fill)
      t.setAttribute('font-family', '"IBM Plex Mono", monospace')
      t.setAttribute('font-size', String(size))
      t.setAttribute('letter-spacing', letterSpacing)
      t.textContent = content
      svg.appendChild(t)
    }

    if (slug === 'labexam-ai') {
      // Code editor window
      svg.appendChild(
        rc.rectangle(8, 10, 148, 94, {
          stroke: ink,
          strokeWidth: 1.2,
          roughness: 1.15,
          fill: paper,
          fillStyle: 'solid',
          seed: 101,
        })
      )
      svg.appendChild(
        rc.line(8, 25, 156, 25, {
          stroke: inkFaint,
          strokeWidth: 1,
          roughness: 0.9,
          seed: 102,
        })
      )
      // Window traffic dots
      svg.appendChild(
        rc.circle(18, 17.5, 4.4, {
          fill: terracotta,
          fillStyle: 'solid',
          stroke: terracotta,
          strokeWidth: 0.6,
          roughness: 0.6,
          seed: 103,
        })
      )
      svg.appendChild(
        rc.circle(27, 17.5, 4.2, {
          fill: inkFaint,
          fillStyle: 'solid',
          stroke: inkFaint,
          strokeWidth: 0.5,
          roughness: 0.6,
          seed: 104,
        })
      )
      svg.appendChild(
        rc.circle(36, 17.5, 4.2, {
          fill: inkFaint,
          fillStyle: 'solid',
          stroke: inkFaint,
          strokeWidth: 0.5,
          roughness: 0.6,
          seed: 105,
        })
      )
      // Code lines inside editor
      const lines: [number, number, number, string][] = [
        [20, 39, 92, inkSoft],
        [100, 39, 138, neem],
        [20, 51, 130, inkSoft],
        [28, 63, 110, inkSoft],
        [28, 75, 86, inkSoft],
        [20, 89, 118, inkSoft],
      ]
      lines.forEach(([x1, y, x2, col], idx) => {
        svg.appendChild(
          rc.line(x1, y, x2, y, {
            stroke: col,
            strokeWidth: col === neem ? 1.8 : 1.35,
            roughness: 0.95,
            seed: 110 + idx,
          })
        )
      })

      // Dashed terracotta arrow to Voice Viva box
      svg.appendChild(
        rc.path('M162 56 Q177 51 190 56', {
          stroke: terracotta,
          strokeWidth: 1.3,
          roughness: 1.0,
          strokeLineDash: [3.5, 3],
          seed: 120,
        })
      )
      svg.appendChild(
        rc.path('M186 52 L192 56 L186 60', {
          stroke: terracotta,
          strokeWidth: 1.3,
          roughness: 0.8,
          seed: 121,
        })
      )

      // Voice Viva dashed container
      svg.appendChild(
        rc.rectangle(197, 20, 84, 74, {
          stroke: ink,
          strokeWidth: 1.15,
          roughness: 1.2,
          strokeLineDash: [4, 3],
          fill: paper,
          fillStyle: 'solid',
          seed: 122,
        })
      )
      // Voice waveform bars
      const bars: [number, number, number][] = [
        [213, 46, 58],
        [221, 38, 66],
        [229, 32, 72],
        [237, 40, 64],
        [245, 30, 74],
        [253, 41, 63],
        [261, 46, 58],
      ]
      bars.forEach(([x, y1, y2], idx) => {
        svg.appendChild(
          rc.line(x, y1, x, y2, {
            stroke: terracotta,
            strokeWidth: 1.8,
            roughness: 0.75,
            seed: 130 + idx,
          })
        )
        const mark = svg.lastElementChild as SVGGElement
        mark.classList.add('voice')
        mark.style.animationDelay = `${idx * 48}ms`
      })
      addText(212, 85, 'VOICE VIVA', 7.5, subtle)
    } else if (slug === 'cuprim') {
      // macOS Menu Bar top rule
      svg.appendChild(
        rc.line(12, 16, 278, 16, {
          stroke: ink,
          strokeWidth: 1.2,
          roughness: 1.0,
          seed: 201,
        })
      )
      svg.appendChild(
        rc.circle(217, 9, 4.4, {
          fill: terracotta,
          fillStyle: 'solid',
          stroke: terracotta,
          strokeWidth: 0.6,
          roughness: 0.6,
          seed: 202,
        })
      )
      addText(224, 11.5, '72%', 8, ink)

      // Popover card
      svg.appendChild(
        rc.rectangle(62, 23, 180, 86, {
          stroke: ink,
          strokeWidth: 1.2,
          roughness: 1.1,
          fill: paper,
          fillStyle: 'solid',
          seed: 203,
        })
      )

      const meters: [string, number, number, string][] = [
        ['CLAUDE', 39, 70, terracotta],
        ['CODEX', 59, 46, neem],
        ['CURSOR', 79, 82, inkSoft],
      ]
      meters.forEach(([label, y, fillW, col], idx) => {
        addText(74, y, label, 7.8, subtle)
        svg.appendChild(
          rc.rectangle(130, y - 7, 96, 8, {
            stroke: inkFaint,
            strokeWidth: 0.9,
            roughness: 0.85,
            seed: 210 + idx,
          })
        )
        svg.appendChild(
          rc.rectangle(130, y - 7, fillW, 8, {
            fill: col,
            fillStyle: 'hachure',
            hachureGap: 2.2,
            fillWeight: 1.35,
            stroke: col,
            strokeWidth: 0.9,
            roughness: 0.7,
            seed: 220 + idx,
          })
        )
        const mark = svg.lastElementChild as SVGGElement
        mark.classList.add('quota')
        mark.style.animationDelay = `${idx * 48}ms`
      })
      addText(74, 99, 'LOCAL-ONLY · ZERO TELEMETRY', 7, subtle)
    } else if (slug === 'parkit') {
      // Top row parking bays
      const topBays: [number, string | null][] = [
        [20, neem],
        [84, terracotta],
        [148, neem],
        [212, null],
      ]
      topBays.forEach(([x, statusColor], idx) => {
        svg.appendChild(
          rc.rectangle(x, 14, 52, 36, {
            stroke: ink,
            strokeWidth: 1.15,
            roughness: 1.05,
            strokeLineDash: statusColor ? undefined : [3.5, 2.5],
            fill: paper,
            fillStyle: 'solid',
            seed: 301 + idx,
          })
        )
        if (statusColor) {
          svg.appendChild(
            rc.circle(x + 26, 32, 10, {
              fill: statusColor,
              fillStyle: 'solid',
              stroke: statusColor,
              strokeWidth: 0.8,
              roughness: 0.8,
              seed: 310 + idx,
            })
          )
        } else {
          addText(x + 19, 35, 'A4', 8, subtle)
          svg.lastElementChild?.classList.add('bay-label')
        }
      })

      // Dashed drive lane
      svg.appendChild(
        rc.line(18, 63, 270, 63, {
          stroke: inkFaint,
          strokeWidth: 1.1,
          roughness: 1.0,
          strokeLineDash: [6, 4],
          seed: 320,
        })
      )

      // Bottom row bays + live status badge
      const bottomBays: [number, string][] = [
        [20, terracotta],
        [84, neem],
      ]
      bottomBays.forEach(([x, statusColor], idx) => {
        svg.appendChild(
          rc.rectangle(x, 75, 52, 32, {
            stroke: ink,
            strokeWidth: 1.15,
            roughness: 1.05,
            fill: paper,
            fillStyle: 'solid',
            seed: 330 + idx,
          })
        )
        svg.appendChild(
          rc.circle(x + 26, 91, 10, {
            fill: statusColor,
            fillStyle: 'solid',
            stroke: statusColor,
            strokeWidth: 0.8,
            roughness: 0.8,
            seed: 340 + idx,
          })
        )
      })

      // Live Socket.io box
      svg.appendChild(
        rc.rectangle(148, 75, 116, 32, {
          stroke: neem,
          strokeWidth: 1.2,
          roughness: 1.0,
          fill: paper,
          fillStyle: 'solid',
          seed: 350,
        })
      )
      svg.appendChild(
        rc.circle(161, 91, 5, {
          fill: neem,
          fillStyle: 'solid',
          stroke: neem,
          strokeWidth: 0.6,
          roughness: 0.6,
          seed: 351,
        })
      )
      addText(170, 94, 'SOCKET.IO · LIVE', 7.6, neem)
      const car = document.createElementNS(ns, 'g')
      car.classList.add('parking-car')
      car.append(
        rc.path('M230 42L231 22Q238 18 245 22L246 42Q238 46 230 42Z', {
          seed: 352, stroke: ink, fill: terracotta, fillStyle: 'solid', roughness: .55,
        }),
        rc.rectangle(233, 26, 10, 6, { seed: 353, stroke: ink, fill: paper, fillStyle: 'solid', roughness: .45 }),
        rc.line(234, 39, 242, 39, { seed: 354, stroke: paper }),
      )
      svg.append(car)
    }
  }, [slug, dusk])

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 290 116"
      className="h-[116px] w-full select-none overflow-visible transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
      aria-hidden="true"
    />
  )
}
