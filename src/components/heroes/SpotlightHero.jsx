import { useRef } from 'react'
import NeuralMesh from '../fx/NeuralMesh.jsx'
import Fireworks from '../fx/Fireworks.jsx'
import { Words, useHeroIntro } from '../fx/Kinetic.jsx'
import { Crumbs, Actions, Eyebrow } from './parts.jsx'
import Photo from '../Photo.jsx'
import Mockup from '../Mockups.jsx'
import Icon from '../Icon.jsx'
import { tone as toneOf, hexOf } from '../../lib/tones.js'

const palettes = {}
const paletteFor = (t) => (palettes[t] ||= [...hexOf(t), '#FFFFFF', '#F3B282'])

// Service pages: centred, coloured in the service's own tone. A huge word
// drifts behind the title, a network glows in the tone colours, and the
// product shot rises from the bottom edge and tilts towards the pointer.
export default function SpotlightHero({ tone = 'purple', word, label, title, highlight, intro, crumbs, actions, image, mockup, chips = [], deps = [] }) {
  const ref = useRef(null)
  useHeroIntro(ref, deps)
  const t = toneOf(tone)
  const [soft, base] = hexOf(tone)
  const drift = `${word} · `.repeat(6)
  return (
    <section ref={ref} className="bg-navy p-3 sm:p-5">
      <div className="frame bg-night px-6 pt-28 sm:px-10 sm:pt-32 lg:px-14" data-spot>
        <div aria-hidden="true" className="absolute inset-0" style={{ background: `radial-gradient(55% 60% at 50% 0%, ${base}88, transparent 70%), radial-gradient(40% 50% at 100% 100%, ${soft}33, transparent 70%), radial-gradient(40% 50% at 0% 90%, ${soft}22, transparent 70%)` }} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[38%] overflow-hidden whitespace-nowrap">
          <div className="drift inline-block font-display text-[9rem] font-semibold uppercase leading-none tracking-tight text-outline sm:text-[14rem]">{drift}{drift}</div>
        </div>
        <NeuralMesh colors={[soft, '#FFFFFF', base]} density={0.7} />
        <Fireworks intro={3} palette={paletteFor(tone)} />

        <div className="relative mx-auto max-w-4xl text-center">
          <Crumbs crumbs={crumbs} className="mb-6 flex justify-center" />
          <div className="flex justify-center"><Eyebrow className={t.soft}>{label}</Eyebrow></div>
          <h1 className="mt-5 text-5xl font-medium leading-[1.02] tracking-tight text-white sm:text-7xl lg:text-[5.4rem]">
            <Words text={title} highlight={highlight} hlClass="text-flow" />
          </h1>
          <p className="hs lead mx-auto mt-7 max-w-2xl text-white/80">{intro}</p>
          <Actions actions={actions} className="mt-9 justify-center" />
        </div>

        <div className="hx relative mx-auto mt-14 max-w-3xl translate-y-6 sm:mt-16">
          <div aria-hidden="true" className="absolute -inset-10 rounded-full blur-3xl" style={{ background: `${base}55` }} />
          <div data-tilt="8" className="relative">
            {image ? (
              <Photo name={image.name} alt={image.alt} priority sizes="(min-width: 1024px) 48rem, 100vw"
                className={`aspect-[16/9] w-full rounded-t-[1.5rem] object-cover ring-1 ring-white/20 ${image.fit === 'contain' ? 'bg-white object-contain p-6' : ''}`} />
            ) : (
              <Mockup kind={mockup} />
            )}
          </div>
          {chips.map((c, i) => {
            const ct = toneOf(c.tone)
            return (
              <div key={c.label} aria-hidden="true" className={`absolute z-10 hidden items-center gap-2.5 rounded-2xl border border-white/15 bg-night/90 px-3.5 py-2.5 text-sm text-white shadow-2xl backdrop-blur sm:flex ${i ? '-right-6 top-1/3 animate-float-slow' : '-left-8 top-10 animate-float'}`}>
                <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${ct.solid}`}><Icon name={c.icon} className="h-4 w-4 text-white" /></span>
                {c.label}
              </div>
            )
          })}
        </div>
        <div aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-[4px] ${t.solid}`} />
      </div>
    </section>
  )
}
