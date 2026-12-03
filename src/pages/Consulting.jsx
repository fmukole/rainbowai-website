import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import BlueprintHero from '../components/heroes/BlueprintHero.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import Section, { IconBadge } from '../components/Section.jsx'
import Icon from '../components/Icon.jsx'
import LifeCycleQuiz from '../components/LifeCycleQuiz.jsx'
import ServiceDiagram from '../components/diagrams/index.jsx'
import Faq from '../components/Faq.jsx'
import NeuralMesh from '../components/fx/NeuralMesh.jsx'
import FinalCta from '../sections/FinalCta.jsx'
import { consultation as c, consultationSections } from '../data/consultation.js'
import { primaryCta } from '../data/site.js'
import { tone, toneAt, hexOf } from '../lib/tones.js'
import { consultingService as cs } from '../data/services.js'
import Workspace from '../components/Workspace.jsx'
import Photo from '../components/Photo.jsx'
import { breadcrumbLd, faqLd, serviceLd } from '../lib/seo.js'

// Photo beside a section heading (stacks under it on small screens).
function SectionPhoto({ p, dark = false }) {
  if (!p) return null
  return (
    <div className={`w-full shrink-0 overflow-hidden rounded-card lg:w-[400px] ${dark ? 'shadow-workspace' : 'shadow-lift'} ${p.fit === 'contain' ? 'bg-white' : ''}`}>
      <Photo
        name={p.name}
        alt={p.alt}
        sizes="(min-width: 1024px) 400px, 100vw"
        className={`aspect-[4/3] w-full ${p.fit === 'contain' ? 'object-contain p-5' : 'object-cover'}`}
      />
    </div>
  )
}


export function Component() {
  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Consulting' }]
  return (
    <>
      <Seo
        title={c.seo.title}
        description={c.seo.description}
        path="/consulting"
        jsonLd={[serviceLd({ title: 'AI consulting, strategy and adoption framework', summary: cs.intro, path: '/consulting' }), breadcrumbLd(crumbs), faqLd(cs.faqs)].filter(Boolean)}
      />
      <BlueprintHero
        label={c.hero.label}
        title={c.hero.title}
        highlight="real results"
        intro={c.hero.intro}
        crumbs={crumbs}
        actions={[primaryCta, { label: 'Take the self-assessment', to: '/consulting#life-cycle' }]}
        image={{ name: 'strategy-session', alt: 'A team in a meeting room listening to a colleague presenting at a whiteboard' }}
        stages={consultationSections.map((s) => s.label)}
      />

      {/* Sticky jump menu */}
      <nav aria-label="On this page" className="sticky top-16 z-30 border-b border-line bg-white/95 backdrop-blur">
        <ul className="container-site flex gap-1 overflow-x-auto py-2 text-sm">
          {consultationSections.map((s) => (
            <li key={s.id}><a href={`#${s.id}`} className="inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full px-4 font-medium text-ink/75 hover:bg-lavender hover:text-purple-deep">{s.label}</a></li>
          ))}
        </ul>
      </nav>

      {/* Overview: what consulting is and what changes */}
      <section id="overview" className="section scroll-mt-32 bg-white" aria-labelledby="overview-title">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <IconBadge icon={cs.icon} t={tone(cs.tone)} size="lg" />
            <p className="eyebrow mt-6 text-purple-deep">Overview</p>
            <p className="mt-4 font-display text-2xl leading-snug text-navy sm:text-[1.9rem]">{cs.intro}</p>
            <span aria-hidden="true" className={`mt-8 block h-1.5 w-24 rounded-full ${tone(cs.tone).solid}`} />
          </div>
          <div className="lg:col-span-7">
            <h2 id="overview-title" className="text-2xl font-medium text-navy sm:text-3xl">What changes for you</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {cs.outcomes.map((o, i) => (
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

      {/* What our consulting covers */}
      <section id="what-we-do" className="section scroll-mt-32 bg-lavender" aria-labelledby="offerings-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-36">
              <SectionHeader id="offerings-title" label="What we do" title={cs.offerings.heading} />
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {cs.offerings.items.map((o, i) => (
              <li key={o.title} className="card-lift card-edge rounded-2xl bg-white p-6 shadow-card">
                <span aria-hidden="true" className={`mb-3 block h-1.5 w-8 rounded-full ${tone(toneAt(i)).solid}`} />
                <h3 className="text-lg font-medium text-navy">{o.title}</h3>
                <p className="mt-2 text-[0.95rem] text-ink/70">{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ServiceDiagram service={cs} />

      {/* How an engagement runs: a glowing timeline */}
      <section className="section bg-night text-white" aria-labelledby="approach-title" data-spot>
        <NeuralMesh colors={hexOf(cs.tone)} density={0.5} />
        <div className="container-site relative">
          <SectionHeader id="approach-title" label="Our approach" title={cs.approach.heading} dark>
            <div className="hidden w-[380px] shrink-0 lg:block"><Workspace kind="plan" /></div>
          </SectionHeader>
          <div className="relative mt-16">
            <span aria-hidden="true" className="absolute left-0 right-0 top-8 hidden h-[2px] bg-white/10 lg:block" />
            <span aria-hidden="true" className="sheen absolute left-0 right-0 top-8 hidden h-[2px] overflow-hidden bg-rainbow opacity-80 lg:block" />
            <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {cs.approach.steps.map((st, i) => {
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

      {/* Mission */}
      <Section tone="white" labelledBy="mission-title">
        <SectionHeader id="mission-title" label="Purpose" title={c.mission.heading} intro={c.mission.intro} />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {c.mission.points.map((p) => {
            const t = tone(p.tone)
            return (
              <li key={p.title} className={`card-lift card-edge rounded-card bg-white p-7 shadow-card ring-1 ring-line`}>
                <IconBadge icon={p.icon} t={t} />
                <h3 className="mt-5 text-xl font-medium text-navy">{p.title}</h3>
                <p className="mt-2 text-ink/70">{p.text}</p>
              </li>
            )
          })}
        </ul>
      </Section>

      {/* Life cycle + self-assessment */}
      <Section tone="aurora" id="life-cycle" labelledBy="life-title" className="scroll-mt-32">
        <SectionHeader id="life-title" label="Life cycle" title={c.lifeCycle.heading} intro={c.lifeCycle.intro}>
          <SectionPhoto p={c.photos['life-cycle']} />
        </SectionHeader>
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
            {c.lifeCycle.stages.map((s, i) => {
              const t = tone(s.tone)
              return (
                <li key={s.name} className="flex gap-4 rounded-card bg-white p-5 shadow-card">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-lg font-semibold text-white ${t.solid}`} aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-medium text-navy"><span className="sr-only">Stage {i + 1}: </span>{s.name}</h3>
                    <p className="mt-1 text-[0.95rem] text-ink/70">{s.text}</p>
                  </div>
                </li>
              )
            })}
          </ol>
          <div className="lg:col-span-6">
            <LifeCycleQuiz quiz={c.lifeCycle.quiz} stages={c.lifeCycle.stages} />
          </div>
        </div>
      </Section>

      {/* 10 guidelines */}
      <Section tone="navy" labelledBy="guidelines-title">
        <SectionHeader id="guidelines-title" label="Basics" title={c.guidelines.heading} dark>
          <div className="hidden shrink-0 lg:block w-[380px]"><Workspace kind="governance" /></div>
        </SectionHeader>
        <ol className="mt-10 grid gap-x-10 gap-y-2 md:grid-cols-2">
          {c.guidelines.items.map((g, i) => (
            <li key={g.title} className="flex gap-5 border-t border-white/10 py-5">
              <span aria-hidden="true" className="w-8 shrink-0 font-display text-2xl font-medium text-spectrum">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="text-lg font-medium text-white">{g.title}</h3>
                <p className="mt-1 text-white/70">{g.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Strategy */}
      <Section tone="white" id="strategy" labelledBy="strategy-title" className="scroll-mt-32">
        <SectionHeader id="strategy-title" label="Framework" title={c.strategy.heading} />
        <div className="mt-10 rounded-card bg-lavender p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="flex items-center gap-3 text-2xl font-medium text-navy"><Icon name="calendar" className="h-6 w-6 text-purple" /> {c.strategy.blueprint.title}</h3>
              <p className="mt-2 max-w-2xl text-ink/75">{c.strategy.blueprint.intro}</p>
            </div>
          </div>
          <ol className="mt-8 grid gap-3 md:grid-cols-5">
            {c.strategy.blueprint.phases.map((p) => {
              const t = tone(p.tone)
              return (
                <li key={p.title} className="relative overflow-hidden rounded-2xl bg-white p-5 shadow-card">
                  <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 ${t.solid}`} />
                  <p className={`text-xs font-semibold ${t.text}`}>{p.weeks}</p>
                  <h4 className="mt-1 text-lg font-medium text-navy">{p.title}</h4>
                  <p className="mt-1.5 text-sm text-ink/70">{p.text}</p>
                </li>
              )
            })}
          </ol>
        </div>

        <div className="mt-12">
          <h3 className="text-2xl font-medium text-navy">{c.strategy.trinity.title}</h3>
          <p className="mt-2 max-w-2xl text-ink/70">{c.strategy.trinity.intro}</p>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {c.strategy.trinity.items.map((it) => {
              const t = tone(it.tone)
              return (
                <li key={it.title} className={`card-lift rounded-card border-2 ${t.border} bg-white p-7`}>
                  <IconBadge icon={it.icon} t={t} />
                  <h4 className="mt-5 text-xl font-medium text-navy">{it.title}</h4>
                  <p className="mt-2 text-ink/70">{it.text}</p>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <div className="rounded-card bg-sky p-7 sm:p-8">
            <h3 className="flex items-center gap-3 text-2xl font-medium text-navy"><Icon name="search" className="h-6 w-6 text-blue" /> {c.strategy.audits.title}</h3>
            <p className="mt-2 text-ink/75">{c.strategy.audits.text}</p>
            <ul className="mt-5 space-y-2.5">
              {c.strategy.audits.items.map((it) => (
                <li key={it} className="flex gap-3 text-ink/80"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-blue" />{it}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-card bg-navy p-7 text-white sm:p-8">
            <h3 className="flex items-center gap-3 text-2xl font-medium"><Icon name="database" className="h-6 w-6 text-teal-soft" /> {c.strategy.data.title}</h3>
            <p className="mt-2 text-white/75">{c.strategy.data.text}</p>
            <div className="mt-6 grid items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr]">
              <ul className="space-y-2 rounded-2xl border border-white/10 p-4 text-sm text-white/70">
                <li className="font-semibold text-white/90">Data graves</li>
                {c.strategy.data.from.map((x) => <li key={x}>{x}</li>)}
              </ul>
              <span aria-hidden="true" className="flex items-center justify-center text-teal-soft">
                <svg viewBox="0 0 24 24" className="h-7 w-7 rotate-90 sm:rotate-0"><path d="M4 12h16m0 0-5-5m5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
              </span>
              <ul className="space-y-2 rounded-2xl bg-gradient-to-br from-teal/25 to-blue/20 p-4 text-sm text-white/90">
                <li className="font-semibold text-white">A data lake</li>
                {c.strategy.data.to.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Impact: Core Four */}
      <Section tone="sky" id="impact" labelledBy="impact-title" className="scroll-mt-32">
        <SectionHeader id="impact-title" label="Impact" title={c.impact.heading} intro={c.impact.intro} />
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {c.impact.departments.map((d) => {
            const t = tone(d.tone)
            return (
              <li key={d.name} className="card-lift card-edge rounded-card bg-white p-7 shadow-card sm:p-8">
                <div className="flex items-center gap-4">
                  <IconBadge icon={d.icon} t={t} size="lg" />
                  <div>
                    <h3 className="text-2xl font-medium text-navy">{d.name}</h3>
                    <p className={`text-sm font-medium ${t.text}`}>{d.full}</p>
                  </div>
                </div>
                <ul className="mt-6 space-y-4">
                  {d.items.map((it) => (
                    <li key={it.title} className="flex gap-3">
                      <span aria-hidden="true" className={`mt-2 h-2 w-2 shrink-0 rounded-full ${t.dot}`} />
                      <div><h4 className="font-medium text-navy">{it.title}</h4><p className="text-[0.95rem] text-ink/70">{it.text}</p></div>
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
      </Section>

      {/* Safety */}
      <Section tone="vibrant" id="safety" labelledBy="safety-title" className="scroll-mt-32">
        <SectionHeader id="safety-title" label="Safety" title={c.safety.heading} intro={c.safety.intro} dark>
          <SectionPhoto p={c.photos.safety} dark />
        </SectionHeader>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {c.safety.pillars.map((p) => (
            <li key={p.title} className="glass p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-teal-soft"><Icon name={p.icon} className="h-6 w-6" /></span>
              <h3 className="mt-5 text-2xl font-medium">{p.title}</h3>
              <p className="text-sm font-medium text-white/70">{p.sub}</p>
              <p className="mt-3 text-white/80">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Skills */}
      <Section tone="white" id="skills" labelledBy="skills-title" className="scroll-mt-32">
        <SectionHeader id="skills-title" label="Skills" title={c.skills.heading}>
          <SectionPhoto p={c.photos['skills']} />
        </SectionHeader>
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h3 className="text-2xl font-medium text-navy">{c.skills.prompting.title}</h3>
            <p className="mt-3 text-ink/75">{c.skills.prompting.text}</p>
          </div>
          <ol className="space-y-2 lg:col-span-7" aria-label="The sandwich prompt structure">
            {c.skills.prompting.layers.map((l, i) => {
              const t = tone(l.tone)
              return (
                <li key={l.label} className={`flex items-center gap-4 ${t.tint} px-5 py-4 ${i === 0 ? 'rounded-t-[1.75rem] rounded-b-lg' : i === 2 ? 'rounded-b-[1.75rem] rounded-t-lg' : 'rounded-lg'}`}>
                  <span className={`w-20 shrink-0 text-sm font-semibold ${t.text}`}>{l.label}</span>
                  <span className="text-ink/85">{l.text}</span>
                </li>
              )
            })}
          </ol>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {c.skills.cards.map((card, i) => {
            const t = tone(['purple', 'teal', 'orange'][i])
            return (
              <li key={card.title} className="flex flex-col rounded-card bg-mist p-7">
                <IconBadge icon={card.icon} t={t} />
                <h3 className="mt-5 text-xl font-medium text-navy">{card.title}</h3>
                <p className="mt-2 text-ink/70">{card.text}</p>
                {card.link && <Link to={card.link.to} className="text-link mt-auto pt-4 text-navy decoration-navy/30 hover:decoration-navy">{card.link.label}</Link>}
              </li>
            )
          })}
        </ul>
      </Section>

      {/* Tools */}
      <Section tone="lavender" id="tools" labelledBy="tools-title" className="scroll-mt-32">
        <SectionHeader id="tools-title" label="Tools" title={c.tools.heading} />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="rounded-card bg-white p-7 shadow-card sm:p-8">
            <h3 className="flex items-center gap-3 text-xl font-medium text-navy"><Icon name="checklist" className="h-5 w-5 text-purple" /> {c.tools.vendors.title}</h3>
            <p className="mt-2 text-ink/70">{c.tools.vendors.text}</p>
            <ul className="mt-5 space-y-2.5">
              {c.tools.vendors.items.map((q) => <li key={q} className="flex gap-3 text-ink/80"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-teal" />{q}</li>)}
            </ul>
          </div>
          <div className="rounded-card bg-white p-7 shadow-card sm:p-8">
            <h3 className="flex items-center gap-3 text-xl font-medium text-navy"><Icon name="layers" className="h-5 w-5 text-blue" /> {c.tools.directory.title}</h3>
            <p className="mt-2 text-ink/70">{c.tools.directory.text}</p>
            <dl className="mt-5 divide-y divide-line">
              {c.tools.directory.groups.map((g) => (
                <div key={g.type} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr]">
                  <dt className="font-medium text-navy">{g.type}</dt>
                  <dd className="text-ink/75">{g.examples}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      {/* Sectors */}
      <Section tone="white" labelledBy="missions-title">
        <SectionHeader id="missions-title" label="Who it is for" title={c.missions.heading} />
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Who our consulting suits">
          {cs.audiences.map((a) => (
            <li key={a} className={`rounded-full px-4 py-2 font-medium text-navy ${tone(cs.tone).tint}`}>{a}</li>
          ))}
        </ul>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {c.missions.items.map((m) => {
            const t = tone(m.tone)
            return (
              <li key={m.title} className={`card-lift card-edge relative flex flex-col rounded-card ${t.tint} p-6`}>
                <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${t.solid} text-white`}><Icon name={m.icon} className="h-5 w-5" /></span>
                <h3 className="mt-4 text-lg font-medium text-navy">
                  <Link to={m.to} className="after:absolute after:inset-0">{m.title}</Link>
                </h3>
                <p className="mt-2 text-[0.95rem] text-ink/75">{m.text}</p>
              </li>
            )
          })}
        </ul>
      </Section>

      <div id="faqs" className="scroll-mt-32">
        <Faq faqs={cs.faqs} title="Questions about consulting" />
      </div>

      <FinalCta heading={c.cta.heading} text={c.cta.text} secondary={{ label: 'Explore industries', to: '/industries' }} />
    </>
  )
}
