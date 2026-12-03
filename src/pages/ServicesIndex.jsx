import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import ConstellationHero from '../components/heroes/ConstellationHero.jsx'
import Photo from '../components/Photo.jsx'
import Journey from '../sections/Journey.jsx'
import FinalCta from '../sections/FinalCta.jsx'
import { services } from '../data/services.js'
import { primaryCta } from '../data/site.js'
import { breadcrumbLd } from '../lib/seo.js'
import { IconBadge } from '../components/Section.jsx'
import { tone } from '../lib/tones.js'

const countWord = (n) => ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'][n] || String(n)

export function Component() {
  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Services' }]
  return (
    <>
      <Seo
        title="AI Services: Training, Consulting & Automation"
        description="RAINBOWAI AI services in South Africa: training and development, AI adoption, automation and AI agents, custom AI development and AI for marketing."
        path="/services"
        jsonLd={breadcrumbLd(crumbs)}
      />
      <ConstellationHero
        label="Services"
        title={`${countWord(services.length)} ways to put AI to work`}
        highlight="AI to work"
        intro="Use one service on its own, or combine them as you move from learning about AI to running it in your organisation."
        crumbs={crumbs}
        actions={[primaryCta, { label: 'Request a proposal', to: '/contact?type=proposal' }]}
        items={services}
      />
      <section className="section bg-white" aria-label="Our services" data-static>
        <div className="container-site">
          <p className="eyebrow text-purple-deep">Scroll through the stack</p>
          <ul className="mt-8 space-y-8 pb-[10vh]">
            {services.map((s, i) => (
              <li key={s.slug} className="lg:sticky" style={{ top: `${96 + i * 18}px` }}>
                <article data-spot className={`group grid overflow-hidden rounded-card shadow-lift ring-1 ring-navy/5 lg:min-h-[440px] lg:grid-cols-12 ${tone(s.tone).tint}`}>
                  <div className={`relative overflow-hidden lg:col-span-5 ${i % 2 ? 'lg:order-2' : ''}`}>
                    <span aria-hidden="true" className="absolute left-5 top-4 z-10 font-display text-7xl font-semibold text-white/90 mix-blend-overlay sm:text-8xl">{String(i + 1).padStart(2, '0')}</span>
                    <Photo name={s.image.name} alt={s.image.alt} sizes="(min-width: 1024px) 40vw, 100vw" className={`h-full max-h-80 w-full lg:max-h-none ${s.image.fit === 'contain' ? 'bg-white object-contain p-4' : 'object-cover'}`} />
                  </div>
                  <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7">
                    <IconBadge icon={s.icon} t={{ ...tone(s.tone), tint: 'bg-white' }} />
                    <h2 className="mt-5 text-3xl font-medium text-navy">
                      <Link to={`/services/${s.slug}`} className="hover:text-purple">{s.title}</Link>
                    </h2>
                    <p className="mt-3 max-w-xl text-lg text-ink/75">{s.summary}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {s.offerings.items.slice(0, 4).map((o) => (
                        <li key={o.title} className="rounded-full bg-white/80 px-3 py-1.5 text-sm text-ink/80">{o.title}</li>
                      ))}
                    </ul>
                    <Link to={`/services/${s.slug}`} className="btn btn-outline-dark mt-7 self-start">
                      Explore {s.short.toLowerCase()}<span className="sr-only"> ({s.title})</span>
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Journey />
      <FinalCta />
    </>
  )
}
