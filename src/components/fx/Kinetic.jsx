import { useEffect } from 'react'

// Words: renders text as masked words so a hero title can rise word by word.
// `highlight` (a phrase inside the text) is drawn in the spectrum gradient.
export function Words({ text, highlight, className = '', hlClass = 'text-spectrum' }) {
  const parts = highlight && text.includes(highlight) ? text.split(highlight) : [text]
  const chunks = []
  parts.forEach((p, i) => {
    p.split(/(\s+)/).forEach((w) => w && chunks.push({ w, hl: false }))
    if (i < parts.length - 1) highlight.split(/(\s+)/).forEach((w) => w && chunks.push({ w, hl: true }))
  })
  return chunks.map((c, i) =>
    /^\s+$/.test(c.w) ? (
      ' '
    ) : (
      <span key={i} className="kw inline-block overflow-hidden pb-[0.12em] align-bottom">
        <span className={`kwi inline-block ${c.hl ? hlClass : ''} ${className}`}>{c.w}</span>
      </span>
    ),
  )
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}#*+=_'

// Text-node "decode" effect: letters cycle through random glyphs and lock in
// from left to right. Restores the exact original text when done.
export function scramble(root, { duration = 1100, delay = 0 } = {}) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const nodes = []
  while (walker.nextNode()) if (walker.currentNode.nodeValue.trim()) nodes.push({ n: walker.currentNode, v: walker.currentNode.nodeValue })
  let raf = 0
  let t0 = 0
  const total = nodes.reduce((a, x) => a + x.v.length, 0)
  const tick = (now) => {
    if (!t0) t0 = now
    const k = Math.min(1, (now - t0) / duration)
    let offset = 0
    nodes.forEach(({ n, v }) => {
      let out = ''
      for (let i = 0; i < v.length; i++) {
        const pos = (offset + i) / total
        out += v[i] === ' ' || pos < k ? v[i] : GLYPHS[(Math.random() * GLYPHS.length) | 0]
      }
      offset += v.length
      n.nodeValue = out
    })
    if (k < 1) raf = requestAnimationFrame(tick)
  }
  const start = setTimeout(() => (raf = requestAnimationFrame(tick)), delay)
  return () => {
    clearTimeout(start)
    cancelAnimationFrame(raf)
    nodes.forEach(({ n, v }) => (n.nodeValue = v))
  }
}

// Hero entrance used by every hero layout:
//   .kwi   words rise into place
//   .hs    supporting elements fade up in sequence
//   [data-scramble]  text decodes
//   .hx    visuals scale and fade in
export function useHeroIntro(ref, deps = []) {
  useEffect(() => {
    const root = ref.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let ctx
    let cancelled = false
    const undo = [...root.querySelectorAll('[data-scramble]')].map((el, i) => scramble(el, { delay: 250 + i * 150 }))
    import('../../lib/gsap.js').then(({ gsap }) => {
      if (cancelled) return
      ctx = gsap.context(() => {
        gsap.from('.kwi', { yPercent: 115, rotate: 4, duration: 1.05, stagger: 0.06, ease: 'expo.out', delay: 0.1 })
        gsap.from('.hs', { opacity: 0, y: 24, duration: 0.9, stagger: 0.1, delay: 0.45, ease: 'power3.out' })
        gsap.from('.hx', { opacity: 0, scale: 0.9, y: 30, duration: 1.4, stagger: 0.12, delay: 0.3, ease: 'expo.out' })
      }, root)
    })
    return () => {
      cancelled = true
      undo.forEach((u) => u())
      ctx && ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
