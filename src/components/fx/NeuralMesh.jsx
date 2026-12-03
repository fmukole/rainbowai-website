import { useEffect, useRef } from 'react'

// A drifting neural network: nodes joined by faint links, with signals of light
// travelling between them. Nodes lean towards the pointer and link to it.
// Fills the nearest positioned parent. Pauses off screen; still frame for reduced motion.
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))

export default function NeuralMesh({ colors = ['#A98BF0', '#7DB3F2', '#6FD6CD'], density = 1, className = '', linkDist = 150 }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const rgb = colors.map(hex)
    let w = 0, h = 0, raf = 0, visible = true, last = performance.now()
    let nodes = []
    const signals = []
    const pointer = { x: -9999, y: -9999, on: false }

    const build = () => {
      const n = Math.round(Math.min(110, (w * h) / 11000) * density)
      nodes = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
        r: 1 + Math.random() * 1.8, c: (Math.random() * rgb.length) | 0, ph: Math.random() * 6.28,
      }))
    }
    const resize = () => {
      const r = canvas.getBoundingClientRect()
      w = r.width; h = r.height
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
      build()
      if (reduce) draw(0, 0)
    }

    function draw(t, dt) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      const f = dt * 60
      for (const p of nodes) {
        if (pointer.on) {
          const dx = pointer.x - p.x, dy = pointer.y - p.y
          const d2 = dx * dx + dy * dy
          if (d2 < 220 * 220) { p.vx += dx * 0.00004 * f; p.vy += dy * 0.00004 * f }
        }
        p.vx *= 0.995; p.vy *= 0.995
        p.x += p.vx * f; p.y += p.vy * f
        if (p.x < -20) p.x = w + 20; if (p.x > w + 20) p.x = -20
        if (p.y < -20) p.y = h + 20; if (p.y > h + 20) p.y = -20
      }
      const L2 = linkDist * linkDist
      ctx.lineWidth = 1
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x, dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 > L2) continue
          const c = rgb[a.c]
          ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${0.22 * (1 - d2 / L2)})`
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          if (!reduce && Math.random() < 0.0009 * f && signals.length < 26) signals.push({ a, b, t: 0, c: a.c })
        }
        if (pointer.on) {
          const dx = a.x - pointer.x, dy = a.y - pointer.y
          const d2 = dx * dx + dy * dy
          if (d2 < 200 * 200) {
            ctx.strokeStyle = `rgba(255,255,255,${0.35 * (1 - d2 / 40000)})`
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke()
          }
        }
      }
      for (const p of nodes) {
        const c = rgb[p.c]
        const pulse = 0.6 + 0.4 * Math.sin(t * 2 + p.ph)
        ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${0.55 + 0.4 * pulse})`
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (0.8 + 0.4 * pulse), 0, 6.283); ctx.fill()
      }
      ctx.globalCompositeOperation = 'lighter'
      for (let i = signals.length - 1; i >= 0; i--) {
        const s = signals[i]
        s.t += dt * 1.2
        if (s.t >= 1) { signals.splice(i, 1); continue }
        const x = s.a.x + (s.b.x - s.a.x) * s.t, y = s.a.y + (s.b.y - s.a.y) * s.t
        const c = rgb[s.c]
        const g = ctx.createRadialGradient(x, y, 0, x, y, 9)
        g.addColorStop(0, `rgba(255,255,255,0.95)`)
        g.addColorStop(0.3, `rgba(${c[0]},${c[1]},${c[2]},0.7)`)
        g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`)
        ctx.fillStyle = g
        ctx.fillRect(x - 9, y - 9, 18, 18)
      }
      ctx.globalCompositeOperation = 'source-over'
    }

    const loop = (now) => {
      raf = 0
      if (!visible || document.hidden) return
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      draw(now / 1000, dt)
      raf = requestAnimationFrame(loop)
    }
    const play = () => { if (!raf && !reduce) { last = performance.now(); raf = requestAnimationFrame(loop) } }

    const ro = new ResizeObserver(resize); ro.observe(canvas); resize()
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) play() }); io.observe(canvas)
    const host = canvas.parentElement
    const onMove = (e) => { const r = canvas.getBoundingClientRect(); pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; pointer.on = true }
    const onLeave = () => { pointer.on = false }
    const onVis = () => !document.hidden && play()
    host.addEventListener('pointermove', onMove, { passive: true })
    host.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVis)
    play()
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
      host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [colors.join(), density, linkDist])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}
