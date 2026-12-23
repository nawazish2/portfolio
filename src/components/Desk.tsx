import { useState } from 'react'
import type { ProjectItem } from '../data/portfolio'
import { SpecimenPlateSketch } from './SpecimenPlateSketch'

const tools = [
  ['Front end', 'React · TypeScript · Tailwind CSS', 'M3 5Q9 4 21 5L21 19L3 19Z M3 9H21M6 7h1M10 7h1M12 9v10'],
  ['Back end', 'Node.js · Express · Python · FastAPI', 'M8 6L2 12L8 18M16 6L22 12L16 18M14 3L10 21'],
  ['Databases', 'PostgreSQL · MySQL', 'M4 6C4 1 20 1 20 6S4 11 4 6V18C4 23 20 23 20 18V6M4 12C4 17 20 17 20 12'],
  ['macOS', 'Swift · SwiftUI · AppKit', 'M3 4L21 4L21 16Q11 17 3 16ZM12 17V20M8 21H16M6 13H18'],
]
const notes = [
  ['dns', 'How DNS resolution works', 'how-dns-resolution-works-a-friendly-practical-guide'],
  ['event-loop', 'The Node.js event loop', 'the-node-js-event-loop-explained'],
  ['handshake', 'The TCP handshake', 'tcp-working-3way-handshake-and-reliable-communication'],
]

export function Desk() {
  return <div className="desk">
    <section id="toolkit">
      <h2 className="section-heading">Toolkit</h2>
      <dl>{tools.map(([name, stack, path]) => <div key={name}>
        <dt><svg viewBox="0 0 24 24" aria-hidden="true"><path d={path}/></svg>{name}</dt>
        <dd>{stack.split(' · ').map(item => <span key={item}>{item}</span>)}</dd>
      </div>)}</dl>
    </section>
    <section id="writing">
      <h2 className="section-heading">Writing</h2>
      {notes.map(([icon, title, slug]) => <a key={slug} href={'https://nawazish.hashnode.dev/' + slug}>
        <img alt="" src={'/' + icon + '.svg'} />{title}<span>↗</span>
      </a>)}
    </section>
  </div>
}

const actions = { 'labexam-ai': 'Try a viva', cuprim: 'Check limits', parkit: 'Park in A4' }
export function Preview({project, dusk}: {project: ProjectItem; dusk: boolean}) {
  const [active, setActive] = useState(false)
  const slug = project.slug
  const [revealed, setRevealed] = useState(false)
  const close = () => {
    setActive(false)
    setRevealed(false)
  }
  const action = active ? (slug === 'parkit' ? 'A4 reserved · Reset ↺' : 'Close preview ×') : actions[slug] + ' →'
  return (
    <div className="miniature" onKeyDown={event => {
      if (active && event.key === 'Escape') {
        event.currentTarget.querySelector('button')?.focus()
        close()
      }
    }}>
      <button type="button" className="preview" data-demo={slug} aria-expanded={active}
        aria-label={project.title + ' — ' + action}
        onClick={() => active ? close() : setActive(true)}>
        <SpecimenPlateSketch slug={slug} dusk={dusk} />
        <span className="action">{action}</span>
      </button>
      {active && slug === 'labexam-ai' && <div className="sample">
        <code>return sorted(nums)[0]</code>
        <span aria-live="polite">{revealed ? 'IndexError. An empty list has no first item.' : 'What if the list is empty?'}</span>
        <button type="button" onClick={() => setRevealed(!revealed)}>{revealed ? 'See question' : 'Show answer'}</button>
      </div>}
      {active && slug === 'cuprim' && <div className="sample quotas">
        <button type="button" onClick={() => setRevealed(!revealed)}>
          Sample · {revealed ? 'Remaining' : 'Used'} ⇄
        </button>
        {['Claude', 'Codex', 'Cursor', 'Grok'].map((name, i) => {
          const used = [72, 48, 85, 26][i]
          const value = revealed ? 100 - used : used
          return <span key={name}>{name}<meter aria-label={name} value={value} max={100}/>{value}%</span>
        })}
      </div>}
    </div>
  )
}
