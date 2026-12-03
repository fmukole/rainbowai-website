import { useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import ConsoleHero from '../components/heroes/ConsoleHero.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import SolutionCard, { statusStyles, StatusBadge } from '../components/SolutionCard.jsx'
import FinalCta from '../sections/FinalCta.jsx'
import { solutions, statusLabels, typeLabels } from '../data/solutions.js'
import { breadcrumbLd } from '../lib/seo.js'

const order = { live: 0, demo: 1, prototype: 2, concept: 3 }

// Lines for the illustrative console in the hero, built from the catalogue.
const consoleLines = [
  { cmd: true, text: 'rainbowai solutions --list' },
  { text: `${solutions.length} solutions found` },
  ...solutions.flatMap((s) => [
    { cmd: true, text: `rainbowai open ${s.slug}` },
    { ok: true, text: `✓ ${s.name} [${statusLabels[s.status].toLowerCase()}]` },
  ]),
  { ok: true, text: '✓ every tool labelled: concept, prototype, demo or live' },
]

function FilterGroup({ label, options, value, onChange, labels }) {
  if (options.length < 2) return null
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-medium text-ws-mist">{label}</span>
      {['all', ...options].map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          className={`min-h-[44px] rounded-full border px-4 text-sm font-medium transition-colors ${
            value === o ? 'border-ws-violet bg-ws-violet text-white' : 'border-ws-edge bg-ws-panel text-ws-frost hover:border-ws-violet/60'
          }`}
        >
          {o === 'all' ? 'All' : labels[o]}
        </button>
      ))}
    </div>
  )
}

export function Component() {
  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Solutions' }]
  const [status, setStatus] = useState('all')
  const [type, setType] = useState('all')
  const statuses = [...new Set(solutions.map((s) => s.status))].sort((a, b) => order[a] - order[b])
  const types = [...new Set(solutions.map((s) => s.type))]
  const list = solutions
    .filter((s) => (status === 'all' || s.status === status) && (type === 'all' || s.type === type))
    .sort((a, b) => order[a.status] - order[b.status])

  return (
    <>
      <Seo
        title="AI Solutions, Tools & Products"
        description="AI solutions from RAINBOWAI: knowledge assistants, document processing tools, reporting assistants, dashboards and custom AI apps, each labelled by status."
        path="/solutions"
        jsonLd={breadcrumbLd(crumbs)}
      />
      <ConsoleHero
        label="AI solutions & products"
        title="AI tools built around real problems"
        intro="Applications, assistants and dashboards that show what AI can do for organisations like yours. Each one is clearly labelled, so you always know whether it is a concept, a prototype, a demo or a live product."
        crumbs={crumbs}
        highlight="real problems"
        actions={[{ label: 'Request a proposal', to: '/contact?type=proposal' }, { label: 'How we build', to: '/services/ai-tools-development' }]}
        lines={consoleLines}
      />

      <section className="section bg-ws-ink text-white" aria-labelledby="catalogue-title" data-spot>
        <div aria-hidden="true" className="matrix-dots absolute inset-0 opacity-40 [mask-image:linear-gradient(180deg,black,transparent_60%)]" />
        <div className="container-site relative">
          <SectionHeader id="catalogue-title" label="Catalogue" title="Solutions and products" dark />
          <dl className="mt-8 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
            {Object.keys(statusLabels).map((k) => (
              <div key={k} className={`rounded-2xl p-5 shadow-card ${statusStyles[k].stage} ${statusStyles[k].card}`}>
                <dt><StatusBadge status={k} /></dt>
                <dd className="mt-3 text-ink/75">{statusStyles[k].help}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-col gap-4">
            <FilterGroup label="Status" options={statuses} value={status} onChange={setStatus} labels={statusLabels} />
            <FilterGroup label="Type" options={types} value={type} onChange={setType} labels={typeLabels} />
          </div>
          <ul className="mt-8 grid gap-5 md:grid-cols-2" aria-live="polite">
            {list.map((s) => <li key={s.slug}><SolutionCard s={s} /></li>)}
          </ul>
          {list.length === 0 && (
            <p className="mt-8 rounded-card bg-white p-8 text-ink/75">
              Nothing matches those filters yet.{' '}
              <button type="button" className="font-medium text-purple underline" onClick={() => { setStatus('all'); setType('all') }}>
                Show all solutions
              </button>
            </p>
          )}
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="idea-title">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeader
              id="idea-title"
              label="Have an idea?"
              title="Your problem could be the next solution"
              intro="Many of the most useful AI tools start as a single frustrating task. Describe yours and we will tell you honestly whether AI is the right answer, and what it would take to build."
            />
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link to="/contact?type=proposal" className="btn btn-primary">Request a proposal</Link>
            <Link to="/services/ai-tools-development" className="btn btn-outline-dark">AI tools & development</Link>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  )
}
