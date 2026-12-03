import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { hero } from '../data/home.js'
import { primaryCta, site } from '../data/site.js'
import { services, consultingService } from '../data/services.js'
import { serviceHref } from '../lib/content.js'

// Every service line, with consulting (which has its own page) second.
const lines = [services[0], consultingService, ...services.slice(1)]
import SpectrumField from '../components/SpectrumField.jsx'
import Fireworks from '../components/fx/Fireworks.jsx'
import Icon from '../components/Icon.jsx'
import { tone } from '../lib/tones.js'

// Wraps the highlight terms in the statement with a coloured underline.
function Highlighted({ text, terms }) {
  const escape = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, (c) => '\\' + c)
  const re = new RegExp(`(${terms.map(escape).join('|')})`)
  return text.split(re).map((part, i) => (terms.includes(part) ? <span key={i} className="mark font-medium text-white">{part}</span> : part))
}

export default function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    let ctx
    let cancelled = false
    import('../lib/gsap.js').then(({ gsap, reducedMotion }) => {
      if (cancelled || reducedMotion()) return
      ctx = gsap.context(() => {
        gsap.from('.hl', { yPercent: 110, duration: 1, stagger: 0.1, ease: 'power3.out', delay: 0.15 })
        gsap.from('.hs', { opacity: 0, y: 18, duration: 0.8, stagger: 0.09, delay: 0.55, ease: 'power2.out' })
      }, ref)
    })
    return () => {
      cancelled = true
      ctx && ctx.revert()
    }
  }, [])

  return (
    <section ref={ref} className="bg-navy p-3 sm:p-5" aria-labelledby="hero-title">
      <div className="frame flex min-h-[calc(100svh-1.5rem)] flex-col sm:min-h-[calc(100svh-2.5rem)] lg:max-h-[960px] lg:min-h-[720px]">
        {/* Decorative glows */}
        <div aria-hidden="true" className="glow -left-40 top-1/3 h-96 w-96 bg-blue/25" />
        <div aria-hidden="true" className="glow right-[10%] top-[8%] h-[28rem] w-[28rem] bg-purple/25" />
        <div aria-hidden="true" className="glow bottom-[-10rem] right-[25%] h-80 w-80 bg-teal/15" />
        <div aria-hidden="true" className="glow -bottom-24 left-[30%] h-72 w-72 bg-pink/15" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-10 h-[3px] bg-rainbow opacity-80" />
        <Fireworks intro={5} />

        {/* Signature animation: right half on desktop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-[-6%] hidden w-[62%] lg:block">
          <SpectrumField />
          {/* Floating interface fragments (illustrative) */}
          {hero.chips.map((c, i) => {
            const t = tone(c.tone)
            const pos = ['left-[8%] top-[24%]', 'right-[14%] top-[46%]', 'left-[16%] bottom-[22%]'][i]
            return (
              <div key={c.title} className={`glass absolute flex items-center gap-3 px-3.5 py-2.5 shadow-2xl ${pos} ${i === 1 ? 'animate-float-slow' : 'animate-float'}`} style={{ animationDelay: `${i * 1.2}s` }}>
                <span className={`flex h-9 w-9 items-center justify-center rounded-xl text-white ${t.solid}`}><Icon name={c.icon} className="h-[18px] w-[18px]" /></span>
                <span className="text-[13px] leading-tight">
                  <span className="block font-semibold text-white">{c.title}</span>
                  <span className="text-white/70">{c.text}</span>
                </span>
              </div>
            )
          })}
        </div>

        <div className="relative z-10 flex flex-1 flex-col px-6 pb-8 pt-32 sm:px-10 sm:pt-40 lg:px-14 lg:pt-44">
          <div className="max-w-2xl">
            <p className="hs chip gap-2.5 border-white/20 bg-white/[0.06] py-1.5 text-white/85">
              <span aria-hidden="true" className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-teal" /><span className="relative h-2 w-2 rounded-full bg-teal" /></span>
              {hero.badge}
            </p>
            <h1 id="hero-title" className="mt-7 text-[2.7rem] font-medium leading-[1.04] tracking-[-0.02em] text-white sm:text-6xl lg:text-[5.2rem]">
              <span className="block overflow-hidden pb-1"><span className="hl block">{hero.lines[0]}</span></span>
              <span className="block overflow-hidden pb-2"><span className="hl block text-spectrum">{hero.lines[1]}</span></span>
            </h1>
            <p className="hs mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"><Highlighted text={hero.statement} terms={hero.highlights} /></p>
            <div className="hs mt-8 flex flex-wrap gap-3">
              <Link to={primaryCta.to} className="btn btn-primary">{primaryCta.label}</Link>
              <Link to="/services" className="btn btn-outline-light">Explore our services</Link>
            </div>
          </div>

          {/* Signature animation: below the copy on small screens */}
          <div aria-hidden="true" className="pointer-events-none -mx-6 mt-2 h-[300px] sm:-mx-10 sm:h-[420px] lg:hidden">
            <SpectrumField />
          </div>

          <div className="mt-auto grid gap-8 pt-4 sm:pt-10 lg:grid-cols-2 lg:items-end lg:pt-16">
            <div className="hs hidden max-w-sm sm:block">
              <p className="text-sm font-semibold text-white">Our promise</p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-white/85">{site.promise}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link to="/contact?type=proposal" className="btn btn-outline-light">Request a proposal</Link>
                <a href="#opportunity" className="text-link text-sm text-white/90 no-underline hover:text-white">
                  Scroll down
                  <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true"><path d="M8 3v10m0 0 4-4m-4 4L4 9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                </a>
              </div>
            </div>
            <nav aria-label="Service lines" className="hs lg:justify-self-end lg:text-right">
              <p className="font-display text-5xl font-medium text-white sm:text-6xl">
                <span className="text-spectrum">{lines.length}</span> service lines
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/70 lg:justify-end">
                {lines.map((s) => (
                  <li key={s.slug}>
                    <Link to={serviceHref(s)} className="inline-block py-1 hover:text-white">{s.short}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </section>
  )
}
