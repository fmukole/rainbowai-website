import { opportunity } from '../data/home.js'
import { IconBadge } from '../components/Section.jsx'
import { tone, toneAt } from '../lib/tones.js'

// Job: name the visitor's problem before offering anything.
export default function Opportunity() {
  return (
    <section id="opportunity" className="section relative overflow-hidden bg-aurora" aria-labelledby="opportunity-title">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow text-purple-deep">The AI opportunity</p>
          <h2 id="opportunity-title" className="mt-4 text-3xl font-medium leading-tight tracking-tight text-navy sm:text-[2.6rem]">
            {opportunity.heading}
          </h2>
          <p className="lead mt-6 text-ink/70">{opportunity.intro}</p>
        </div>
        <div className="lg:col-span-7">
          <div className="hidden grid-cols-2 gap-6 pb-3 pl-16 text-sm font-semibold text-ink/70 sm:grid">
            <span>What gets in the way</span>
            <span>How we help</span>
          </div>
          <ul className="space-y-3">
            {opportunity.challenges.map((c, i) => (
              <li key={c.title} className="card-lift grid items-start gap-3 rounded-2xl bg-white/80 p-4 shadow-card backdrop-blur sm:grid-cols-[3rem_1fr_1fr] sm:gap-5 sm:p-5">
                <IconBadge icon={c.icon} t={tone(toneAt(i))} size="sm" />
                <h3 className="text-lg font-medium text-navy sm:pt-1.5">{c.title}</h3>
                <p className="text-ink/70 sm:pt-1.5">{c.help}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
