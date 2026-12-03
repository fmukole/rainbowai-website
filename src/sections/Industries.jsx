import { useState } from 'react'
import { Link } from 'react-router-dom'
import { industries, markets } from '../data/industries.js'
import SectionHeader from '../components/SectionHeader.jsx'
import Icon from '../components/Icon.jsx'
import { tone } from '../lib/tones.js'

// Job: let each type of visitor find their sector and see one concrete use.
export default function Industries() {
  const [open, setOpen] = useState(industries[0].slug)

  return (
    <section className="section relative overflow-hidden bg-sky" aria-labelledby="industries-title">
      <div className="container-site relative grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader
            id="industries-title"
            label="Industries we serve"
            title="AI that fits the way your sector works"
            intro="A clinic, a mine and a municipality have different rules, data and pressures. We start from yours."
          />
          <p className="mt-10 text-sm font-semibold text-navy">Who we work with</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {markets.map((m) => (
              <li key={m} className="chip border-blue/15 bg-white text-ink/75">{m}</li>
            ))}
          </ul>
        </div>

        <ul className="space-y-3 lg:col-span-7">
          {industries.map((ind) => {
            const isOpen = open === ind.slug
            const panelId = `ind-${ind.slug}`
            const t = tone(ind.tone)
            return (
              <li key={ind.slug} className={`overflow-hidden rounded-2xl bg-white transition-shadow ${isOpen ? 'shadow-lift' : 'shadow-card'}`}>
                <h3>
                  <button
                    type="button"
                    className="group flex w-full items-center gap-4 p-4 text-left sm:p-5"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : ind.slug)}
                  >
                    <span aria-hidden="true" className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${isOpen ? t.solid + ' text-white' : t.tint + ' ' + t.text}`}>
                      <Icon name={ind.icon} className="h-5 w-5" />
                    </span>
                    <span className="flex-1 font-display text-xl text-navy sm:text-2xl">{ind.title}</span>
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all ${isOpen ? 'rotate-45 border-navy bg-navy text-white' : 'border-line text-navy group-hover:border-navy/40'}`}
                    >
                      <svg viewBox="0 0 16 16" className="h-4 w-4"><path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                    </span>
                  </button>
                </h3>
                <div id={panelId} hidden={!isOpen} className="px-5 pb-6 sm:pl-[5.25rem]">
                  <p className="text-sm text-ink/70">{ind.who}</p>
                  <ul className="mt-4 space-y-2.5">
                    {ind.uses.map((u) => (
                      <li key={u} className="flex gap-3 text-ink/85">
                        <Icon name="check" className={`mt-0.5 h-[18px] w-[18px] shrink-0 ${t.text}`} />
                        {u}
                      </li>
                    ))}
                  </ul>
                  <Link to={`/industries/${ind.slug}`} className="text-link mt-3 text-navy decoration-navy/30 hover:decoration-navy">
                    See AI for {ind.title.toLowerCase()}
                  </Link>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
