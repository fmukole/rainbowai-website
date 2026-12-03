import { Link } from 'react-router-dom'
import { primaryCta, whatsappHref } from '../data/site.js'
import { WhatsAppIcon } from '../components/WhatsAppFloat.jsx'
import Icon from '../components/Icon.jsx'
import Fireworks from '../components/fx/Fireworks.jsx'

// Closing call to action used at the end of every page. Pass props to tailor it.
export default function FinalCta({
  heading = 'Let’s find where AI fits in your organisation',
  text = 'Book a consultation. We will talk through your goals, the tools you already use, and the first practical steps.',
  primary = primaryCta,
  secondary = { label: 'Enquire about training', to: '/contact?type=training' },
  whatsappText,
}) {
  const wa = whatsappHref(whatsappText)
  return (
    <section className="bg-navy p-3 sm:p-5" aria-labelledby="cta-title">
      <div className="frame bg-aurora-dark px-6 py-16 sm:px-10 sm:py-24 lg:px-14" data-spot>
        <Fireworks intro={4} auto={3.5} />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-rainbow opacity-80" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
          <span className="glass absolute left-[8%] top-[22%] flex h-14 w-14 animate-float items-center justify-center text-purple-soft"><Icon name="chat" className="h-6 w-6" /></span>
          <span className="glass absolute right-[9%] top-[18%] flex h-14 w-14 animate-float-slow items-center justify-center text-teal-soft"><Icon name="workflow" className="h-6 w-6" /></span>
          <span className="glass absolute bottom-[18%] left-[14%] flex h-12 w-12 animate-float-slow items-center justify-center text-orange-soft"><Icon name="chart" className="h-5 w-5" /></span>
          <span className="glass absolute bottom-[22%] right-[15%] flex h-12 w-12 animate-float items-center justify-center text-pink-soft"><Icon name="sparkles" className="h-5 w-5" /></span>
        </div>
        <div aria-hidden="true" className="glow left-1/2 top-1/2 h-[26rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 bg-purple/25" />
        <div aria-hidden="true" className="glow right-0 top-0 h-72 w-72 bg-teal/15" />
        <div className="relative mx-auto max-w-3xl text-center">
          <h2 id="cta-title" className="text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-6xl">{heading}</h2>
          <p className="lead mx-auto mt-6 max-w-xl text-white/70">{text}</p>
          <p aria-hidden="true" className="mt-3 hidden text-xs uppercase tracking-[0.2em] text-white/40 sm:block">Tap anywhere here to celebrate</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to={primary.to} className="btn btn-primary">{primary.label}</Link>
            {secondary && <Link to={secondary.to} className="btn btn-outline-light">{secondary.label}</Link>}
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp us
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
