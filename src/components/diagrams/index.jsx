// Service diagrams. A service picks one with `diagram: '<key>'` in data/services.js.
// To add a new diagram, write a component here and add it to `diagrams` below.
import SectionHeader from '../SectionHeader.jsx'

const dot = 'mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full'

function Readiness() {
  const areas = [
    { name: 'Strategy', text: 'Are your goals clear, and does leadership agree on where AI should help?', c: 'border-purple' },
    { name: 'People and skills', text: 'Do staff understand AI, and who will own and champion it?', c: 'border-blue' },
    { name: 'Data', text: 'Where does your information live, and is it accurate, accessible and lawful to use?', c: 'border-teal' },
    { name: 'Processes', text: 'Which workflows are documented, repetitive and ready to improve?', c: 'border-orange' },
    { name: 'Technology', text: 'What systems do you run, and how easily can they connect to AI services?', c: 'border-pink' },
    { name: 'Governance', text: 'Are there policies for acceptable use, privacy, risk and oversight?', c: 'border-teal' },
  ]
  return (
    <section className="section bg-aurora" aria-labelledby="diagram-title">
      <div className="container-site">
        <SectionHeader
          id="diagram-title"
          label="AI readiness"
          title="Six areas we assess"
          intro="A readiness assessment looks beyond technology. Gaps in any of these areas can stop an AI project from delivering value."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a) => (
            <li key={a.name} className={`card-lift rounded-card border-t-4 bg-white p-7 shadow-card ${a.c}`}>
              <h3 className="text-xl font-medium text-navy">{a.name}</h3>
              <p className="mt-2 text-ink/70">{a.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Integration() {
  const cols = [
    { title: 'Your systems', items: ['Email and calendars', 'Documents and shared drives', 'CRM, ERP or case management', 'Website and WhatsApp'] },
    { title: 'AI layer', items: ['Knowledge assistant', 'Document automation', 'Customer service assistant', 'Reporting and insights'], core: true },
    { title: 'Your people', items: ['Training and guidance', 'Internal champions', 'Feedback and support', 'Measured results'] },
  ]
  return (
    <section className="section bg-sky" aria-labelledby="diagram-title">
      <div className="container-site">
        <SectionHeader
          id="diagram-title"
          label="How it fits together"
          title="AI connected to your systems and your people"
          intro="Successful implementation is as much about people as technology. The AI layer sits between the systems you already have and the teams who use them."
        />
        <div className="mt-12 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1.15fr_auto_1fr]">
          {cols.map((c, i) => (
            <div key={c.title} className="contents">
              <div className={`rounded-card p-7 shadow-card ${c.core ? 'bg-aurora-dark text-white' : 'bg-white'}`}>
                <h3 className={`text-xl font-medium ${c.core ? 'text-white' : 'text-navy'}`}>{c.title}</h3>
                <ul className={`mt-4 space-y-2.5 ${c.core ? 'text-white/80' : 'text-ink/75'}`}>
                  {c.items.map((it) => (
                    <li key={it} className="flex gap-3"><span aria-hidden="true" className={`${dot} ${c.core ? 'bg-teal-soft' : 'bg-purple'}`} />{it}</li>
                  ))}
                </ul>
                {c.core && (
                  <p className="mt-6 rounded-xl border border-white/15 px-4 py-3 text-sm text-white/75">
                    Guardrails: access control, activity logs and human approval for important actions
                  </p>
                )}
              </div>
              {i < cols.length - 1 && (
                <div aria-hidden="true" className="flex items-center justify-center text-navy/40">
                  <svg viewBox="0 0 24 24" className="h-7 w-7 rotate-90 lg:rotate-0"><path d="M4 12h16m0 0-5-5m5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function AutomationLevels({ service }) {
  const lv = service.levels
  if (!lv) return null
  const rows = [
    ['how', 'How it works'],
    ['example', 'Example'],
    ['best', 'Best for'],
    ['human', 'The person’s role'],
  ]
  const accent = ['bg-teal', 'bg-blue', 'bg-orange']
  return (
    <section className="section bg-lavender" aria-labelledby="diagram-title">
      <div className="container-site">
        <SectionHeader id="diagram-title" label="Know the difference" title={lv.heading} intro={lv.intro} />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {lv.items.map((it, i) => (
            <article key={it.name} className="card-lift flex flex-col rounded-card bg-white p-7 shadow-card">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-2xl font-medium text-navy">{it.name}</h3>
              </div>
              <div className="mt-4" aria-label={`Independence: ${i + 1} of 3`} role="img">
                <div className="flex gap-1.5">
                  {[0, 1, 2].map((n) => (
                    <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= i ? accent[i] : 'bg-line'}`} />
                  ))}
                </div>
                <p className="mt-2 text-xs text-ink/70">Independence {['low', 'medium', 'high'][i]}</p>
              </div>
              <dl className="mt-6 space-y-5">
                {rows.map(([k, label]) => (
                  <div key={k}>
                    <dt className="text-sm font-semibold text-navy">{label}</dt>
                    <dd className="mt-1 text-ink/70">{it[k]}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function BuildStack() {
  const layers = [
    { name: 'The interface people use', text: 'Web app, chat, WhatsApp, dashboard or an add-on to software you already have', c: 'bg-purple-deep text-white' },
    { name: 'Your rules and workflow', text: 'The steps, permissions, approvals and business logic specific to you', c: 'bg-[#3F4FB8] text-white' },
    { name: 'Proven AI models', text: 'Established AI services selected for accuracy, cost and data protection', c: 'bg-blue-deep text-white' },
    { name: 'Your data and systems', text: 'Documents, databases and applications, connected securely', c: 'bg-teal-deep text-white' },
    { name: 'Security and monitoring', text: 'Access control, logging, testing and quality checks across every layer', c: 'bg-gradient-to-r from-orange-deep to-pink-deep text-white' },
  ]
  return (
    <section className="section bg-sky" aria-labelledby="diagram-title">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader
            id="diagram-title"
            label="What goes into a custom AI tool"
            title="Five layers, designed together"
            intro="A useful AI application is more than a model. Each layer is planned so the tool is accurate, secure and easy to use."
          />
        </div>
        <ol className="space-y-2 lg:col-span-7">
          {layers.map((l, i) => (
            <li key={l.name} className={`rounded-xl px-6 py-5 ${l.c}`}>
              <h3 className="font-display text-lg font-medium">{l.name}</h3>
              <p className="mt-1 text-sm text-white">{l.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const diagrams = {
  readiness: Readiness,
  integration: Integration,
  'automation-levels': AutomationLevels,
  'build-stack': BuildStack,
}

export default function ServiceDiagram({ service }) {
  const D = diagrams[service.diagram]
  return D ? <D service={service} /> : null
}
