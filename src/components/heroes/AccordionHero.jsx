import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Words, useHeroIntro } from '../fx/Kinetic.jsx'
import { Crumbs, Actions, Eyebrow } from './parts.jsx'
import Photo from '../Photo.jsx'
import Icon from '../Icon.jsx'
import { tone } from '../../lib/tones.js'

// Industries index: the hero *is* the sector picker. Tall photo panels sit side
// by side; the one under the pointer (or keyboard focus) opens wide.
export default function AccordionHero({ label, title, highlight, intro, crumbs, actions, items }) {
  const ref = useRef(null)
  useHeroIntro(ref)
  return (
    <section ref={ref} className="bg-navy p-3 sm:p-5">
      <div className="frame bg-aurora-dark px-4 pb-4 pt-28 sm:px-6 sm:pb-6 sm:pt-32">
        <div className="relative grid gap-8 px-2 sm:px-4 lg:grid-cols-12 lg:items-end lg:px-8">
          <div className="lg:col-span-7">
            <Crumbs crumbs={crumbs} className="mb-6" />
            <Eyebrow>{label}</Eyebrow>
            <h1 className="mt-5 text-5xl font-medium leading-[1.02] tracking-tight text-white sm:text-7xl">
              <Words text={title} highlight={highlight} hlClass="text-flow" />
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="hs lead text-white/75">{intro}</p>
            <Actions actions={actions} className="mt-7" />
          </div>
        </div>

        <ul className="acc-row hx relative mt-12 flex flex-col gap-3 lg:h-[500px] lg:flex-row">
          {items.map((ind, i) => {
            const t = tone(ind.tone)
            return (
              <li key={ind.slug} className="acc relative min-h-[320px] basis-auto lg:basis-0 overflow-hidden rounded-[1.25rem] lg:min-h-0">
                <Link to={`/industries/${ind.slug}`} className="group absolute inset-0 block text-white" data-burst>
                  <Photo name={ind.image.name} alt="" sizes="(min-width: 1024px) 50vw, 100vw" priority
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night via-night/60 to-night/20" />
                  <span aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-1.5 ${t.solid}`} />
                  <span className={`absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-2xl ${t.solid}`}><Icon name={ind.icon} className="h-5 w-5" /></span>
                  <span aria-hidden="true" className="absolute right-5 top-5 font-display text-sm text-white/60">0{i + 1}</span>
                  {/* Collapsed: vertical title (large screens) */}
                  <span aria-hidden="true" className="acc-title absolute bottom-6 left-5 hidden font-display text-2xl font-medium lg:block">{ind.title}</span>
                  {/* Open: full details */}
                  <span className="acc-more absolute inset-x-5 bottom-6 block max-lg:!opacity-100 max-lg:!transform-none sm:inset-x-7">
                    <span className="block font-display text-2xl font-medium sm:text-3xl">{ind.title}</span>
                    <span className="mt-2 block max-w-md text-[0.95rem] text-white/80">{ind.who}</span>
                    <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-navy">
                      Explore the sector <span aria-hidden="true">→</span>
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
