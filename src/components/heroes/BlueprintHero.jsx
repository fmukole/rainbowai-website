import { useRef } from 'react'
import { Words, useHeroIntro } from '../fx/Kinetic.jsx'
import { Crumbs, Actions, Eyebrow } from './parts.jsx'
import Photo from '../Photo.jsx'
import Icon from '../Icon.jsx'
import { tone } from '../../lib/tones.js'

// Consultation: an engineer's blueprint. A drifting grid, and a route that
// draws itself through the stages of the work, past the photo.
export default function BlueprintHero({ label, title, highlight, intro, crumbs, actions, image, stages = [] }) {
  const ref = useRef(null)
  useHeroIntro(ref)
  return (
    <section ref={ref} className="bg-navy p-3 sm:p-5">
      <div className="frame bg-[#0B1A33] px-6 pb-14 pt-28 sm:px-10 sm:pt-32 lg:px-14">
        <div aria-hidden="true" className="blueprint absolute inset-0 [mask-image:linear-gradient(180deg,black,transparent_95%)]" />
        <svg aria-hidden="true" viewBox="0 0 1200 600" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
          <path className="draw-path" d="M -20 520 C 200 520, 260 380, 420 400 S 640 560, 760 380 S 980 120, 1220 160" fill="none" stroke="url(#bp)" strokeWidth="2.5" strokeDasharray="1600" />
          <defs>
            <linearGradient id="bp" x1="0" x2="1"><stop offset="0" stopColor="#7DB3F2" /><stop offset=".5" stopColor="#6FD6CD" /><stop offset="1" stopColor="#F3B282" /></linearGradient>
          </defs>
        </svg>
        <div className="relative grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Crumbs crumbs={crumbs} className="mb-6" />
            <Eyebrow className="text-blue-soft">{label}</Eyebrow>
            <h1 className="mt-5 text-5xl font-medium leading-[1.02] tracking-tight text-white sm:text-7xl">
              <Words text={title} highlight={highlight} hlClass="text-flow" />
            </h1>
            <p className="hs lead mt-7 max-w-2xl text-white/75">{intro}</p>
            <Actions actions={actions} className="mt-9" />
            {stages.length > 0 && (
              <ol className="hs mt-10 flex flex-wrap gap-2 text-sm">
                {stages.map((s, i) => (
                  <li key={s} className="flex items-center gap-2 rounded-full border border-blue-soft/30 bg-blue/10 px-3 py-1.5 font-mono text-blue-soft">
                    <span className="text-white/60">{String(i + 1).padStart(2, '0')}</span>{s}
                  </li>
                ))}
              </ol>
            )}
          </div>
          <div className="hx relative lg:col-span-5">
            <div className="absolute -inset-3 rounded-[1.75rem] border border-dashed border-blue-soft/40" aria-hidden="true" />
            <span aria-hidden="true" className="absolute -left-3 -top-3 h-6 w-6 border-l-2 border-t-2 border-teal-soft" />
            <span aria-hidden="true" className="absolute -bottom-3 -right-3 h-6 w-6 border-b-2 border-r-2 border-teal-soft" />
            <div data-tilt="6">
              <Photo name={image.name} alt={image.alt} priority sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/5] w-full rounded-card object-cover" />
            </div>
            {[{ icon: 'target', label: 'Goals first', t: 'purple', pos: '-left-8 top-10 animate-float' }, { icon: 'shield', label: 'Human in the loop', t: 'teal', pos: '-right-4 bottom-12 animate-float-slow' }].map((c) => (
              <div key={c.label} aria-hidden="true" className={`absolute z-10 hidden items-center gap-2.5 rounded-2xl border border-white/15 bg-night/90 px-3.5 py-2.5 text-sm text-white shadow-2xl backdrop-blur sm:flex ${c.pos}`}>
                <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${tone(c.t).solid}`}><Icon name={c.icon} className="h-4 w-4" /></span>{c.label}
              </div>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-rainbow opacity-80" />
      </div>
    </section>
  )
}
