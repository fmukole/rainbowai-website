import { Link, useParams } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import SpotlightHero from '../components/heroes/SpotlightHero.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import ServiceDiagram from '../components/diagrams/index.jsx'
import CourseCatalog from '../components/CourseCatalog.jsx'
import RelatedContent from '../components/RelatedContent.jsx'
import Faq from '../components/Faq.jsx'
import FinalCta from '../sections/FinalCta.jsx'
import { industries } from '../data/industries.js'
import { serviceBySlug } from '../lib/content.js'
import { breadcrumbLd, faqLd, serviceLd } from '../lib/seo.js'
import { IconBadge } from '../components/Section.jsx'
import Icon from '../components/Icon.jsx'
import { tone, toneAt, hexOf } from '../lib/tones.js'
import NeuralMesh from '../components/fx/NeuralMesh.jsx'
import Workspace from '../components/Workspace.jsx'
import { Component as NotFound } from './NotFound.jsx'


// One template for every service in data/services.js.
export function Component() {
  const { slug } = useParams()
  const s = serviceBySlug(slug)
  if (!s) return <NotFound />
  const path = `/services/${s.slug}`
  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: s.title }]
  const t = tone(s.tone)
  const industryLinks = industries.filter((i) => i.services.some((x) => x.slug === s.slug))

  return (
    <>
      <Seo
        title={s.seo.title}
        description={s.seo.description}
        path={path}
        image={`/images/${s.image.name}-1600.webp`}
        jsonLd={[serviceLd({ title: s.title, summary: s.intro, path }), breadcrumbLd(crumbs), faqLd(s.faqs)].filter(Boolean)}
      />
      <SpotlightHero
        key={s.slug}
        tone={s.tone}
        word={s.short}
        label="Service"
        title={s.title}
        highlight={s.title.split(' ').slice(-1)[0]}
        intro={s.summary}
        crumbs={crumbs}
        image={s.mockup ? undefined : s.image}
        mockup={s.mockup}
        chips={[{ icon: s.icon, label: s.short, tone: s.tone }, { icon: 'shield', label: 'Responsible by default', tone: 'teal' }]}
        actions={[s.cta.primary, s.cta.secondary].filter(Boolean)}
      />

      {/* What it is and what changes */}
      <section className="section bg-white" aria-labelledby="outcomes-title">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <IconBadge icon={s.icon} t={t} size="lg" />
            <p className="eyebrow mt-6 text-purple-deep">Overview</p>
            <p className="mt-4 font-display text-2xl leading-snug text-navy sm:text-[1.9rem]">{s.intro}</p>
            <span aria-hidden="true" className={`mt-8 block h-1.5 w-24 rounded-full ${t.solid}`} />
          </div>
          <div className="lg:col-span-7">
            <h2 id="outcomes-title" className="text-2xl font-medium text-navy sm:text-3xl">What changes for you</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {s.outcomes.map((o, i) => (
                <li key={o.title} data-tilt="7" className="rounded-2xl bg-mist p-6 hover:shadow-lift">
                  <Icon name="check" className={`h-6 w-6 ${tone(toneAt(i)).text}`} />
                  <h3 className="mt-3 text-xl font-medium text-navy">{o.title}</h3>
                  <p className="mt-2 text-ink/70">{o.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ServiceDiagram service={s} />

      {/* What is included */}
      <section className="section bg-lavender" aria-labelledby="offerings-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeader id="offerings-title" label="What is included" title={s.offerings.heading} />
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {s.offerings.items.map((o, i) => (
              <li key={o.title} className="card-lift card-edge rounded-2xl bg-white p-6 shadow-card">
                <span aria-hidden="true" className={`mb-3 block h-1.5 w-8 rounded-full ${tone(toneAt(i)).solid}`} />
                <h3 className="text-lg font-medium text-navy">{o.title}</h3>
                <p className="mt-2 text-[0.95rem] text-ink/70">{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {s.showCourses && <CourseCatalog />}

      {/* How an engagement runs: a real sequence, so it is numbered */}
      <section className="section bg-night text-white" aria-labelledby="approach-title" data-spot>
        <NeuralMesh colors={hexOf(s.tone)} density={0.5} />
        <div className="container-site relative">
          <SectionHeader id="approach-title" label="Our approach" title={s.approach.heading} dark>
            <div className="hidden shrink-0 lg:block w-[380px]"><Workspace kind="plan" /></div>
          </SectionHeader>
          {/* Timeline: a glowing rail links the steps */}
          <div className="relative mt-16">
            <span aria-hidden="true" className="absolute left-0 right-0 top-8 hidden h-[2px] bg-white/10 lg:block" />
            <span aria-hidden="true" className="sheen absolute left-0 right-0 top-8 hidden h-[2px] overflow-hidden bg-rainbow opacity-80 lg:block" />
            <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {s.approach.steps.map((st, i) => {
                const st_t = tone(toneAt(i))
                return (
                  <li key={st.title} className="relative">
                    <span aria-hidden="true" className={`relative flex h-16 w-16 items-center justify-center rounded-full font-display text-2xl font-semibold text-white ring-8 ring-night ${st_t.solid}`}>
                      <span className={`absolute inset-0 animate-pulse-dot rounded-full ${st_t.solid}`} style={{ animationDelay: `${i * 0.45}s` }} />
                      <span className="relative">{i + 1}</span>
                    </span>
                    <h3 className="mt-6 text-2xl font-medium"><span className="sr-only">Step {i + 1}: </span>{st.title}</h3>
                    <p className="mt-2 text-white/70">{st.text}</p>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section className="section bg-white" aria-labelledby="audience-title">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader id="audience-title" label="Who it is for" title="Built for organisations like yours" />
          </div>
          <div className="lg:col-span-7">
            <ul className="flex flex-wrap gap-2">
              {s.audiences.map((a) => (
                <li key={a} className={`rounded-full px-4 py-2 font-medium text-navy ${t.tint}`}>{a}</li>
              ))}
            </ul>
            {industryLinks.length > 0 && (
              <>
                <p className="mt-10 text-sm font-semibold text-navy">See how this service applies in your sector</p>
                <ul className="mt-3 flex flex-col">
                  {industryLinks.map((i) => (
                    <li key={i.slug}>
                      <Link to={`/industries/${i.slug}`} className="text-link text-navy decoration-navy/30 hover:decoration-navy">
                        AI for {i.title.toLowerCase()}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>

      <RelatedContent service={s.slug} />
      <Faq faqs={s.faqs} title={`Questions about ${s.short.toLowerCase()}`} />
      <FinalCta heading={s.cta.heading} text={s.cta.text} primary={s.cta.primary} secondary={s.cta.secondary} />
    </>
  )
}
