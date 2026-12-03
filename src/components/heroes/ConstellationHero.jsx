import { useRef } from 'react'
import { Link } from 'react-router-dom'
import NeuralMesh from '../fx/NeuralMesh.jsx'
import { Words, useHeroIntro } from '../fx/Kinetic.jsx'
import { Crumbs, Actions, Eyebrow } from './parts.jsx'
import Icon from '../Icon.jsx'
import { tone } from '../../lib/tones.js'

// Services index: every service orbits one core, like moons around a planet.
// The orbit pauses on hover so each service can be clicked.
export default function ConstellationHero({ label, title, highlight, intro, crumbs, actions, items }) {
  const ref = useRef(null)
  useHeroIntro(ref)
  const n = items.length
  return (
    <section ref={ref} className="bg-navy p-3 sm:p-5">
      <div className="frame bg-night px-6 pb-14 pt-28 sm:px-10 sm:pt-32 lg:min-h-[760px] lg:px-14">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_70%_at_75%_50%,rgba(112,71,201,0.35),transparent_70%)]" />
        <NeuralMesh />
        <div className="relative grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Crumbs crumbs={crumbs} className="mb-6" />
            <Eyebrow>{label}</Eyebrow>
            <h1 className="mt-5 text-5xl font-medium leading-[1.02] tracking-tight text-white sm:text-7xl">
              <Words text={title} highlight={highlight} hlClass="text-flow" />
            </h1>
            <p className="hs lead mt-7 max-w-xl text-white/75">{intro}</p>
            <Actions actions={actions} className="mt-9" />
          </div>

          {/* Orbit system (large screens) */}
          <div className="hx orbit-wrap relative mx-auto hidden aspect-square w-full max-w-[560px] lg:block">
            <div aria-hidden="true" className="absolute inset-[8%] rounded-full border border-white/10" />
            <div aria-hidden="true" className="absolute inset-[26%] rounded-full border border-dashed border-white/15 spin-slow" />
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-spectrum shadow-[0_0_120px_20px_rgba(112,71,201,0.55)]">
              <span className="absolute inset-0 animate-pulse-dot rounded-full bg-purple/40" />
              <span className="relative font-display text-lg font-semibold tracking-wide text-white">RAINBOW<span className="text-white/70">AI</span></span>
            </div>
            <ul className="orbit-spin absolute inset-[8%]">
              {items.map((s, i) => {
                const a = (i / n) * Math.PI * 2 - Math.PI / 2
                const t = tone(s.tone)
                return (
                  <li key={s.slug} className="absolute" style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%` }}>
                    <div className="-translate-x-1/2 -translate-y-1/2"><div className="orbit-counter">
                      <Link to={`/services/${s.slug}`} className="group flex flex-col items-center gap-2 text-center" data-burst>
                        <span className={`flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-xl ring-4 ring-night transition-transform duration-300 group-hover:scale-125 ${t.solid}`}>
                          <Icon name={s.icon} className="h-7 w-7" />
                        </span>
                        <span className="whitespace-nowrap rounded-full bg-night/80 px-3 py-1 text-sm font-medium text-white backdrop-blur group-hover:bg-white group-hover:text-navy">{s.short}</span>
                      </Link>
                    </div></div>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Small screens: the same services as a grid of tiles */}
          <ul className="hs grid grid-cols-2 gap-3 sm:grid-cols-3 lg:hidden">
            {items.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="glass flex items-center gap-3 p-3 text-sm font-medium text-white">
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${tone(s.tone).solid}`}><Icon name={s.icon} className="h-[18px] w-[18px]" /></span>
                  {s.short}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-rainbow opacity-80" />
      </div>
    </section>
  )
}
