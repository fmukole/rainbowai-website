import Seo from '../components/Seo.jsx'
import ManifestoHero from '../components/heroes/ManifestoHero.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import Photo from '../components/Photo.jsx'
import FinalCta from '../sections/FinalCta.jsx'
import { about } from '../data/about.js'
import { site, primaryCta } from '../data/site.js'
import { breadcrumbLd } from '../lib/seo.js'
import { IconBadge } from '../components/Section.jsx'
import Icon from '../components/Icon.jsx'
import { tone, toneAt } from '../lib/tones.js'
import Workspace from '../components/Workspace.jsx'

function Placeholder({ title, text }) {
  if (!site.showPlaceholders) return null
  return (
    <div className="rounded-card border-2 border-dashed border-ink/25 p-7 text-ink/70">
      <p className="text-sm font-semibold text-ink/80">Placeholder: {title}</p>
      <p className="mt-1 text-sm">{text}</p>
    </div>
  )
}

export function Component() {
  const crumbs = [{ label: 'Home', to: '/' }, { label: 'About' }]
  return (
    <>
      <Seo
        title="About Us: Practical, Responsible AI"
        description="About RAINBOWAI, a South African AI agency helping people and organisations understand, adopt and benefit from Artificial Intelligence, responsibly."
        path="/about"
        jsonLd={breadcrumbLd(crumbs)}
      />
      <ManifestoHero
        label="About RAINBOWAI"
        title="Making AI work for everyone"
        highlight="everyone"
        intro={about.intro}
        crumbs={crumbs}
        background={{ name: 'ai-monitor', alt: '' }}
        actions={[primaryCta]}
        manifesto={`${about.mission} ${about.vision}`}
      />

      <section className="section bg-white" aria-labelledby="who-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader id="who-title" label="Who we are" title="A full-service AI agency" />
          </div>
          <div className="space-y-5 text-lg text-ink/75 lg:col-span-7">
            {about.whoWeAre.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
        </div>
      </section>

      {/* Values as giant words: each one fills with colour and opens on hover */}
      <section className="section bg-lavender" aria-labelledby="values-title">
        <div className="container-site">
          <SectionHeader id="values-title" label="Our values" title="What guides our work" />
          <ul className="mt-12 border-t border-navy/15">
            {about.values.map((v, i) => {
              const vt = tone(toneAt(i))
              return (
                <li key={v.title} data-reveal tabIndex={0} className="group grid gap-3 border-b border-navy/15 py-6 outline-none sm:grid-cols-[1fr_minmax(0,26rem)] sm:items-center sm:gap-10">
                  <h3 className="flex items-center gap-5 font-display text-4xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
                    <span aria-hidden="true" className={`flex h-12 w-12 shrink-0 scale-75 items-center justify-center rounded-2xl text-white opacity-60 transition-all duration-500 group-hover:scale-100 group-hover:rotate-12 group-hover:opacity-100 group-focus:scale-100 group-focus:opacity-100 ${vt.solid}`}><Icon name={v.icon} className="h-6 w-6" /></span>
                    <span className="text-outline-dark transition-colors duration-500 group-hover:text-navy group-focus:text-navy">{v.title}</span>
                  </h3>
                  <p className="text-lg text-ink/75 transition-all duration-500 sm:translate-x-4 sm:opacity-60 sm:group-hover:translate-x-0 sm:group-hover:opacity-100 sm:group-focus:translate-x-0 sm:group-focus:opacity-100">{v.text}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="approach-title">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Photo name="mentoring" alt="An experienced colleague guiding a younger colleague at a computer" className="aspect-[4/5] w-full rounded-frame object-cover shadow-lift" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
          <div className="lg:col-span-7">
            <SectionHeader id="approach-title" label="Our approach to AI" title="Useful, measurable and under human control" />
            <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {about.approach.map((a) => (
                <li key={a.title} className="border-t border-line pt-5">
                  <h3 className="text-xl font-medium text-navy">{a.title}</h3>
                  <p className="mt-2 text-ink/70">{a.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-sky" aria-labelledby="practical-title">
        <div className="container-site max-w-4xl">
          <p className="eyebrow text-purple-deep">Why practical AI matters</p>
          <h2 id="practical-title" className="mt-4 text-3xl font-medium leading-tight text-navy sm:text-[2.6rem]">The value is in the work, not the technology</h2>
          <p className="lead mt-6 text-ink/75">{about.whyPractical}</p>
        </div>
      </section>

      <section id="responsible-ai" className="section scroll-mt-20 bg-aurora-dark text-white" aria-labelledby="responsible-title">
        <div className="container-site">
          <SectionHeader
            id="responsible-title"
            label="Responsible and ethical AI"
            title="Principles we apply to every project"
            intro="Responsible AI is not a separate service. It is part of how we train, advise and build."
            dark
          >
            <div className="hidden shrink-0 lg:block w-[380px]"><Workspace kind="monitor" /></div>
          </SectionHeader>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {about.responsible.map((r) => (
              <li key={r.title} className="glass p-7">
                <h3 className="text-xl font-medium">{r.title}</h3>
                <p className="mt-2 text-white/70">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="access-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader id="access-title" label="Our commitment" title="Accessible AI adoption" intro="AI should not only benefit organisations with large budgets and technical teams." />
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {about.accessible.map((a, i) => (
              <li key={a.title} className={`card-lift rounded-card p-7 ${tone(toneAt(i + 1)).tint}`}>
                <h3 className="text-lg font-medium text-navy">{a.title}</h3>
                <p className="mt-2 text-ink/70">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {(about.team.length > 0 || about.credentials.length > 0 || site.showPlaceholders) && (
        <section className="section bg-mist" aria-labelledby="team-title">
          <div className="container-site">
            <SectionHeader id="team-title" label="Our people" title="The team behind RAINBOWAI" />
            {about.team.length > 0 ? (
              <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {about.team.map((m, i) => {
                  const t = tone(m.tone || toneAt(i))
                  return (
                    <li key={m.name} data-tilt="6" data-spot className="group relative overflow-hidden rounded-card bg-white p-3 shadow-card">
                      <div className="relative overflow-hidden rounded-[1.1rem]">
                        <Photo name={m.photo} alt={`Portrait of ${m.name}, ${m.role}`} sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                          className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                        <span aria-hidden="true" className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-white ${t.solid}`}>{m.short}</span>
                      </div>
                      <div className="px-3 pb-4 pt-5">
                        <span aria-hidden="true" className={`block h-1.5 w-10 rounded-full ${t.solid} transition-all duration-500 group-hover:w-20`} />
                        <h3 className="mt-4 text-xl font-medium text-navy">{m.name}</h3>
                        <p className={`mt-1 text-sm font-medium ${t.textDeep || t.text}`}>{m.role}</p>
                        {m.bio && <p className="mt-2 text-sm text-ink/75">{m.bio}</p>}
                      </div>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <div className="mt-10 grid gap-5 md:grid-cols-2">
                <Placeholder title="Team profiles" text="Add founder and team details (name, role, short bio, photo) in src/data/about.js." />
                <Placeholder title="Qualifications, certifications and partnerships" text="Add only verified credentials in src/data/about.js. Nothing is shown until real entries exist." />
              </div>
            )}
            {about.team.length > 0 && about.credentials.length === 0 && (
              <div className="mt-10">
                <Placeholder title="Qualifications, certifications and partnerships" text="Add only verified credentials in src/data/about.js. Nothing is shown until real entries exist." />
              </div>
            )}
            {about.credentials.length > 0 && (
              <ul className="mt-10 grid gap-4 md:grid-cols-3">
                {about.credentials.map((c) => (
                  <li key={c.title} className="rounded-card bg-white p-6"><h3 className="font-medium text-navy">{c.title}</h3><p className="mt-1 text-sm text-ink/70">{c.detail}</p></li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      <FinalCta heading="Let’s talk about what AI could do for you" />
    </>
  )
}
