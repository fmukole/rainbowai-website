import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  enquiryTypes, organisationTypes, interestOptions, courseOptions, solutionOptions,
  formatOptions, timelineOptions, contactMethods, formEndpoint,
} from '../data/contact.js'
import { site, whatsappHref } from '../data/site.js'
import { WhatsAppIcon } from './WhatsAppFloat.jsx'

const FORM_NAME = 'enquiry'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^\+?[\d\s()-]{9,20}$/

const empty = {
  name: '', email: '', phone: '', organisation: '', organisationType: '', contactMethod: 'Email',
  interests: [], preferredTimes: '',
  course: '', participants: '', format: '', location: '',
  service: '', solution: '', timeline: '', budget: '',
  subject: '', message: '', consent: false, 'bot-field': '',
}

function validate(v, type) {
  const e = {}
  if (!v.name.trim()) e.name = 'Enter your name.'
  if (!v.email.trim()) e.email = 'Enter your email address.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address, like name@example.com.'
  if (v.phone.trim() && !PHONE_RE.test(v.phone.trim())) e.phone = 'Enter a valid phone number, including the area or country code.'
  if ((v.contactMethod === 'Phone' || v.contactMethod === 'WhatsApp') && !v.phone.trim()) e.phone = `Enter a number so we can contact you by ${v.contactMethod}.`
  if (type === 'training' && v.participants && !/^\d{1,5}$/.test(v.participants.trim())) e.participants = 'Enter the number of participants as a number.'
  const min = type === 'proposal' ? 30 : 10
  if (v.message.trim().length < min) e.message = type === 'proposal' ? `Describe your project in at least ${min} characters.` : 'Write a short message (at least 10 characters).'
  if (!v.consent) e.consent = 'Please agree so we can use your details to respond.'
  return e
}

const labelOf = (opts, val) => opts.find((o) => o.value === val)?.label || val

// Field wrapper: label, hint, error, all wired up with ARIA.
function Field({ id, label, required, hint, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-navy">
        {label} {required ? <span className="text-purple" aria-hidden="true">*</span> : <span className="font-normal text-ink/70">(optional)</span>}
      </label>
      {hint && <p id={`${id}-hint`} className="mt-1 text-sm text-ink/70">{hint}</p>}
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-2 text-sm font-medium text-[#B4233C]">
          <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M8 4.5v4M8 11h.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          {error}
        </p>
      )}
    </div>
  )
}

const inputCls = (err) =>
  `block w-full min-h-[48px] rounded-xl border bg-white px-4 py-3 text-ink placeholder:text-ink/40 transition-colors focus:border-purple focus:outline-none focus:ring-2 focus:ring-purple/25 ${
    err ? 'border-[#B4233C]' : 'border-line hover:border-ink/30'
  }`

export default function EnquiryForm({ initialType = 'consultation', prefill = {}, onTypeChange }) {
  const [type, setType] = useState(initialType)
  const [values, setValues] = useState({ ...empty })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [submitted, setSubmitted] = useState(false)
  const summaryRef = useRef(null)
  const successRef = useRef(null)
  const formRef = useRef(null)
  const meta = enquiryTypes.find((t) => t.id === type) || enquiryTypes[0]

  useEffect(() => setType(initialType), [initialType])
  useEffect(() => {
    setValues((v) => ({
      ...v,
      course: prefill.course || v.course,
      solution: prefill.solution || v.solution,
      service: prefill.solution ? 'ai-tools-development' : v.service,
      message: v.message || (prefill.industryTitle ? `We are interested in AI for ${prefill.industryTitle.toLowerCase()}. ` : ''),
    }))
  }, [prefill.course, prefill.solution, prefill.industry, prefill.industryTitle])
  useEffect(() => {
    if (status === 'sent') successRef.current?.focus()
  }, [status])

  const set = (name, value) => {
    setValues((v) => {
      const next = { ...v, [name]: value }
      if (touched[name]) setErrors(validate(next, type))
      return next
    })
  }
  const onChange = (e) => {
    const { name, value, type: t, checked } = e.target
    set(name, t === 'checkbox' ? checked : value)
  }
  const toggleInterest = (val) =>
    set('interests', values.interests.includes(val) ? values.interests.filter((x) => x !== val) : [...values.interests, val])
  const onBlur = (e) => {
    const { name } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors(validate(values, type))
  }
  const chooseType = (id) => {
    setType(id)
    setErrors({})
    setTouched({})
    setSubmitted(false)
    onTypeChange?.(id)
  }

  // Human-readable summary used for the WhatsApp hand-off.
  const summaryText = () => {
    const lines = [`${meta.heading} (RAINBOWAI website)`, `Name: ${values.name}`]
    if (values.organisation) lines.push(`Organisation: ${values.organisation}`)
    if (type === 'training' && values.course) lines.push(`Course: ${labelOf(courseOptions, values.course)}`)
    if (type === 'proposal' && values.service) lines.push(`Service: ${labelOf(interestOptions, values.service)}`)
    if (values.message) lines.push('', values.message)
    return lines.join('\n')
  }

  const payload = () => {
    const data = {
      'form-name': FORM_NAME,
      enquiryType: meta.label,
      ...values,
      interests: values.interests.map((i) => labelOf(interestOptions, i)).join(', '),
      course: values.course ? labelOf(courseOptions, values.course) : '',
      service: values.service ? labelOf(interestOptions, values.service) : '',
      solution: values.solution ? labelOf(solutionOptions, values.solution) : '',
      consent: values.consent ? 'yes' : 'no',
      page: typeof window !== 'undefined' ? window.location.href : '',
    }
    return data
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (values['bot-field']) return // spam trap
    const errs = validate(values, type)
    setErrors(errs)
    setSubmitted(true)
    setTouched(Object.fromEntries(Object.keys(empty).map((k) => [k, true])))
    if (Object.keys(errs).length) {
      setTimeout(() => summaryRef.current?.focus(), 0)
      return
    }
    setStatus('sending')
    try {
      const data = payload()
      const res = formEndpoint
        ? await fetch(formEndpoint, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
        : await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(data).toString() })
      if (!res.ok) throw new Error(`Status ${res.status}`)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const wa = whatsappHref(summaryText())
  const errList = Object.entries(errors).filter(([k]) => touched[k])
  const showErr = (n) => touched[n] && errors[n]
  const a11y = (n, hint) => ({
    id: n,
    name: n,
    'aria-invalid': showErr(n) ? 'true' : undefined,
    'aria-describedby': [hint && `${n}-hint`, showErr(n) && `${n}-error`].filter(Boolean).join(' ') || undefined,
    onBlur,
  })

  if (status === 'sent') {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="rounded-card bg-white p-8 ring-1 ring-line sm:p-10">
        <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-teal/15 text-teal-deep">
          <svg viewBox="0 0 20 20" className="h-6 w-6"><path d="m5 10.5 3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <h2 className="mt-5 text-3xl font-medium text-navy">Thank you, {values.name.split(' ')[0]}</h2>
        <p className="mt-3 max-w-xl text-ink/75">
          Your {meta.label.toLowerCase()} enquiry has been sent. We will contact you by {values.contactMethod.toLowerCase()} at{' '}
          {values.contactMethod === 'Email' ? values.email : values.phone}.
        </p>
        <button type="button" className="btn btn-outline-dark mt-8" onClick={() => { setValues({ ...empty }); setTouched({}); setErrors({}); setSubmitted(false); setStatus('idle') }}>
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <div className="rounded-card bg-white p-6 ring-1 ring-line sm:p-10">
      <fieldset>
        <legend className="text-sm font-semibold text-navy">What would you like to do?</legend>
        <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {enquiryTypes.map((t) => (
            <label
              key={t.id}
              className={`flex min-h-[48px] cursor-pointer items-center justify-center rounded-xl border px-3 py-2 text-center text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-purple/40 ${
                type === t.id ? 'border-purple bg-purple text-white' : 'border-line text-ink/80 hover:border-purple/50'
              }`}
            >
              <input type="radio" name="enquiry-type" value={t.id} checked={type === t.id} onChange={() => chooseType(t.id)} className="sr-only" />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>

      <h2 className="mt-10 text-3xl font-medium text-navy">{meta.heading}</h2>
      <p className="mt-2 text-ink/70">{meta.intro}</p>
      <p className="mt-2 text-sm text-ink/70">Fields marked <span className="text-purple">*</span> are required.</p>

      {submitted && errList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="mt-6 rounded-xl border border-[#B4233C]/40 bg-[#B4233C]/5 p-5">
          <p className="font-medium text-[#8F1B30]">Please fix {errList.length === 1 ? 'this problem' : `these ${errList.length} problems`}:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#8F1B30]">
            {errList.map(([k, msg]) => (
              <li key={k}><a href={`#${k}`} className="underline">{msg}</a></li>
            ))}
          </ul>
        </div>
      )}

      <form
        ref={formRef}
        name={FORM_NAME}
        method="POST"
        noValidate
        onSubmit={onSubmit}
        className="mt-8 space-y-6"
      >
        <p className="hidden">
          <label>Leave this empty: <input name="bot-field" value={values['bot-field']} onChange={onChange} tabIndex={-1} autoComplete="off" /></label>
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field id="name" label="Full name" required error={showErr('name')}>
            <input {...a11y('name')} type="text" autoComplete="name" value={values.name} onChange={onChange} className={inputCls(showErr('name'))} />
          </Field>
          <Field id="email" label="Email address" required error={showErr('email')}>
            <input {...a11y('email')} type="email" autoComplete="email" inputMode="email" value={values.email} onChange={onChange} className={inputCls(showErr('email'))} />
          </Field>
          <Field id="phone" label="Phone or WhatsApp number" required={values.contactMethod !== 'Email'} hint="Include your country code if outside South Africa." error={showErr('phone')}>
            <input {...a11y('phone', true)} type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={onChange} className={inputCls(showErr('phone'))} />
          </Field>
          <Field id="contactMethod" label="How should we contact you?" required>
            <select {...a11y('contactMethod')} value={values.contactMethod} onChange={onChange} className={inputCls(false)}>
              {contactMethods.map((m) => <option key={m}>{m}</option>)}
            </select>
          </Field>
          <Field id="organisation" label="Organisation">
            <input {...a11y('organisation')} type="text" autoComplete="organization" value={values.organisation} onChange={onChange} className={inputCls(false)} />
          </Field>
          <Field id="organisationType" label="Type of organisation">
            <select {...a11y('organisationType')} value={values.organisationType} onChange={onChange} className={inputCls(false)}>
              <option value="">Choose one</option>
              {organisationTypes.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
        </div>

        {type === 'consultation' && (
          <>
            <fieldset>
              <legend className="text-sm font-medium text-navy">What are you interested in? <span className="font-normal text-ink/70">(optional)</span></legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {interestOptions.map((o) => (
                  <label key={o.value} className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl border border-line px-4 py-2 text-sm text-ink/80 hover:border-purple/50">
                    <input type="checkbox" checked={values.interests.includes(o.value)} onChange={() => toggleInterest(o.value)} className="h-4 w-4 accent-purple" />
                    {o.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <Field id="preferredTimes" label="Preferred days or times for a conversation">
              <input {...a11y('preferredTimes')} type="text" value={values.preferredTimes} onChange={onChange} placeholder="e.g. Tuesday or Thursday mornings" className={inputCls(false)} />
            </Field>
          </>
        )}

        {type === 'training' && (
          <div className="grid gap-6 sm:grid-cols-2">
            <Field id="course" label="Course or programme">
              <select {...a11y('course')} value={values.course} onChange={onChange} className={inputCls(false)}>
                <option value="">Not sure yet</option>
                {courseOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </Field>
            <Field id="participants" label="Number of participants" error={showErr('participants')}>
              <input {...a11y('participants')} type="text" inputMode="numeric" value={values.participants} onChange={onChange} className={inputCls(showErr('participants'))} />
            </Field>
            <Field id="format" label="Preferred format">
              <select {...a11y('format')} value={values.format} onChange={onChange} className={inputCls(false)}>
                <option value="">Choose one</option>
                {formatOptions.map((o) => <option key={o}>{o}</option>)}
              </select>
            </Field>
            <Field id="location" label="Location (for in-person training)">
              <input {...a11y('location')} type="text" value={values.location} onChange={onChange} placeholder="City or town" className={inputCls(false)} />
            </Field>
          </div>
        )}

        {type === 'proposal' && (
          <div className="grid gap-6 sm:grid-cols-2">
            <Field id="service" label="Which service is closest?">
              <select {...a11y('service')} value={values.service} onChange={onChange} className={inputCls(false)}>
                <option value="">Not sure yet</option>
                {interestOptions.filter((o) => o.value !== 'not-sure').map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </Field>
            <Field id="solution" label="Related solution">
              <select {...a11y('solution')} value={values.solution} onChange={onChange} className={inputCls(false)}>
                <option value="">None in particular</option>
                {solutionOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </Field>
            <Field id="timeline" label="Timeline">
              <select {...a11y('timeline')} value={values.timeline} onChange={onChange} className={inputCls(false)}>
                <option value="">Choose one</option>
                {timelineOptions.map((o) => <option key={o}>{o}</option>)}
              </select>
            </Field>
            <Field id="budget" label="Budget range, if known">
              <input {...a11y('budget')} type="text" value={values.budget} onChange={onChange} className={inputCls(false)} />
            </Field>
          </div>
        )}

        {type === 'general' && (
          <Field id="subject" label="Subject">
            <input {...a11y('subject')} type="text" value={values.subject} onChange={onChange} className={inputCls(false)} />
          </Field>
        )}

        <Field
          id="message"
          label={type === 'proposal' ? 'Describe your project' : type === 'training' ? 'Who needs training, and what do they do?' : 'Your message'}
          required
          hint={type === 'proposal' ? 'What problem are you solving, who will use the solution, and what systems are involved?' : undefined}
          error={showErr('message')}
        >
          <textarea {...a11y('message', type === 'proposal')} rows={6} value={values.message} onChange={onChange} className={`${inputCls(showErr('message'))} resize-y`} />
        </Field>

        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-ink/80">
            <input
              {...a11y('consent')}
              type="checkbox"
              checked={values.consent}
              onChange={onChange}
              className="mt-0.5 h-5 w-5 shrink-0 accent-purple"
            />
            <span>
              I agree that RAINBOWAI may use these details to respond to my enquiry, as described in the{' '}
              <Link to="/privacy" className="font-medium text-purple underline">privacy policy</Link>. <span className="text-purple" aria-hidden="true">*</span>
            </span>
          </label>
          {showErr('consent') && <p id="consent-error" className="mt-2 text-sm font-medium text-[#B4233C]">{errors.consent}</p>}
        </div>

        {status === 'error' && (
          <div role="alert" className="rounded-xl border border-[#B4233C]/40 bg-[#B4233C]/5 p-5 text-sm text-[#8F1B30]">
            <p className="font-medium">Your enquiry could not be sent.</p>
            <p className="mt-1">
              Please check your connection and try again
              {site.email ? <>, or email us at <a href={`mailto:${site.email}`} className="underline">{site.email}</a></> : ''}
              {wa ? <>, or <a href={wa} target="_blank" rel="noopener noreferrer" className="underline">send it on WhatsApp</a></> : ''}.
            </p>
          </div>
        )}

        <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <button type="submit" className="btn btn-primary min-h-[52px] px-7" disabled={status === 'sending'} aria-disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : meta.submit}
          </button>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark min-h-[52px]">
              <WhatsAppIcon className="h-5 w-5 text-[#1DA851]" /> Send on WhatsApp instead
            </a>
          )}
        </div>
        <p className="sr-only" aria-live="polite">{status === 'sending' ? 'Sending your enquiry' : ''}</p>
      </form>
    </div>
  )
}
