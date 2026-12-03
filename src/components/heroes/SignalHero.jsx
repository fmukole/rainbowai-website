import { useRef } from 'react'
import { Words, useHeroIntro } from '../fx/Kinetic.jsx'
import { Crumbs, Eyebrow } from './parts.jsx'
import Icon from '../Icon.jsx'
import { WhatsAppIcon } from '../WhatsAppFloat.jsx'

// Contact: a signal beacon. Rings pulse outward from the centre and every way
// to reach us sits on the signal as a card you can press straight away.
export default function SignalHero({ label, title, highlight, intro, crumbs, channels }) {
  const ref = useRef(null)
  useHeroIntro(ref)
  return (
    <section ref={ref} className="bg-navy p-3 sm:p-5">
      <div className="frame bg-night px-6 pb-14 pt-28 sm:px-10 sm:pt-32 lg:px-14" data-spot>
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[58%] h-[1100px] w-[1100px] -translate-x-1/2 -translate-y-1/2">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="radar-ring absolute inset-0 rounded-full border border-teal-soft/40" style={{ animationDelay: `${i}s` }} />
          ))}
          <span className="absolute inset-[30%] rounded-full bg-[radial-gradient(circle,rgba(32,182,170,0.25),transparent_70%)]" />
        </div>
        <div className="relative mx-auto max-w-3xl text-center">
          <Crumbs crumbs={crumbs} className="mb-6 flex justify-center" />
          <div className="flex justify-center"><Eyebrow>{label}</Eyebrow></div>
          <h1 className="mt-5 text-5xl font-medium leading-[1.02] tracking-tight text-white sm:text-7xl">
            <Words text={title} highlight={highlight} hlClass="text-flow" />
          </h1>
          <p className="hs lead mx-auto mt-7 max-w-2xl text-white/75">{intro}</p>
        </div>
        <ul className="relative mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((c) => (
            <li key={c.label} className="hx">
              <a href={c.href} target={c.external ? '_blank' : undefined} rel={c.external ? 'noopener noreferrer' : undefined} data-tilt="10" data-burst
                className="glass spot-border group flex h-full flex-col gap-4 p-6 text-white transition-colors hover:bg-white/[0.12]">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${c.bg}`}>
                  {c.icon === 'whatsapp' ? <WhatsAppIcon className="h-6 w-6" /> : <Icon name={c.icon} className="h-6 w-6" />}
                </span>
                <span>
                  <span className="block text-sm text-white/65">{c.label}</span>
                  <span className="mt-1 block break-words font-display text-lg font-medium">{c.value}</span>
                </span>
                <span className="mt-auto text-sm text-teal-soft">{c.action} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
              </a>
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-rainbow opacity-80" />
      </div>
    </section>
  )
}
