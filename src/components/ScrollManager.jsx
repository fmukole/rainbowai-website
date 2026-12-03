import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// On navigation: jump to the #section if there is one, otherwise to the top.
// Pages load lazily, so when arriving from another page the target section may
// not exist yet: keep looking for it for a short while.
export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    let cancelled = false
    let timer
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      let tries = 0
      const find = () => {
        if (cancelled) return
        const el = document.getElementById(id)
        // Wait until the mobile menu has released page scrolling.
        if (el && document.body.style.overflow !== 'hidden') {
          // Wait one frame so layout above the section has settled; jump instantly
          // so a closing menu cannot interrupt a smooth-scroll animation.
          requestAnimationFrame(() => {
            if (cancelled) return
            const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 72
            const top = el.getBoundingClientRect().top + window.scrollY - offset
            window.scrollTo({ top, behavior: 'instant' })
          })
        } else if (tries++ < 40) {
          timer = setTimeout(find, 50)
        }
      }
      find()
    } else {
      window.scrollTo(0, 0)
    }
    let id2
    import('../lib/gsap.js').then(({ ScrollTrigger }) => {
      if (!cancelled) id2 = setTimeout(() => ScrollTrigger.refresh(), 150)
    })
    return () => {
      cancelled = true
      clearTimeout(timer)
      clearTimeout(id2)
    }
  }, [pathname, hash])
  return null
}
