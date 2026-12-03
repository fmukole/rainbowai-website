import { Link, useParams } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import LightHero from '../components/heroes/LightHero.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import Photo from '../components/Photo.jsx'
import CourseCatalog from '../components/CourseCatalog.jsx'
import RelatedContent from '../components/RelatedContent.jsx'
import Faq from '../components/Faq.jsx'
import FinalCta from '../sections/FinalCta.jsx'
import { primaryCta } from '../data/site.js'
import { industryBySlug, offerBySlug, serviceHref } from '../lib/content.js'
import { breadcrumbLd, faqLd } from '../lib/seo.js'
import { IconBadge } from '../components/Section.jsx'
import Icon from '../components/Icon.jsx'
import { tone, toneAt } from '../lib/tones.js'
import Workspace from '../components/Workspace.jsx'
import { Component as NotFound } from './NotFound.jsx'

const bullet = 'mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full'

// One template for every industry in data/industries.js.
export function Component() {
  const { slug } = useParams()
  const ind = industryBySlug(slug)
  if (!ind) return <NotFound />
  const path = `/industries/${ind.slug}`
  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Industries', to: '/industries' }, { label: ind.title }]
  const t = tone(ind.tone)
  const training = { label: 'Enquire about training', to: `/contact?type=training&industry=${ind.slug}` }

  return (
    <>
      <Seo
        title={ind.seo.title}
        description={ind.seo.description}
        path={path}
        image={`/images/${ind.image.name}-1600.webp`}
        jsonLd={[breadcrumbLd(crumbs), faqLd(ind.faqs)].filter(Boolean)}
      />
      <LightHero
        key={ind.slug}
        tone={ind.tone}
        icon={ind.icon}
        ring={`AI for ${ind.title.replace('&', 'and')}`}
        label={ind.who}
        title={`AI for ${ind.title.replace('&', 'and').toLowerCase()}`}
        intro={ind.intro}
        crumbs={crumbs}
        image={ind.image}
        highlight={ind.title.replace('&', 'and').toLowerCase().split(' ').slice(-1)[0]}
        chips={[{ icon: ind.icon, label: ind.title, tone: ind.tone }, { icon: 'shield', label: 'People stay in control', tone: 'teal' }]}
        actions={[primaryCta, training]}
      />

      {ind.notice && (
        <section className="bg-white pt-16 sm:pt-20" aria-labelledby="notice-title">
          <div className="container-site">
            <div className="flex flex-col gap-4 rounded-card border-l-4 border-teal bg-teal/10 p-7 sm:flex-row sm:items-start sm:gap-6 sm:p-9">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 shrink-0 text-teal-deep">
                <path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6l-8-3Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="m8.5 12 2.5 2.5 4.5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <div>
                <h2 id="notice-title" className="text-2xl font-medium text-navy">{ind.notice.title}</h2>
                <p className="mt-2 max-w-3xl text-ink/80">{ind.notice.text}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Sector challenges */}
      <section className="section bg-navy text-white" aria-labelledby="challenges-title" data-spot>
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeader id="challenges-title" label="The reality" title="What organisations in this sector are dealing with" dark />
            </div>
          </div>
          <ol className="lg:col-span-8">
            {ind.challenges.map((c, i) => (
              <li key={c.title} data-reveal className="group grid gap-4 border-t border-white/15 py-8 sm:grid-cols-[7rem_1fr]">
                <span aria-hidden="true" className="font-display text-7xl font-semibold leading-none text-outline transition-colors duration-500 group-hover:text-white/10">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-2xl font-medium">{c.title}</h3>
                  <p className="mt-2 max-w-xl text-white/70">{c.text}</p>
                  <span aria-hidden="true" className={`mt-5 block h-1 w-0 rounded-full transition-all duration-700 group-hover:w-24 ${tone(toneAt(i)).solid}`} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Practical applications: either by sub-sector or as one list */}
      <section className="section bg-aurora" aria-labelledby="applications-title">
        <div className="container-site">
          <SectionHeader
            id="applications-title"
            label="Practical AI applications"
            title={ind.sectors ? 'Where AI helps, sector by sector' : 'Where AI helps'}
            intro="Examples of what is realistic today. In every case, people stay responsible for decisions and for checking AI output."
          />
          {ind.sectors ? (
            <ul className={`mt-12 grid gap-5 ${ind.sectors.length > 2 ? 'md:grid-cols-2' : 'lg:grid-cols-2'}`}>
              {ind.sectors.map((sec) => (
                <li key={sec.name} className="card-lift flex flex-col overflow-hidden rounded-card bg-white shadow-card">
                  {sec.image && (
                    <Photo name={sec.image} alt={sec.imageAlt || ''} sizes="(min-width: 768px) 45vw, 100vw" className="aspect-[16/8] w-full object-cover object-[center_25%]" />
                  )}
                  <div className="p-7">
                    <h3 className="flex items-center gap-3 text-2xl font-medium text-navy">{sec.icon && <IconBadge icon={sec.icon} t={t} size="sm" />}{sec.name}</h3>
                    <ul className="mt-4 space-y-2.5">
                      {sec.applications.map((a) => (
                        <li key={a} className="flex gap-3 text-ink/75"><Icon name="check" className={`mt-0.5 h-[18px] w-[18px] shrink-0 ${t.text}`} />{a}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ind.applications.map((a, i) => (
                <li key={a.title} className="card-lift card-edge rounded-2xl bg-white p-6 shadow-card">
                  <span aria-hidden="true" className={`mb-3 block h-1.5 w-8 rounded-full ${tone(toneAt(i)).solid}`} />
                  <h3 className="text-lg font-medium text-navy">{a.title}</h3>
                  <p className="mt-2 text-[0.95rem] text-ink/70">{a.text}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Sector safeguards */}
      <section className="section bg-aurora-dark text-white" aria-labelledby="responsible-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader id="responsible-title" label="Responsible AI" title={ind.responsible.heading} dark />
            <Link to="/about#responsible-ai" className="text-link mt-6 text-white decoration-white/40 hover:decoration-white">
              Our approach to responsible AI
            </Link>
            <div className="hidden shrink-0 lg:block mt-10 max-w-md"><Workspace kind="governance" /></div>
          </div>
          <ul className="space-y-4 lg:col-span-7">
            {ind.responsible.points.map((p) => (
              <li key={p} className="glass flex gap-4 p-5 text-white/90">
                <svg viewBox="0 0 20 20" aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal-soft">
                  <path d="m5 10.5 3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Recommended services */}
      <section className="section bg-white" aria-labelledby="services-for-title">
        <div className="container-site">
          <SectionHeader id="services-for-title" label="How we can help" title="Services that fit this sector" />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {ind.services.map(({ slug: sSlug, why }) => {
              const sv = offerBySlug(sSlug)
              if (!sv) return null
              return (
                <li key={sSlug} className={`card-lift card-edge flex flex-col rounded-card p-7 ${tone(sv.tone).tint}`}>
                  <IconBadge icon={sv.icon} t={{ ...tone(sv.tone), tint: 'bg-white' }} />
                  <h3 className="mt-5 text-xl font-medium text-navy">{sv.title}</h3>
                  <p className="mt-2 text-ink/75">{why}</p>
                  <Link to={serviceHref(sv)} className="text-link mt-auto pt-5 text-navy decoration-navy/30 hover:decoration-navy">
                    About {sv.short.toLowerCase()}<span className="sr-only"> ({sv.title})</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <CourseCatalog industry={ind.slug} title="Training for this sector" intro="Courses designed or adapted for this sector. Every programme can be tailored to your organisation." />
      <RelatedContent industry={ind.slug} />
      <Faq faqs={ind.faqs} />
      <FinalCta heading={ind.cta.heading} text={ind.cta.text} secondary={training} />
    </>
  )
}
