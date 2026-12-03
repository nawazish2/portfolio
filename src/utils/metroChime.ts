let audioCtx: AudioContext | null = null

/** Soft 2-note Delhi Metro style bell chime (Web Audio, zero external files). */
export function playMetroChime() {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!Ctx) return
    if (!audioCtx) audioCtx = new Ctx()
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume()
    }

    const now = audioCtx.currentTime
    const notes = [659.25, 554.37] // E5 -> C#5 warm chime

    notes.forEach((freq, i) => {
      if (!audioCtx) return
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now + i * 0.11)

      gain.gain.setValueAtTime(0.0001, now + i * 0.11)
      gain.gain.exponentialRampToValueAtTime(0.032, now + i * 0.11 + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.11 + 0.34)

      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start(now + i * 0.11)
      osc.stop(now + i * 0.11 + 0.36)
    })
  } catch {
    // Ignore if audio is blocked
  }
}
