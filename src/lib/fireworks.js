// Fireworks engine (canvas 2D, no libraries). Used by <Fireworks> (inside a
// section) and <BurstLayer> (a fixed full-screen layer for button bursts).
// Rockets rise and explode into one of several shapes in the RAINBOWAI
// spectrum. The loop only runs while something is on screen.

export const SPECTRUM = ['#A98BF0', '#7DB3F2', '#6FD6CD', '#F3B282', '#EC97BA', '#FFFFFF', '#C9BE52']

const rand = (a, b) => a + Math.random() * (b - a)
const pick = (arr) => arr[(Math.random() * arr.length) | 0]

export function createFireworks(canvas, { palette = SPECTRUM, fixed = false } = {}) {
  const ctx = canvas.getContext('2d')
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  let w = 0
  let h = 0
  let raf = 0
  let last = 0
  let autoTimer = 0
  let autoEvery = 0
  let running = true
  const rockets = []
  const sparks = []

  const resize = () => {
    const r = fixed ? { width: window.innerWidth, height: window.innerHeight } : canvas.getBoundingClientRect()
    w = r.width
    h = r.height
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
  }
  resize()

  function explode(x, y, opts = {}) {
    const scale = opts.scale ?? Math.max(0.6, Math.min(1.25, w / 1100))
    const kind = opts.kind || pick(['peony', 'peony', 'ring', 'willow', 'crossette', 'heart'])
    const c1 = opts.color || pick(palette)
    const c2 = pick(palette)
    const n = Math.round((opts.count || (kind === 'ring' ? 70 : 110)) * (opts.small ? 0.4 : 1))
    const speed = (opts.small ? 2.6 : 4.4) * scale
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rand(-0.05, 0.05)
      let v = speed * (kind === 'ring' ? 1 : Math.sqrt(Math.random()) * rand(0.6, 1.15))
      let vx = Math.cos(a) * v
      let vy = Math.sin(a) * v
      if (kind === 'heart') {
        const t = a
        const hx = 16 * Math.pow(Math.sin(t), 3)
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))
        vx = (hx / 16) * speed * 0.85
        vy = (hy / 16) * speed * 0.85
      }
      sparks.push({
        x, y, px: x, py: y, vx, vy,
        life: 0,
        max: rand(0.9, 1.6) * (kind === 'willow' ? 1.9 : 1) * (opts.small ? 0.6 : 1),
        color: i % 3 === 0 ? c2 : c1,
        size: rand(1.1, 2.2) * (opts.small ? 0.85 : 1),
        drag: kind === 'willow' ? 0.975 : 0.955,
        grav: kind === 'willow' ? 0.05 : 0.035,
        twinkle: Math.random() < 0.35,
        split: kind === 'crossette' && i % 9 === 0,
      })
    }
    // A bright flash at the centre.
    sparks.push({ x, y, px: x, py: y, vx: 0, vy: 0, life: 0, max: 0.25, color: '#ffffff', size: 26 * scale * (opts.small ? 0.5 : 1), drag: 1, grav: 0, flash: true })
    play()
  }

  function launch(tx, ty) {
    const x = tx ?? rand(w * 0.15, w * 0.85)
    const y = ty ?? rand(h * 0.12, h * 0.45)
    const sx = x + rand(-60, 60)
    rockets.push({ x: sx, y: h + 10, px: sx, py: h + 10, tx: x, ty: y, t: 0, dur: rand(0.75, 1.1), color: pick(palette) })
    play()
  }

  function show(count = 4, gap = 260) {
    for (let i = 0; i < count; i++) setTimeout(() => running && launch(), i * gap + rand(0, 120))
  }

  function step(now) {
    raf = 0
    if (!running) return
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
    last = now
    const f = dt * 60
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.globalCompositeOperation = 'source-over'
    ctx.clearRect(0, 0, w, h)
    ctx.globalCompositeOperation = 'lighter'
    ctx.lineCap = 'round'

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i]
      r.t += dt / r.dur
      const e = 1 - Math.pow(1 - Math.min(1, r.t), 2.2)
      r.px = r.x
      r.py = r.y
      r.x = r.x + (r.tx - r.x) * 0.08 * f
      r.y = h + 10 + (r.ty - h - 10) * e
      ctx.strokeStyle = r.color
      ctx.globalAlpha = 0.9
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(r.px, r.py + 14)
      ctx.lineTo(r.x, r.y)
      ctx.stroke()
      ctx.fillStyle = '#fff'
      ctx.fillRect(r.x - 1.5, r.y - 1.5, 3, 3)
      if (r.t >= 1) {
        rockets.splice(i, 1)
        explode(r.x, r.y)
      }
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i]
      p.life += dt
      const k = p.life / p.max
      if (k >= 1) {
        if (p.split) for (let j = 0; j < 6; j++) {
          const a = (j / 6) * Math.PI * 2
          sparks.push({ x: p.x, y: p.y, px: p.x, py: p.y, vx: Math.cos(a) * 1.6, vy: Math.sin(a) * 1.6, life: 0, max: 0.5, color: p.color, size: 1.2, drag: 0.94, grav: 0.03 })
        }
        sparks.splice(i, 1)
        continue
      }
      if (p.flash) {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size)
        g.addColorStop(0, `rgba(255,255,255,${0.55 * (1 - k)})`)
        g.addColorStop(1, 'rgba(255,255,255,0)')
        ctx.globalAlpha = 1
        ctx.fillStyle = g
        ctx.fillRect(p.x - p.size, p.y - p.size, p.size * 2, p.size * 2)
        continue
      }
      p.px = p.x
      p.py = p.y
      p.vx *= Math.pow(p.drag, f)
      p.vy = p.vy * Math.pow(p.drag, f) + p.grav * f
      p.x += p.vx * f
      p.y += p.vy * f
      let a = 1 - k * k
      if (p.twinkle && Math.random() < 0.3) a *= 0.2
      ctx.globalAlpha = a
      ctx.strokeStyle = p.color
      ctx.lineWidth = p.size
      ctx.beginPath()
      ctx.moveTo(p.px - p.vx * 1.5, p.py - p.vy * 1.5)
      ctx.lineTo(p.x, p.y)
      ctx.stroke()
    }
    ctx.globalAlpha = 1

    if (autoEvery) {
      autoTimer -= dt
      if (autoTimer <= 0) {
        autoTimer = autoEvery * rand(0.7, 1.3)
        launch()
        if (Math.random() < 0.35) setTimeout(() => running && launch(), 180)
      }
    }
    if (rockets.length || sparks.length || autoEvery) raf = requestAnimationFrame(step)
    else ctx.clearRect(0, 0, w, h)
  }

  function play() {
    if (!raf && running) {
      last = performance.now()
      raf = requestAnimationFrame(step)
    }
  }

  return {
    resize,
    explode,
    launch,
    show,
    auto(sec) {
      autoEvery = sec || 0
      autoTimer = 0.4
      if (autoEvery) play()
    },
    pause() {
      running = false
      cancelAnimationFrame(raf)
      raf = 0
    },
    resume() {
      running = true
      play()
    },
    destroy() {
      running = false
      cancelAnimationFrame(raf)
      rockets.length = 0
      sparks.length = 0
    },
  }
}
