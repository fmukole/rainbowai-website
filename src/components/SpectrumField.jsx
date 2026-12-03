import { useEffect, useRef } from 'react'

// Signature animation. A point cloud shaped like the radiating spokes of the
// RAINBOWAI logo: it bursts out from one source point, settles into twelve
// spectrum-coloured spokes, then slowly turns while pulses of light travel
// outward ("from one source to everyone"). Canvas 2D, no libraries.
// Pauses off screen; draws a single still frame for reduced motion.

const SPOKES = [
  '#7547D8', '#5B6FE6', '#3485E8', '#2A9FD6', '#20B6AA', '#5DBF7E',
  '#C9BE52', '#E9A040', '#EC7342', '#E2574C', '#D94A8C', '#9B4FD6',
]
const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))

function buildPoints(density) {
  const pts = []
  const stem = Math.round(170 * density)
  const disc = Math.round(170 * density)
  SPOKES.forEach((color, k) => {
    const a = (k / SPOKES.length) * Math.PI * 2 + 0.12
    const bend = 0.32 * Math.sin(k * 1.7 + 0.4)
    const end = (u) => {
      const r = 0.26 + 0.6 * u
      const ang = a + bend * u * u
      return [r, ang]
    }
    for (let i = 0; i < stem; i++) {
      const u = Math.random()
      const [r, ang] = end(u)
      const n = (Math.random() - 0.5) * 0.038 * (0.55 + 0.45 * u)
      const x = Math.cos(ang) * r - Math.sin(ang) * n
      const y = Math.sin(ang) * r + Math.cos(ang) * n
      pts.push({ x, y, z: 0.2 * Math.sin(ang * 2 + r * 3) + (Math.random() - 0.5) * 0.04, k, u, s: 0.9 + Math.random() * 0.7, al: 0.55 + Math.random() * 0.35 })
    }
    const [r1, ang1] = end(1)
    const cx = Math.cos(ang1) * (r1 + 0.075)
    const cy = Math.sin(ang1) * (r1 + 0.075)
    for (let i = 0; i < disc; i++) {
      const rr = 0.085 * Math.sqrt(Math.random())
      const t = Math.random() * Math.PI * 2
      const x = cx + Math.cos(t) * rr
      const y = cy + Math.sin(t) * rr
      pts.push({ x, y, z: 0.2 * Math.sin(ang1 * 2 + 0.95 * 3) + (Math.random() - 0.5) * 0.06, k, u: 1.05 + rr, s: 1 + Math.random() * 0.8, al: 0.6 + Math.random() * 0.35 })
    }
  })
  // Faint dust around the form for depth.
  const dust = Math.round(420 * density)
  for (let i = 0; i < dust; i++) {
    const r = 0.25 + Math.random() * 1.15
    const t = Math.random() * Math.PI * 2
    pts.push({ x: Math.cos(t) * r, y: Math.sin(t) * r, z: (Math.random() - 0.5) * 1.2, k: -1, u: 2, s: 0.6 + Math.random() * 0.6, al: 0.12 + Math.random() * 0.2 })
  }
  // Every point starts near the centre and travels out to its place.
  pts.forEach((p) => {
    p.sx = (Math.random() - 0.5) * 0.06
    p.sy = (Math.random() - 0.5) * 0.06
    p.sz = (Math.random() - 0.5) * 0.06
    p.delay = Math.min(p.u, 1.2) * 0.55 + Math.random() * 0.25
  })
  return pts
}

const easeOut = (t) => 1 - Math.pow(1 - t, 3)

export default function SpectrumField({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = window.innerWidth < 768
    const pts = buildPoints(small ? 0.55 : 1)
    const rgb = SPOKES.map(hexToRgb)
    const dustRgb = [200, 196, 255]
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let raf = 0
    let visible = true
    let start = performance.now()
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      if (reduce) draw(9)
    }

    function draw(t) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.globalCompositeOperation = 'source-over'
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'
      const R = Math.min(w, h) * (w < 700 ? 0.4 : 0.35)
      const cx = w * 0.5
      const cy = h * 0.5
      pointer.x += (pointer.tx - pointer.x) * 0.05
      pointer.y += (pointer.ty - pointer.y) * 0.05
      const rz = t * 0.035
      const rx = 0.5 + pointer.y * 0.25 + Math.sin(t * 0.21) * 0.05
      const ry = -0.55 + pointer.x * 0.35 + Math.sin(t * 0.13) * 0.12
      const cz = Math.cos(rz), sz = Math.sin(rz)
      const cxr = Math.cos(rx), sxr = Math.sin(rx)
      const cyr = Math.cos(ry), syr = Math.sin(ry)
      const f = 2.8
      let lastK = -2

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i]
        let e = (t - p.delay) / 1.4
        e = e <= 0 ? 0 : e >= 1 ? 1 : easeOut(e)
        if (e === 0) continue
        const breathe = p.k >= 0 ? 1 + 0.018 * Math.sin(t * 0.9 + p.k) : 1
        let x = (p.sx + (p.x * breathe - p.sx) * e)
        let y = (p.sy + (p.y * breathe - p.sy) * e)
        let z = (p.sz + (p.z - p.sz) * e)
        // rotate Z (spin), X (tilt), Y (turn)
        let x1 = x * cz - y * sz
        let y1 = x * sz + y * cz
        let y2 = y1 * cxr - z * sxr
        let z2 = y1 * sxr + z * cxr
        let x3 = x1 * cyr + z2 * syr
        let z3 = -x1 * syr + z2 * cyr
        const sc = f / (f + z3)
        const px = cx + x3 * sc * R
        const py = cy + y2 * sc * R
        // Travelling pulse along each spoke.
        let boost = 0
        if (p.k >= 0) {
          const phase = ((t * 0.32 + p.k * 0.41) % 1.7) - 0.1
          const d = (p.u - phase) / 0.08
          boost = Math.exp(-d * d)
        }
        const depth = Math.max(0.25, Math.min(1, 0.75 - z3 * 0.6))
        const alpha = Math.min(1, p.al * depth * (0.55 + 0.45 * e) + boost * 0.55)
        if (p.k !== lastK) {
          const c = p.k >= 0 ? rgb[p.k] : dustRgb
          ctx.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`
          lastK = p.k
        }
        ctx.globalAlpha = alpha
        const size = p.s * sc * (1 + boost * 0.9) * (small ? 1.15 : 1)
        ctx.fillRect(px - size / 2, py - size / 2, size, size)
      }
      ctx.globalAlpha = 1
    }

    const loop = (now) => {
      raf = 0
      if (!visible || document.hidden) return
      draw((now - start) / 1000)
      raf = requestAnimationFrame(loop)
    }
    const play = () => {
      if (!raf && !reduce) raf = requestAnimationFrame(loop)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) play()
    })
    io.observe(canvas)

    const onMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    const onVis = () => !document.hidden && play()
    if (!reduce) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('visibilitychange', onVis)
      start = performance.now() - 250
      play()
    }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={canvasRef} className={`block h-full w-full ${className}`} aria-hidden="true" />
}
