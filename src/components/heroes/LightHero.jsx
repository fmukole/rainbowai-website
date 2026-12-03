import { useRef } from 'react'
import { Words, useHeroIntro } from '../fx/Kinetic.jsx'
import { Crumbs, Actions, Eyebrow } from './parts.jsx'
import Photo from '../Photo.jsx'
import Icon from '../Icon.jsx'
import { tone as toneOf } from '../../lib/tones.js'

// Industry pages: a bright, airy layout (the only light hero family on the
// site). The photo sits in an arched frame with a slowly turning badge of
// circular text; floating chips name the sector.
export default function LightHero({ tone = 'purple', icon, ring, label, title, highlight, intro, crumbs, actions, image, chips = [], deps = [] }) {
  const ref = useRef(null)
  useHeroIntro(ref, deps)
  const t = toneOf(tone)
  const ringText = `${ring} • `
  return (
    <section ref={ref} className="relative overflow-hidden bg-aurora pb-16 pt-28 sm:pb-24 sm:pt-32" data-spot>
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgba(21,28,53,0.08)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(70%_70%_at_30%_40%,black,transparent)]" />
      <div aria-hidden="true" className={`glow -right-32 top-10 h-[30rem] w-[30rem] opacity-30 ${t.solid}`} />
      <div className="container-site relative grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Crumbs crumbs={crumbs} dark={false} className="mb-6" />
          <Eyebrow className={t.textDeep}>{label}</Eyebrow>
          <h1 className="mt-5 text-5xl font-medium leading-[1.02] tracking-tight text-navy sm:text-7xl">
            <Words text={title} highlight={highlight} hlClass={`${t.text} italic`} />
          </h1>
          <p className="hs lead mt-7 max-w-2xl text-ink/75">{intro}</p>
          <Actions actions={actions} dark={false} className="mt-9" />
        </div>

        <div className="hx relative mx-auto w-full max-w-[460px] lg:col-span-5">
          <div className={`absolute -inset-4 rounded-t-full rounded-b-[2rem] ${t.tint}`} aria-hidden="true" />
          <div data-tilt="5" className="relative overflow-hidden rounded-b-[2rem] rounded-t-full shadow-lift">
            <Photo name={image.name} alt={image.alt} priority sizes="(min-width: 1024px) 460px, 100vw" className="aspect-[4/5] w-full object-cover" />
          </div>
          {/* Turning badge */}
          <div aria-hidden="true" className="absolute -bottom-12 left-6 h-32 w-32 rounded-full bg-white shadow-lift sm:h-36 sm:w-36">
            <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full">
              <defs><path id="ring" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
              <text className="fill-navy text-[8px] font-semibold uppercase"><textPath href="#ring" textLength="232" lengthAdjust="spacing">{ringText}</textPath></text>
            </svg>
            <span className={`absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white ${t.solid}`}>
              <Icon name={icon} className="h-6 w-6" />
            </span>
          </div>
          {chips.map((c, i) => {
            const ct = toneOf(c.tone)
            return (
              <div key={c.label} aria-hidden="true" className={`absolute hidden items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 text-sm font-medium text-navy shadow-lift sm:flex ${i ? '-right-6 bottom-1/3 animate-float-slow' : '-right-4 top-12 animate-float'}`}>
                <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${ct.solid}`}><Icon name={c.icon} className="h-4 w-4 text-white" /></span>
                {c.label}
              </div>
            )
          })}
        </div>
      </div>
      <div aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-[3px] ${t.solid}`} />
    </section>
  )
}
