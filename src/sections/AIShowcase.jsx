import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Mockup from '../components/Mockups.jsx'
import Icon from '../components/Icon.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { tone } from '../lib/tones.js'

// Job: show what AI tools actually look like in daily work.
// Interfaces are illustrations with sample data, not RAINBOWAI products.
const tabs = [
  { id: 'chat', label: 'AI assistants', icon: 'chat', tone: 'purple', title: 'Answers from your own knowledge', text: 'Staff ask questions in plain language and get answers drawn from your policies and documents, with links to the source.', to: '/services/ai-implementation' },
  { id: 'dashboard', label: 'Intelligent dashboards', icon: 'dashboard', tone: 'blue', title: 'Data that explains itself', text: 'Dashboards that summarise what changed and why, so managers can act without digging through spreadsheets.', to: '/services/ai-tools-development' },
  { id: 'workflow', label: 'Automation', icon: 'workflow', tone: 'teal', title: 'Routine work, handled', text: 'Emails, forms and requests move through your process automatically, with a person approving what matters.', to: '/services/ai-automation-agents' },
  { id: 'agent', label: 'AI agents', icon: 'agent', tone: 'orange', title: 'Multi-step tasks with oversight', text: 'Agents gather information, prepare work and stop for your approval before anything important happens.', to: '/services/ai-automation-agents' },
  { id: 'document', label: 'Document processing', icon: 'document', tone: 'pink', title: 'Forms read in seconds', text: 'Scanned forms, invoices and applications are read and captured, with uncertain fields flagged for checking.', to: '/services/ai-tools-development' },
]

export default function AIShowcase() {
  const [active, setActive] = useState(0)
  const refs = useRef([])
  const cur = tabs[active]
  const t = tone(cur.tone)
  const onKey = (e) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (active + d + tabs.length) % tabs.length
    setActive(n)
    refs.current[n]?.focus()
  }

  return (
    <section className="section relative overflow-hidden bg-aurora-dark text-white" aria-labelledby="showcase-title">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="container-site relative">
        <SectionHeader
          id="showcase-title"
          label="AI at work"
          title="See what practical AI looks like"
          intro="The tools we implement and build are designed around real tasks. Explore a few typical examples."
          dark
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div role="tablist" aria-label="Examples of AI tools" aria-orientation="vertical" className="flex flex-col gap-2" onKeyDown={onKey}>
              {tabs.map((tb, i) => {
                const tt = tone(tb.tone)
                const on = i === active
                return (
                  <button
                    key={tb.id}
                    ref={(el) => (refs.current[i] = el)}
                    role="tab"
                    id={`tab-${tb.id}`}
                    aria-selected={on}
                    aria-controls={`panel-${tb.id}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setActive(i)}
                    className={`flex items-center gap-4 rounded-2xl border px-4 py-3 text-left transition-colors ${on ? 'border-white/25 bg-white/[0.09]' : 'border-transparent hover:bg-white/[0.05]'}`}
                  >
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${on ? tt.solid + ' text-white' : 'bg-white/10 ' + tt.soft}`}>
                      <Icon name={tb.icon} className="h-5 w-5" />
                    </span>
                    <span className={`font-medium ${on ? 'text-white' : 'text-white/80'}`}>{tb.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
          <div id={`panel-${cur.id}`} role="tabpanel" aria-labelledby={`tab-${cur.id}`} tabIndex={0} className="lg:col-span-7">
            <div className="relative">
              <div aria-hidden="true" className={`glow -inset-6 opacity-50 ${t.solid}`} style={{ filter: 'blur(70px)' }} />
              <Mockup key={cur.id} kind={cur.id} className="relative mx-auto max-w-xl" />
            </div>
            <div className="mx-auto mt-6 max-w-xl">
              <h3 className="text-2xl font-medium">{cur.title}</h3>
              <p className="mt-2 text-white/75">{cur.text}</p>
              <Link to={cur.to} className="text-link mt-2 text-white decoration-white/40 hover:decoration-white">How we deliver this</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
