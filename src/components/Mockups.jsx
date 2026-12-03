// Illustrative interface mockups that show what AI tools look like in use.
// They are labelled "Illustration" and use sample data: they are not RAINBOWAI
// products. Pick one by name with <Mockup kind="chat" />.
import Icon from './Icon.jsx'

function Window({ title, icon, children, className = '', badge = 'Illustration' }) {
  return (
    <figure className={`overflow-hidden rounded-2xl bg-white text-ink shadow-lift ring-1 ring-black/5 ${className}`}>
      <div className="flex items-center gap-3 border-b border-line bg-mist px-4 py-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-pink/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-orange/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-teal/70" />
        </span>
        <span className="flex items-center gap-2 text-xs font-medium text-ink/75">
          <Icon name={icon} className="h-3.5 w-3.5" /> {title}
        </span>
        <span className="ml-auto rounded-full bg-lavender px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-purple-deep">{badge}</span>
      </div>
      <div aria-hidden="true">{children}</div>
    </figure>
  )
}

export function ChatMockup({ className }) {
  return (
    <Window title="Knowledge assistant" icon="chat" className={className}>
      <div className="space-y-3 p-4 text-[13px] leading-relaxed">
        <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-purple px-3.5 py-2.5 text-white">
          How many days of study leave can staff take?
        </div>
        <div className="max-w-[88%] rounded-2xl rounded-bl-md bg-mist px-3.5 py-2.5">
          Staff may take up to <b>5 days</b> of study leave per year, approved by their line manager.
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[11px] text-blue-deep ring-1 ring-line"><Icon name="document" className="h-3 w-3" /> HR Policy, section 4.2</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 pl-1 text-ink/70">
          <span className="h-1.5 w-1.5 animate-typing rounded-full bg-ink/60" />
          <span className="h-1.5 w-1.5 animate-typing rounded-full bg-ink/60 [animation-delay:150ms]" />
          <span className="h-1.5 w-1.5 animate-typing rounded-full bg-ink/60 [animation-delay:300ms]" />
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-ink/70">
          Ask a question about our policies…
          <span className="ml-auto flex h-6 w-6 items-center justify-center rounded-lg bg-purple text-white"><Icon name="sparkles" className="h-3.5 w-3.5" /></span>
        </div>
      </div>
      <figcaption className="sr-only">Example of an AI assistant answering a staff question with a link to the source policy.</figcaption>
    </Window>
  )
}

export function DashboardMockup({ className }) {
  const bars = [38, 52, 45, 61, 58, 72, 80]
  return (
    <Window title="Operations dashboard" icon="dashboard" className={className}>
      <div className="p-4 text-[12px]">
        <div className="grid grid-cols-3 gap-2">
          {[
            ['Requests', '1 284', 'text-purple', 'bg-purple-tint'],
            ['Resolved', '92%', 'text-teal-deep', 'bg-teal-tint'],
            ['Avg. reply', '2.4 h', 'text-orange-deep', 'bg-orange-tint'],
          ].map(([l, v, c, b]) => (
            <div key={l} className={`rounded-xl ${b} p-2.5`}>
              <p className="text-ink/70">{l}</p>
              <p className={`mt-0.5 font-display text-lg font-semibold ${c}`}>{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex h-24 items-end gap-2 rounded-xl border border-line p-3">
          {bars.map((h, i) => (
            <span key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-blue to-purple" style={{ height: `${h}%`, opacity: 0.55 + i * 0.06 }} />
          ))}
        </div>
        <div className="mt-3 flex gap-2.5 rounded-xl bg-lavender p-3">
          <Icon name="sparkles" className="mt-0.5 h-4 w-4 shrink-0 text-purple" />
          <p className="text-ink/80"><b>AI summary:</b> requests rose this week, mostly about registrations. Consider adding this topic to the website FAQ.</p>
        </div>
        <p className="mt-2 text-right text-[10px] text-ink/70">Sample data</p>
      </div>
      <figcaption className="sr-only">Example dashboard with key figures, a chart and an AI-written weekly summary, using sample data.</figcaption>
    </Window>
  )
}

export function WorkflowMockup({ className }) {
  const steps = [
    { icon: 'mail', label: 'New email arrives', note: 'Trigger', c: 'bg-blue-tint text-blue-deep' },
    { icon: 'sparkles', label: 'AI classifies and drafts a reply', note: 'AI step', c: 'bg-purple-tint text-purple' },
    { icon: 'users', label: 'Staff member approves', note: 'Human checkpoint', c: 'bg-orange-tint text-orange-deep' },
    { icon: 'check', label: 'Reply sent and logged', note: 'Done', c: 'bg-teal-tint text-teal-deep' },
  ]
  return (
    <Window title="Automation workflow" icon="workflow" className={className}>
      <ol className="space-y-0 p-4 text-[13px]">
        {steps.map((s, i) => (
          <li key={s.label} className="relative flex gap-3 pb-4 last:pb-0">
            {i < steps.length - 1 && <span className="absolute left-[17px] top-9 h-[calc(100%-2.25rem)] w-px bg-line" />}
            <span className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${s.c}`}><Icon name={s.icon} className="h-4 w-4" /></span>
            <div className="flex flex-1 items-center justify-between gap-3 rounded-xl border border-line px-3 py-2">
              <span className="font-medium text-ink/90">{s.label}</span>
              <span className="whitespace-nowrap text-[11px] text-ink/70">{s.note}</span>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="sr-only">Example automation: an email is classified by AI, a reply is drafted, a person approves it and it is sent.</figcaption>
    </Window>
  )
}

export function AgentMockup({ className }) {
  const tasks = [
    ['Collect figures from finance system', 'done'],
    ['Collect programme data from spreadsheet', 'done'],
    ['Draft monthly report summary', 'done'],
    ['Flag unusual changes', 'done'],
    ['Send report to manager', 'waiting'],
  ]
  return (
    <Window title="AI agent: monthly report" icon="agent" className={className}>
      <div className="p-4 text-[13px]">
        <p className="rounded-xl bg-mist px-3 py-2 text-ink/80"><b>Goal:</b> prepare the monthly report and flag anything unusual.</p>
        <ul className="mt-3 space-y-2">
          {tasks.map(([t, s]) => (
            <li key={t} className="flex items-center gap-2.5">
              {s === 'done' ? (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal text-white"><Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.5} /></span>
              ) : (
                <span className="relative flex h-5 w-5 items-center justify-center">
                  <span className="absolute h-3 w-3 animate-pulse-dot rounded-full bg-orange" />
                  <span className="relative h-3 w-3 rounded-full bg-orange" />
                </span>
              )}
              <span className={s === 'done' ? 'text-ink/75' : 'font-medium text-ink'}>{t}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between rounded-xl border border-orange/40 bg-orange-tint px-3 py-2.5">
          <span className="text-ink/85">Waiting for your approval</span>
          <span className="rounded-lg bg-navy px-2.5 py-1 text-[11px] font-semibold text-white">Review</span>
        </div>
      </div>
      <figcaption className="sr-only">Example AI agent that completes report steps and waits for human approval before sending.</figcaption>
    </Window>
  )
}

export function DocumentMockup({ className }) {
  return (
    <Window title="Document extraction" icon="document" className={className}>
      <div className="grid grid-cols-2 gap-3 p-4 text-[12px]">
        <div className="space-y-1.5 rounded-xl border border-line p-3">
          <p className="font-semibold text-ink/90">Application form</p>
          <p className="h-2 w-4/5 rounded bg-line" />
          <p className="rounded bg-purple-tint px-1 text-purple-deep">Name: T. Mokoena</p>
          <p className="h-2 w-3/5 rounded bg-line" />
          <p className="rounded bg-blue-tint px-1 text-blue-deep">Date: 14 March</p>
          <p className="h-2 w-4/5 rounded bg-line" />
          <p className="rounded bg-teal-tint px-1 text-teal-deep">Ref: APP-2291</p>
        </div>
        <div className="rounded-xl bg-mist p-3">
          <p className="font-semibold text-ink/90">Captured fields</p>
          <dl className="mt-2 space-y-1.5">
            {[['Name', 'T. Mokoena'], ['Date', '14 March'], ['Reference', 'APP-2291']].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-2 border-b border-line pb-1"><dt className="text-ink/65">{k}</dt><dd className="font-medium">{v}</dd></div>
            ))}
          </dl>
          <p className="mt-2 flex items-center gap-1 text-[11px] text-orange-deep"><Icon name="search" className="h-3 w-3" /> 1 field to check</p>
        </div>
      </div>
      <figcaption className="sr-only">Example tool reading a scanned form and capturing its fields, flagging one for a person to check.</figcaption>
    </Window>
  )
}

const kinds = { chat: ChatMockup, dashboard: DashboardMockup, workflow: WorkflowMockup, agent: AgentMockup, document: DocumentMockup }

export default function Mockup({ kind, className }) {
  const M = kinds[kind]
  return M ? <M className={className} /> : null
}
