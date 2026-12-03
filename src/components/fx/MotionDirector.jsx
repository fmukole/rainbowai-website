import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

// Site-wide motion, applied automatically so every page moves without each
// section wiring its own animation:
//   - section headings, cards, list items and photos reveal as they scroll in
//   - [data-tilt] cards tilt towards the pointer; [data-spot] surfaces carry a
//     pointer-following light (CSS vars --mx/--my)
//   - primary buttons are gently magnetic
//   - a spectrum progress bar along the top edge
// Content is fully visible without JavaScript; nothing is hidden for reduced motion.
// Skip an element (and everything in it) with data-static. The first section
// of each page (the hero) runs its own entrance and is skipped.

const ITEM = 'main > section:not(:first-of-type) :is(ul,ol,dl).grid > *, main > section:not(:first-of-type) ul.space-y-6 > li, main > section:not(:first-of-type) ul.space-y-4 > li, [data-reveal]'
const HEAD = 'main > section:not(:first-of-type) h2, main article h2'
const PIC = 'main > section:not(:first-of-type) img'

export default function MotionDirector() {
  const { pathname } = useLocation()
  const bar = useRef(null)

  // Pointer effects and progress bar: once.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(pointer: fine)').matches
    let tiltEl = null
    const onMove = (e) => {
      const spot = e.target.closest?.('[data-spot]')
      if (spot) {
        const r = spot.getBoundingClientRect()
        spot.style.setProperty('--mx', `${e.clientX - r.left}px`)
        spot.style.setProperty('--my', `${e.clientY - r.top}px`)
      }
      if (reduce || !fine) return
      const t = e.target.closest?.('[data-tilt]')
      if (tiltEl && tiltEl !== t) { tiltEl.style.transform = ''; tiltEl = null }
      if (t) {
        const r = t.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width - 0.5
        const py = (e.clientY - r.top) / r.height - 0.5
        const max = Number(t.dataset.tilt) || 6
        t.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateY(-4px)`
        tiltEl = t
      }
      const m = e.target.closest?.('.btn-primary')
      if (m) {
        const r = m.getBoundingClientRect()
        m.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1)}px)`
        m.dataset.mag = '1'
      }
      document.querySelectorAll('.btn-primary[data-mag]').forEach((b) => {
        if (b !== m) { b.style.transform = ''; delete b.dataset.mag }
      })
    }
    document.addEventListener('pointermove', onMove, { passive: true })

    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        const max = document.documentElement.scrollHeight - window.innerHeight
        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      document.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  // Scroll reveals: rescan whenever the page content changes.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let gsap, ScrollTrigger
    let cancelled = false
    let timer = 0
    const triggers = []
    const managed = []
    const main = document.getElementById('main')

    const scan = () => {
      if (cancelled || !gsap) return
      const fresh = (sel) => [...document.querySelectorAll(sel)].filter((el) => !el.dataset.rv && !el.closest('[data-static]') && (el.dataset.rv = '1'))
      const heads = fresh(HEAD)
      const items = fresh(ITEM)
      const pics = fresh(PIC).filter((img) => img.getBoundingClientRect().width > 160)
      managed.push(...heads, ...items, ...pics)

      heads.forEach((el) => {
        gsap.set(el, { opacity: 0, y: 34, clipPath: 'inset(0 0 100% 0)' })
        triggers.push(ScrollTrigger.create({
          trigger: el, start: 'top 90%', once: true,
          onEnter: () => gsap.to(el, { opacity: 1, y: 0, clipPath: 'inset(0 0 -20% 0)', duration: 0.9, ease: 'power3.out', clearProps: 'clipPath,transform' }),
        }))
      })
      if (items.length) {
        gsap.set(items, { opacity: 0, y: 46, scale: 0.97 })
        triggers.push(...ScrollTrigger.batch(items, {
          start: 'top 92%', once: true,
          onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.09, ease: 'power3.out', clearProps: 'transform,scale' }),
        }))
      }
      pics.forEach((el) => {
        gsap.set(el, { clipPath: 'inset(14% 14% 14% 14%)', scale: 1.12, opacity: 0.4 })
        triggers.push(ScrollTrigger.create({
          trigger: el, start: 'top 88%', once: true,
          onEnter: () => gsap.to(el, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1, duration: 1.3, ease: 'expo.out', clearProps: 'clipPath,transform,scale' }),
        }))
      })
      if (heads.length || items.length || pics.length) ScrollTrigger.refresh()
    }

    import('../../lib/gsap.js').then((m) => {
      if (cancelled) return
      gsap = m.gsap
      ScrollTrigger = m.ScrollTrigger
      timer = setTimeout(scan, 60)
    })
    const mo = new MutationObserver(() => {
      clearTimeout(timer)
      timer = setTimeout(scan, 80)
    })
    if (main) mo.observe(main, { childList: true, subtree: true })
    return () => {
      cancelled = true
      clearTimeout(timer)
      mo.disconnect()
      triggers.forEach((t) => t.kill())
      // Anything not yet revealed must not stay hidden when the page is reused.
      if (gsap) managed.forEach((el) => { gsap.killTweensOf(el); gsap.set(el, { clearProps: 'opacity,transform,clipPath,scale' }); delete el.dataset.rv })
    }
  }, [pathname])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[3px]">
      <div ref={bar} className="h-full origin-left bg-rainbow" style={{ transform: 'scaleX(0)' }} />
    </div>
  )
}
