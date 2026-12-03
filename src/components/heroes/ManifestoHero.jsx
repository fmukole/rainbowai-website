import { useEffect, useRef } from 'react'
import { Words, useHeroIntro } from '../fx/Kinetic.jsx'
import { Crumbs, Actions, Eyebrow } from './parts.jsx'
import Photo from '../Photo.jsx'
import Fireworks from '../fx/Fireworks.jsx'

// About: an oversized, full-height statement over the owner's photo, followed
// by a manifesto paragraph whose words light up one by one as you scroll.
export default function ManifestoHero({ label, title, highlight, intro, crumbs, actions, background, manifesto }) {
  const ref = useRef(null)
  const text = useRef(null)
  useHeroIntro(ref)

  useEffect(() => {
    const el = text.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let ctx
    let cancelled = false
    import('../../lib/gsap.js').then(({ gsap }) => {
      if (cancelled) return
      ctx = gsap.context(() => {
        gsap.fromTo(el.querySelectorAll('.mw'), { opacity: 0.12 }, {
          opacity: 1, stagger: 0.05, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
        })
      }, el)
    })
    return () => { cancelled = true; ctx && ctx.revert() }
  }, [])

  return (
    <>
      <section ref={ref} className="bg-navy p-3 sm:p-5">
        <div className="frame flex min-h-[calc(100svh-1.5rem)] flex-col justify-end px-6 pb-14 pt-32 sm:min-h-[calc(100svh-2.5rem)] sm:px-10 lg:px-14 lg:pb-20">
          <Photo name={background.name} alt={background.alt || ''} priority sizes="100vw" className="hx absolute inset-0 h-full w-full object-cover object-right opacity-90" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-night via-night/80 to-night/5" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night via-transparent to-night/50" />
          <Fireworks intro={5} auto={0} />
          <div className="relative">
            <Crumbs crumbs={crumbs} className="mb-6" />
            <Eyebrow>{label}</Eyebrow>
            <h1 className="mt-5 max-w-5xl text-[3.4rem] font-medium leading-[0.95] tracking-[-0.03em] text-white sm:text-8xl lg:text-[8.5rem]">
              <Words text={title} highlight={highlight} hlClass="text-flow" />
            </h1>
            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
              <p className="hs lead text-white/80 lg:col-span-6">{intro}</p>
              <div className="lg:col-span-6 lg:justify-self-end"><Actions actions={actions} /></div>
            </div>
          </div>
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-rainbow opacity-80" />
        </div>
      </section>

      {manifesto && (
        <section className="bg-navy px-6 py-24 sm:px-10 sm:py-32 lg:px-14" aria-labelledby="manifesto-title" data-static>
          <h2 id="manifesto-title" className="eyebrow mx-auto mb-10 flex max-w-6xl text-teal-soft">Our mission and vision</h2>
          <p ref={text} className="mx-auto max-w-6xl font-display text-3xl font-medium leading-[1.25] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
            {manifesto.split(' ').map((w, i) => <span key={i} className="mw">{w} </span>)}
          </p>
        </section>
      )}
    </>
  )
}
