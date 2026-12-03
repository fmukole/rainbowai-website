import { useEffect, useRef } from 'react'
import { createFireworks } from '../../lib/fireworks.js'

// A fixed, click-through layer over the whole site. Every primary button (and
// anything marked data-burst) pops a small spectrum burst where it is pressed.
// Other code can fire one with:
//   window.dispatchEvent(new CustomEvent('rainbow:burst', { detail: { x, y, big } }))
export default function BurstLayer() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const fw = createFireworks(canvas, { fixed: true })
    const onResize = () => fw.resize()
    const onDown = (e) => {
      const el = e.target.closest('.btn-primary,[data-burst]')
      if (!el) return
      fw.explode(e.clientX, e.clientY, { small: true, kind: Math.random() < 0.5 ? 'ring' : 'peony' })
    }
    const onBurst = (e) => {
      const { x = window.innerWidth / 2, y = window.innerHeight / 2, big } = e.detail || {}
      fw.explode(x, y, { small: !big })
    }
    window.addEventListener('resize', onResize)
    document.addEventListener('pointerdown', onDown)
    window.addEventListener('rainbow:burst', onBurst)
    return () => {
      fw.destroy()
      window.removeEventListener('resize', onResize)
      document.removeEventListener('pointerdown', onDown)
      window.removeEventListener('rainbow:burst', onBurst)
    }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] h-full w-full" />
}
