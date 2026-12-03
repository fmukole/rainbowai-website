import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import AccordionHero from '../components/heroes/AccordionHero.jsx'
import FinalCta from '../sections/FinalCta.jsx'
import { industries, markets } from '../data/industries.js'
import { primaryCta } from '../data/site.js'
import { breadcrumbLd } from '../lib/seo.js'
import Icon from '../components/Icon.jsx'
import { tone } from '../lib/tones.js'

export function Component() {
  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Industries' }]
  return (
    <>
      <Seo
        title="AI Solutions by Industry"
        description="How RAINBOWAI applies AI in business and manufacturing, government, healthcare, wellness and education, NGOs and NPOs, and professional and financial services."
        path="/industries"
        jsonLd={breadcrumbLd(crumbs)}
      />
      <AccordionHero
        label="Industries"
        title="AI that fits the way your sector works"
        highlight="your sector"
        intro="Every sector has its own rules, data and pressures. Choose yours to see the challenges we understand and the AI applications that are practical today."
        crumbs={crumbs}
        actions={[primaryCta]}
        items={industries}
      />

      {/* An index of sectors: big type rows that fill with the sector colour on hover */}
      <section className="section bg-white" aria-labelledby="index-title">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="index-title" className="text-3xl font-medium text-navy sm:text-[2.6rem]">What AI does in each sector</h2>
            <p className="text-ink/60">{industries.length} sectors · practical uses today</p>
          </div>
          <ol className="mt-10 border-t-2 border-navy">
            {industries.map((ind, i) => {
              const t = tone(ind.tone)
              return (
                <li key={ind.slug} data-reveal className="group relative border-b border-line">
                  <span aria-hidden="true" className={`absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-within:scale-x-100 ${t.tint}`} />
                  <div className="relative grid gap-4 py-8 lg:grid-cols-12 lg:items-center">
                    <span aria-hidden="true" className="font-display text-sm text-ink/50 lg:col-span-1">0{i + 1}</span>
                    <h3 className="flex items-center gap-4 font-display text-3xl font-medium text-navy transition-transform duration-500 group-hover:translate-x-3 sm:text-4xl lg:col-span-5">
                      <span aria-hidden="true" className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 ${t.solid}`}><Icon name={ind.icon} className="h-6 w-6" /></span>
                      <Link to={`/industries/${ind.slug}`} className="after:absolute after:inset-0">{ind.title}</Link>
                    </h3>
                    <ul className="space-y-1.5 text-[0.95rem] text-ink/75 lg:col-span-5">
                      {ind.uses.map((u) => (
                        <li key={u} className="flex gap-3"><span aria-hidden="true" className={`mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full ${t.solid}`} />{u}</li>
                      ))}
                    </ul>
                    <span aria-hidden="true" className={`hidden h-12 w-12 items-center justify-center justify-self-end rounded-full border border-navy/20 text-navy transition-all duration-500 group-hover:border-transparent group-hover:bg-navy group-hover:text-white lg:col-span-1 lg:flex`}>→</span>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* Who we work with: an endless double marquee of audiences */}
      <section className="section overflow-hidden bg-lavender" aria-labelledby="markets-title">
        <div className="container-site">
          <p className="eyebrow text-purple-deep">Who we work with</p>
          <h2 id="markets-title" className="mt-4 max-w-3xl text-3xl font-medium text-navy sm:text-[2.6rem]">From individuals to institutions</h2>
          <p className="lead mt-5 max-w-2xl text-ink/70">Our services scale from one professional learning a new skill to programmes across national departments, in South Africa and internationally.</p>
        </div>
        <div className="marquee mt-12 space-y-4" data-static>
          {[0, 1].map((row) => (
            <div key={row} className="flex w-max gap-4 marquee-track" style={{ animationDirection: row ? 'reverse' : 'normal', animationDuration: row ? '70s' : '50s' }}>
              {[...markets, ...markets].map((m, i) => (
                <span key={i} aria-hidden={i >= markets.length || row === 1 ? 'true' : undefined}
                  className={`whitespace-nowrap rounded-full px-6 py-3 font-display text-xl ${row ? 'border border-navy/15 text-navy' : 'bg-white text-ink/85 shadow-card'}`}>{m}</span>
              ))}
            </div>
          ))}
        </div>
      </section>
      <FinalCta heading="Not sure which sector page fits?" text="Tell us about your organisation and we will point you to the most relevant services and examples." />
    </>
  )
}
