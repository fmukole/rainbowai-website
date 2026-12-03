import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { tone } from '../lib/tones.js'

// Four-question self-assessment. Each answer scores 1–4; the average picks a stage.
export default function LifeCycleQuiz({ quiz, stages }) {
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const [missing, setMissing] = useState(false)
  const done = Object.keys(answers).length === quiz.length

  const submit = (e) => {
    e.preventDefault()
    if (!done) return setMissing(true)
    const avg = Object.values(answers).reduce((a, b) => a + b, 0) / quiz.length
    setResult(Math.min(stages.length, Math.max(1, Math.round(avg))) - 1)
    setMissing(false)
  }
  const stage = result !== null ? stages[result] : null
  const t = stage ? tone(stage.tone) : null

  return (
    <div className="rounded-card bg-white p-6 shadow-card ring-1 ring-line sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple text-white"><Icon name="checklist" className="h-5 w-5" /></span>
        <div>
          <h3 className="text-xl font-medium text-navy">Where is your organisation?</h3>
          <p className="text-sm text-ink/70">Four quick questions. Nothing is sent or stored.</p>
        </div>
      </div>
      <form onSubmit={submit} className="mt-6 space-y-6" noValidate>
        {quiz.map((item, qi) => (
          <fieldset key={item.q}>
            <legend className="text-sm font-semibold text-navy">{qi + 1}. {item.q}</legend>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
              {item.options.map((o, oi) => {
                const checked = answers[qi] === oi + 1
                return (
                  <label key={o} className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2 text-sm transition-colors focus-within:ring-2 focus-within:ring-purple/30 ${checked ? 'border-purple bg-purple-tint text-navy' : 'border-line text-ink/80 hover:border-purple/40'}`}>
                    <input type="radio" name={`q${qi}`} className="h-4 w-4 accent-purple" checked={checked} onChange={() => { setAnswers((a) => ({ ...a, [qi]: oi + 1 })); setResult(null) }} />
                    {o}
                  </label>
                )
              })}
            </div>
          </fieldset>
        ))}
        {missing && !done && <p role="alert" className="text-sm font-medium text-[#B4233C]">Please answer all four questions to see your stage.</p>}
        <button type="submit" className="btn btn-primary">See my stage</button>
      </form>

      <div aria-live="polite">
        {stage && (
          <div className={`mt-8 rounded-2xl border-2 ${t.border} ${t.tint} p-6`}>
            <p className={`text-sm font-semibold ${t.text}`}>Your likely stage</p>
            <h4 className="mt-1 flex items-center gap-3 font-display text-2xl font-medium text-navy">
              <Icon name={stage.icon} className={`h-6 w-6 ${t.text}`} /> {stage.name}
            </h4>
            <p className="mt-2 text-ink/80">{stage.text}</p>
            <p className="mt-3 text-ink/85"><b>Recommended next step:</b> {stage.next}</p>
            <Link to={`/contact?type=consultation`} className="btn btn-primary mt-5">Book a consultation about this</Link>
          </div>
        )}
      </div>
    </div>
  )
}
