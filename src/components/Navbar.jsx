import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { nav, primaryCta } from '../data/site.js'
import Wordmark from './Wordmark.jsx'
import Icon from './Icon.jsx'
import { tone as toneOf } from '../lib/tones.js'

function Chevron({ open }) {
  return (
    <svg viewBox="0 0 12 12" className={`h-3 w-3 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true">
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

const isActive = (pathname, item) =>
  !item.to ? false : item.to === '/' ? pathname === '/' : pathname === item.to || pathname.startsWith(item.to + '/')

// Is this sub-page the one being viewed? Section links (/page#section) match on the hash too.
const isCurrent = (to, pathname, hash) => {
  const [path, frag] = to.split('#')
  if (path !== pathname) return false
  return frag ? hash === '#' + frag : true
}

// Mega menu: icon, title and one-line description for each page, plus a feature panel.
// The panel is positioned against the whole menu bar (the parent <ul> is relative).
function Dropdown({ item, pathname, hash }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const hoveredAt = useRef(0)
  const closeTimer = useRef(0)
  const active = isActive(pathname, item)
  const openByHover = () => {
    clearTimeout(closeTimer.current)
    hoveredAt.current = Date.now()
    setOpen(true)
  }
  // Close after a short pause, so moving the pointer from the button down to the
  // panel (or briefly outside it) does not shut the menu.
  const closeSoon = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpen(false), 350)
  }
  useEffect(() => () => clearTimeout(closeTimer.current), [])
  // A click straight after the hover that opened the menu keeps it open
  // instead of toggling it shut. Keyboard and touch clicks toggle normally.
  const onToggle = () => setOpen((o) => (Date.now() - hoveredAt.current < 500 ? true : !o))

  useEffect(() => setOpen(false), [pathname, hash])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onClick = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [open])

  const f = item.feature
  return (
    <li
      ref={ref}
      onMouseEnter={openByHover}
      onMouseLeave={closeSoon}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        type="button"
        className={`nav-pill ${active ? 'nav-pill-active' : ''}`}
        aria-current={active ? 'true' : undefined}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={onToggle}
      >
        {item.label} <Chevron open={open} />
      </button>
      <div onMouseEnter={openByHover} className={`absolute left-1/2 top-full z-50 w-[min(820px,calc(100vw-2rem))] -translate-x-1/2 pt-3 ${open ? 'block' : 'hidden'}`}>
        {/* Invisible bridge over the gap between the button and the panel */}
        <span aria-hidden="true" className="absolute inset-x-0 -top-3 h-6" />
        <div className="grid overflow-hidden rounded-card border border-white/10 bg-navy shadow-2xl shadow-black/50 md:grid-cols-[1fr_16rem]">
          <ul className="grid content-start gap-1 p-3 sm:grid-cols-2">
            {item.children.map((c) => {
              const t = toneOf(c.tone)
              const current = isCurrent(c.to, pathname, hash)
              return (
                <li key={c.to}>
                  <Link
                    to={c.to}
                    aria-current={current ? 'page' : undefined}
                    className={`group flex items-start gap-3.5 rounded-2xl p-3 transition-colors hover:bg-white/[0.06] ${current ? 'bg-white/[0.08] ring-1 ring-purple-soft/70' : ''}`}
                  >
                    <span aria-hidden="true" className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-lg transition-transform group-hover:scale-105 ${t.solid}`}>
                      <Icon name={c.icon} className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="flex flex-wrap items-center gap-2 text-[0.95rem] font-medium text-white">
                        {c.label}
                        {current && <span className="rounded-full bg-purple px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">You are here</span>}
                      </span>
                      {c.desc && <span className="mt-0.5 block text-[0.8rem] leading-snug text-white/70">{c.desc}</span>}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
          <div className="relative flex flex-col bg-aurora-dark p-6">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-rainbow" />
            <p className="eyebrow text-white/90">{item.label}</p>
            {f && (
              <>
                <p className="mt-4 font-display text-xl font-medium leading-snug text-white">{f.title}</p>
                <p className="mt-2 text-sm text-white/75">{f.text}</p>
              </>
            )}
            <div className="mt-auto flex flex-col gap-2 pt-6">
              {f && <Link to={f.to} className="btn btn-primary w-full">{f.label}</Link>}
              <Link to={item.to} className="btn btn-outline-light w-full">{item.overview || `All ${item.label.toLowerCase()}`}</Link>
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}

function MobileMenu({ open, onClose, pathname, hash }) {
  const panelRef = useRef(null)
  const [expanded, setExpanded] = useState(null)

  // Open the group that contains the current page, so visitors can see where they are.
  useEffect(() => {
    if (open) setExpanded(nav.find((n) => n.children && isActive(pathname, n))?.to ?? null)
  }, [open, pathname])

  useEffect(() => {
    if (!open) return
    const panel = panelRef.current
    const focusables = () => panel.querySelectorAll('a, button')
    focusables()[0]?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab') return
      const f = focusables()
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div ref={panelRef} id="mobile-menu" role="dialog" aria-modal="true" aria-label="Site menu" className="fixed inset-0 z-[60] flex flex-col bg-night lg:hidden">
      <div className="flex h-20 items-center justify-between px-6">
        <Link to="/" aria-label="RAINBOWAI home"><Wordmark /></Link>
        <button type="button" onClick={onClose} className="icon-btn" aria-label="Close menu">
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
      </div>
      <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 pb-8">
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {nav.map((item) => (
            <li key={item.label}>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="block py-4 font-display text-2xl text-white">{item.label}</a>
              ) : item.children ? (
                <>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-4 font-display text-2xl text-white"
                    aria-expanded={expanded === item.to}
                    onClick={() => setExpanded((e) => (e === item.to ? null : item.to))}
                  >
                    {item.label} <Chevron open={expanded === item.to} />
                  </button>
                  {expanded === item.to && (
                    <ul className="pb-4 pl-1">
                      <li><Link to={item.to} className="block py-2.5 text-white">{item.overview || `All ${item.label.toLowerCase()}`}</Link></li>
                      {item.children.map((c) => (
                        <li key={c.to}>
                          <Link
                            to={c.to}
                            onClick={onClose}
                            aria-current={isCurrent(c.to, pathname, hash) ? 'page' : undefined}
                            className={`flex items-center gap-3 rounded-xl py-2.5 ${isCurrent(c.to, pathname, hash) ? 'bg-white/[0.08] px-2 font-medium text-white ring-1 ring-purple-soft/70' : 'text-white/80 hover:text-white'}`}
                          >
                            <span aria-hidden="true" className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white ${toneOf(c.tone).solid}`}>
                              <Icon name={c.icon} className="h-4 w-4" />
                            </span>
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <Link
                  to={item.to}
                  className={`block py-4 font-display text-2xl ${isActive(pathname, item) ? 'text-purple-soft' : 'text-white'}`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <Link to={primaryCta.to} className="btn btn-primary mt-8 w-full">{primaryCta.label}</Link>
      </nav>
    </div>
  )
}

export default function Navbar() {
  const { pathname, hash } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => setMenuOpen(false), [pathname, hash])
  // Pages with a light hero get the solid bar from the start, so the menu stays readable.
  const lightHero = /^\/(industries\/[^/]+|insights)(\/|$)/.test(pathname)
  const solid = scrolled || lightHero

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-300 ${solid ? 'p-0' : 'p-3 sm:p-5'}`}>
      <div
        className={`mx-auto flex items-center justify-between gap-6 transition-all duration-300 ${
          solid
            ? 'h-16 bg-navy/95 px-5 shadow-lg shadow-black/20 backdrop-blur sm:px-10'
            : 'h-20 px-5 sm:h-24 sm:px-10 lg:px-14'
        }`}
      >
        <Link to="/" aria-label="RAINBOWAI home" className="shrink-0 py-2">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="relative flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] p-1">
            {nav.map((item) =>
              item.children ? (
                <Dropdown key={item.label} item={item} pathname={pathname} hash={hash} />
              ) : item.href ? (
                <li key={item.label}>
                  <a href={item.href} className="nav-pill" target="_blank" rel="noopener noreferrer">{item.label}</a>
                </li>
              ) : (
                <li key={item.label} className={item.to === '/' ? 'hidden 2xl:block' : ''}>
                  <NavLink to={item.to} end={item.to === '/'} className={({ isActive: a }) => `nav-pill ${a ? 'nav-pill-active' : ''}`}>
                    {item.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link to={primaryCta.to} className="btn btn-outline-light hidden sm:inline-flex lg:hidden xl:inline-flex">
            Book a consultation
          </Link>
          <button
            type="button"
            className="icon-btn lg:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
        </div>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} hash={hash} />
    </header>
  )
}
