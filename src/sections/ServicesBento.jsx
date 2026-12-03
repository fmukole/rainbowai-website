import { Link } from 'react-router-dom'
import { services, consultingService } from '../data/services.js'
import { serviceHref } from '../lib/content.js'
import { IconBadge } from '../components/Section.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import Icon from '../components/Icon.jsx'
import { tone } from '../lib/tones.js'

const bySlug = Object.fromEntries(services.map((s) => [s.slug, s]))

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true">
      <path d="M3 8h10m0 0L9 4m4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function Highlights({ items, t, dark }) {
  return (
    <ul className={`mt-5 space-y-2 text-[0.95rem] ${dark ? 'text-white/80' : 'text-ink/75'}`}>
      {items.map((h) => (
        <li key={h} className="flex gap-3">
          <Icon name="check" className={`mt-0.5 h-[18px] w-[18px] shrink-0 ${dark ? t.soft : t.text}`} />
          {h}
        </li>
      ))}
    </ul>
  )
}

function More({ s, dark }) {
  return (
    <Link
      to={serviceHref(s)}
      className={`group text-link mt-6 text-[0.95rem] ${dark ? 'text-white decoration-white/40 hover:decoration-white' : 'text-navy decoration-navy/30 hover:decoration-navy'}`}
    >
      Explore {s.title.replace('AI ', '').toLowerCase()} <Arrow />
      <span className="sr-only"> ({s.title})</span>
    </Link>
  )
}

// The three levels of automation, shown as a ladder in the automation card.
const levels = [
  { name: 'Simple automation', note: 'Fixed rules, same steps every time', c: 'bg-teal' },
  { name: 'AI-assisted workflow', note: 'AI drafts, sorts or decides at set points', c: 'bg-blue' },
  { name: 'AI agent', note: 'Plans and carries out steps, with a person in control', c: 'bg-orange' },
]

export default function ServicesBento() {
  const training = bySlug['ai-training']
  const strategy = consultingService
  const implement = bySlug['ai-implementation']
  const automation = bySlug['ai-automation-agents']
  const tools = bySlug['ai-tools-development']
  const marketing = bySlug['ai-marketing']
  const T = (s) => tone(s.tone)

  return (
    <section className="section bg-white" aria-labelledby="services-title">
      <div className="container-site">
        <SectionHeader id="services-title" label="What we do" title="From first questions to working systems">
          <p className="max-w-md text-ink/70">
            {['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'][services.length + 1] || services.length + 1} service lines that work on their own or together, so you can start where you are and grow from there.
          </p>
        </SectionHeader>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Training: the most common starting point, so it gets the photo and the most space */}
          <article className="group relative overflow-hidden rounded-card bg-navy text-white lg:col-span-7 lg:row-span-2">
            <img
              src={`${import.meta.env.BASE_URL}images/workshop-room-800.webp`}
              srcSet={`${import.meta.env.BASE_URL}images/workshop-room-800.webp 800w, ${import.meta.env.BASE_URL}images/workshop-room-1600.webp 1600w`}
              sizes="(min-width: 1024px) 50vw, 100vw"
              width="800"
              height="706"
              loading="lazy"
              decoding="async"
              alt="A group seated around a long boardroom table during a workshop, with a presenter at a whiteboard"
              className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night via-night/80 to-purple/20" />
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-rainbow" />
            <div className="relative flex h-full min-h-[460px] flex-col justify-end p-7 sm:p-10">
              <div className="flex items-center gap-3">
                <IconBadge icon={training.icon} t={T(training)} dark />
                <p className="text-sm font-medium text-teal-soft">Where most clients start</p>
              </div>
              <h3 className="mt-4 text-3xl font-medium sm:text-4xl">{training.title}</h3>
              <p className="mt-3 max-w-lg text-white/80">{training.summary}</p>
              <Highlights items={training.highlights} t={T(training)} dark />
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to={`/services/${training.slug}`} className="btn btn-white">Explore training</Link>
                <Link to="/contact?type=training" className="btn btn-outline-light">Enquire about training</Link>
              </div>
            </div>
          </article>

          <article className="card-lift card-edge rounded-card bg-sky p-7 sm:p-9 lg:col-span-5">
            <IconBadge icon={strategy.icon} t={T(strategy)} />
            <h3 className="mt-5 text-2xl font-medium text-navy">{strategy.title}</h3>
            <p className="mt-3 text-ink/75">{strategy.summary}</p>
            <Highlights items={strategy.highlights} t={T(strategy)} />
            <More s={strategy} />
          </article>

          <article className="card-lift card-edge rounded-card bg-white p-7 shadow-card ring-1 ring-line sm:p-9 lg:col-span-5">
            <IconBadge icon={implement.icon} t={T(implement)} />
            <h3 className="mt-5 text-2xl font-medium text-navy">{implement.title}</h3>
            <p className="mt-3 text-ink/75">{implement.summary}</p>
            <Highlights items={implement.highlights} t={T(implement)} />
            <More s={implement} />
          </article>

          <article className="relative overflow-hidden rounded-card bg-charcoal p-7 text-white sm:p-9 lg:col-span-7">
            <div aria-hidden="true" className="glow -right-20 -top-20 h-64 w-64 bg-orange/25" />
            <div className="relative grid gap-8 md:grid-cols-2">
              <div>
                <IconBadge icon={automation.icon} t={T(automation)} dark />
                <h3 className="mt-5 text-2xl font-medium">{automation.title}</h3>
                <p className="mt-3 text-white/75">{automation.summary}</p>
                <More s={automation} dark />
              </div>
              <ol className="space-y-3" aria-label="Levels of automation">
                {levels.map((l, i) => (
                  <li key={l.name} className="rounded-xl border border-white/10 bg-white/[0.04] p-4" style={{ marginLeft: `${i * 0.75}rem` }}>
                    <p className="flex items-center gap-2.5 font-medium text-white"><span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${l.c}`} />{l.name}</p>
                    <p className="mt-1 text-sm text-white/70">{l.note}</p>
                  </li>
                ))}
              </ol>
            </div>
          </article>

          <article className="card-lift card-edge rounded-card bg-gradient-to-br from-pink-tint via-white to-lavender p-7 ring-1 ring-pink/15 sm:p-9 lg:col-span-5">
            <IconBadge icon={tools.icon} t={T(tools)} />
            <h3 className="mt-5 text-2xl font-medium text-navy">{tools.title}</h3>
            <p className="mt-3 text-ink/75">{tools.summary}</p>
            <Highlights items={tools.highlights} t={T(tools)} />
            <More s={tools} />
          </article>

          {marketing && (
            <article className="card-lift group grid overflow-hidden rounded-card bg-white shadow-card ring-1 ring-pink/20 md:grid-cols-12 lg:col-span-12">
              <div className="flex items-center justify-center bg-pink-tint p-6 md:col-span-5">
                <img
                  src={`${import.meta.env.BASE_URL}images/${marketing.image.name}-800.webp`}
                  width="510"
                  height="340"
                  loading="lazy"
                  decoding="async"
                  alt={marketing.image.alt}
                  className={`max-h-64 w-full rounded-2xl shadow-card ${marketing.image.fit === 'contain' ? 'bg-white object-contain' : 'object-cover'}`}
                />
              </div>
              <div className="p-7 sm:p-9 md:col-span-7">
                <div className="flex items-center gap-3">
                  <IconBadge icon={marketing.icon} t={T(marketing)} />
                  <span className="chip border-transparent bg-pink-tint font-semibold text-pink-deep">New</span>
                </div>
                <h3 className="mt-5 text-2xl font-medium text-navy">{marketing.title}</h3>
                <p className="mt-3 max-w-2xl text-ink/75">{marketing.summary}</p>
                <Highlights items={marketing.highlights} t={T(marketing)} />
                <More s={marketing} />
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  )
}
