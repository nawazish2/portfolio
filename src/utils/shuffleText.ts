const GLYPHS = 'abcdefghijklmnopqrstuvwxyz0123456789·×'

export function shuffleTo(
  target: string,
  onUpdate: (value: string) => void,
  durationMs = 360,
): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    onUpdate(target)
    return () => {}
  }
  const start = performance.now()
  let rafId = 0

  const tick = (now: number) => {
    const progress = Math.min(1, (now - start) / durationMs)
    const revealed = Math.floor(progress * target.length)

    let next = ''
    for (let i = 0; i < target.length; i++) {
      const ch = target[i]
      if (ch === ' ' || i < revealed) {
        next += ch
      } else {
        next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
      }
    }

    onUpdate(next)

    if (progress < 1) {
      rafId = requestAnimationFrame(tick)
    } else {
      onUpdate(target)
    }
  }

  rafId = requestAnimationFrame(tick)
  return () => cancelAnimationFrame(rafId)
}
