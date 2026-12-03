// "Violet-lit console" product workspace mockups for the empty space in dark
// (blue) sections: charcoal panels, hairline slate borders, violet used only
// for selected states and the soft rim light. Illustrations with sample data,
// not RAINBOWAI products. Hidden from screen readers.
import Icon from './Icon.jsx'

function Frame({ title, icon, children, className = '' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none select-none overflow-hidden rounded-2xl border border-ws-edge bg-ws-panel font-body text-ws-mist shadow-workspace ${className}`}>
      <div className="flex items-center gap-2.5 border-b border-ws-edge bg-ws-ink px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-ws-edge" /><span className="h-2 w-2 rounded-full bg-ws-edge" /><span className="h-2 w-2 rounded-full bg-ws-edge" />
        </span>
        <span className="flex items-center gap-1.5 text-[12px] font-medium text-ws-frost">
          <Icon name={icon} className="h-3.5 w-3.5 text-ws-violet" /> {title}
        </span>
        <span className="ml-auto rounded-full border border-ws-edge px-2 py-0.5 text-[10px] text-ws-quiet">Illustration</span>
      </div>
      {children}
    </div>
  )
}

const Diamond = ({ on = true }) => (
  <span className={`inline-block h-2 w-2 rotate-45 rounded-[2px] ${on ? 'bg-ws-violet' : 'border border-ws-quiet'}`} />
)

// Full workspace: rail, conversation list, thread, details panel.
function Inbox({ className }) {
  const convos = [
    ['Registration question', 'Can I update my details online?', true],
    ['Invoice request', 'Please resend March invoice', false],
    ['Training booking', 'Is there space on 14 May?', false],
    ['Policy query', 'Leave carry-over rules', false],
  ]
  return (
    <Frame title="Service workspace" icon="chat" className={className}>
      <div className="grid grid-cols-[2.75rem_10.5rem_1fr_9rem] text-[11px]">
        <div className="flex flex-col items-center gap-3 border-r border-ws-edge bg-ws-ink py-3">
          {['chat', 'users', 'chart', 'book'].map((i, n) => (
            <span key={i} className={`flex h-7 w-7 items-center justify-center rounded-lg ${n === 0 ? 'bg-ws-steel text-ws-violet' : 'text-ws-quiet'}`}><Icon name={i} className="h-3.5 w-3.5" /></span>
          ))}
        </div>
        <ul className="border-r border-ws-edge">
          {convos.map(([t, s, on]) => (
            <li key={t} className={`border-b border-ws-edge px-3 py-2.5 ${on ? 'bg-ws-steel' : ''}`}>
              <p className="flex items-center gap-1.5 font-medium text-ws-frost">{on && <Diamond />}{t}</p>
              <p className="mt-0.5 truncate text-ws-quiet">{s}</p>
            </li>
          ))}
        </ul>
        <div className="space-y-2.5 p-3">
          <div className="max-w-[90%] rounded-xl bg-ws-steel px-3 py-2 text-ws-frost">Can I update my details online?</div>
          <div className="ml-auto max-w-[92%] rounded-xl border border-ws-violet/40 bg-ws-violet/10 px-3 py-2 text-ws-frost">
            <span className="mb-1 flex items-center gap-1 text-[10px] font-medium text-ws-violet"><Icon name="sparkles" className="h-3 w-3" /> AI draft</span>
            Yes. Sign in, open “My profile” and choose Edit. Changes save immediately.
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-ws-edge px-2.5 py-1.5 text-ws-quiet">
            <span>Approve and send</span><span className="ml-auto rounded-md bg-white/90 px-2 py-0.5 font-semibold text-ws-panel">Send</span>
          </div>
        </div>
        <div className="space-y-2 border-l border-ws-edge p-3">
          <p className="text-[10px] uppercase tracking-wide text-ws-quiet">Details</p>
          {[['Channel', 'WhatsApp'], ['Topic', 'Account'], ['Status', 'Review']].map(([k, v]) => (
            <div key={k}><p className="text-ws-quiet">{k}</p><p className="font-medium text-ws-frost">{v}</p></div>
          ))}
        </div>
      </div>
    </Frame>
  )
}

// Compact project plan with phases and progress.
function Plan({ className }) {
  const rows = [['Discover', 100], ['Prepare', 100], ['Pilot', 60], ['Measure', 0], ['Scale', 0]]
  return (
    <Frame title="AI adoption plan" icon="calendar" className={className}>
      <ul className="space-y-2.5 p-4 text-[12px]">
        {rows.map(([n, p]) => (
          <li key={n} className="grid grid-cols-[5rem_1fr_2.5rem] items-center gap-3">
            <span className={`flex items-center gap-2 ${p > 0 ? 'text-ws-frost' : 'text-ws-quiet'}`}><Diamond on={p === 100} />{n}</span>
            <span className="h-1.5 overflow-hidden rounded-full bg-ws-steel"><span className="block h-full rounded-full bg-ws-violet" style={{ width: `${p}%` }} /></span>
            <span className="text-right text-ws-quiet">{p}%</span>
          </li>
        ))}
      </ul>
      <div className="mx-4 mb-4 flex items-center gap-2 rounded-xl border border-ws-edge bg-ws-ink px-3 py-2 text-[11px]">
        <Icon name="sparkles" className="h-3.5 w-3.5 text-ws-violet" />
        <span className="text-ws-mist">Pilot on track: 6 hours saved per week</span>
      </div>
    </Frame>
  )
}

// Governance checklist: policies and safeguards.
function Governance({ className }) {
  const items = [['Acceptable use policy', 'Approved'], ['Data protection review', 'Approved'], ['Human approval steps', 'Active'], ['Bias and accuracy check', 'Scheduled']]
  return (
    <Frame title="AI governance" icon="shield" className={className}>
      <ul className="divide-y divide-ws-edge text-[12px]">
        {items.map(([t, s], i) => (
          <li key={t} className="flex items-center gap-3 px-4 py-2.5">
            <Diamond on={i < 3} />
            <span className="text-ws-frost">{t}</span>
            <span className={`ml-auto rounded-full px-2 py-0.5 text-[10px] ${i < 3 ? 'bg-ws-violet/15 text-ws-frost' : 'border border-ws-edge text-ws-quiet'}`}>{s}</span>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

// Activity log: what AI did and who approved it.
function Monitor({ className }) {
  const log = [['09:12', 'Draft reply prepared', 'AI'], ['09:14', 'Reply approved', 'T. Ndlovu'], ['10:03', 'Report summary created', 'AI'], ['10:05', 'Sensitive field masked', 'System']]
  return (
    <Frame title="Activity log" icon="checklist" className={className}>
      <ul className="space-y-0 p-2 text-[11.5px]">
        {log.map(([t, e, who]) => (
          <li key={t} className="grid grid-cols-[2.75rem_1fr_auto] items-center gap-2 rounded-lg px-2 py-2 odd:bg-ws-ink">
            <span className="text-ws-quiet">{t}</span>
            <span className="text-ws-frost">{e}</span>
            <span className={`rounded-full px-2 py-0.5 text-[10px] ${who === 'AI' ? 'bg-ws-violet/15 text-ws-frost' : 'border border-ws-edge text-ws-quiet'}`}>{who}</span>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

const variants = { inbox: Inbox, plan: Plan, governance: Governance, monitor: Monitor }

export default function Workspace({ kind = 'plan', className }) {
  const W = variants[kind]
  return W ? <W className={className} /> : null
}
