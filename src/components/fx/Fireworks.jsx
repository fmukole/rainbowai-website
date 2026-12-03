import { useEffect, useRef } from 'react'
import { createFireworks, SPECTRUM } from '../../lib/fireworks.js'

// Fireworks inside a section. Fill the nearest positioned parent.
//   intro    number of rockets fired when the section first comes into view
//   auto     seconds between rockets while on screen (0 = off)
//   interactive  click or tap anywhere in the parent to set one off there
// Off entirely for people who prefer reduced motion.
export default function Fireworks({ intro = 4, auto = 0, interactive = true, palette = SPECTRUM, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const fw = createFireworks(canvas, { palette })
    const host = canvas.parentElement
    let introDone = false
    const ro = new ResizeObserver(() => fw.resize())
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        fw.resume()
        if (!introDone && intro) {
          introDone = true
          setTimeout(() => fw.show(intro, 320), 450)
        }
        fw.auto(auto)
      } else {
        fw.auto(0)
        fw.pause()
      }
    }, { threshold: 0.25 })
    io.observe(canvas)
    const onDown = (e) => {
      const r = canvas.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      if (e.target.closest('a,button,input,select,textarea,label')) return
      fw.explode(x, y)
    }
    if (interactive) host.addEventListener('pointerdown', onDown)
    return () => {
      fw.destroy()
      ro.disconnect()
      io.disconnect()
      host.removeEventListener('pointerdown', onDown)
    }
  }, [intro, auto, interactive, palette])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}
