import { Link } from 'react-router-dom'
import { site, nav, primaryCta, whatsappHref } from '../data/site.js'
import Wordmark from './Wordmark.jsx'

const services = nav.find((n) => n.label === 'Services')
const industries = nav.find((n) => n.label === 'Industries')
const company = [
  { label: 'About us', to: '/about' },
  { label: 'AI solutions', to: '/solutions' },
  { label: 'Insights & resources', to: '/insights' },
  { label: 'Contact', to: '/contact' },
  { label: 'Request a proposal', to: '/contact?type=proposal' },
]

function Col({ title, links }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-1">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="inline-block py-1.5 text-sm text-white/65 hover:text-white">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Shows the real value, or a clearly marked placeholder until data/site.js is filled in.
function Detail({ label, value, href }) {
  return (
    <li className="text-sm">
      <span className="block text-white/70">{label}</span>
      {value ? (
        <a href={href} className="text-white/85 hover:text-white" {...(href?.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>{value}</a>
      ) : (
        <span className="italic text-white/70">To be confirmed</span>
      )}
    </li>
  )
}

export default function Footer() {
  const wa = whatsappHref()
  return (
    <footer className="relative overflow-hidden bg-night text-white">
      <div aria-hidden="true" className="glow -left-40 top-10 h-80 w-80 bg-purple/20" />
      <div aria-hidden="true" className="glow -right-32 bottom-0 h-72 w-72 bg-teal/10" />
      <div aria-hidden="true" className="h-[3px] bg-rainbow opacity-80" />
      <div className="relative mx-auto max-w-site px-6 pb-10 pt-16 sm:px-10 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Wordmark />
            <p className="mt-4 font-display text-xl text-white">{site.tagline}.</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">{site.promise}</p>
            <Link to={primaryCta.to} className="btn btn-primary mt-6">{primaryCta.label}</Link>
          </div>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-6">
            <Col title="Services" links={services.children} />
            <Col title="Industries" links={industries.children} />
            <Col title="Company" links={company} />
          </div>
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-white">Contact</h2>
            <ul className="mt-4 space-y-3">
              <Detail label="Email" value={site.email} href={`mailto:${site.email}`} />
              <Detail label="Telephone" value={site.phone} href={`tel:${site.phone.replace(/\s/g, '')}`} />
              <Detail label="WhatsApp" value={wa ? 'Chat with us' : ''} href={wa} />
              <li className="text-sm">
                <span className="block text-white/70">Location</span>
                {site.location ? <span className="text-white/85">{site.location}</span> : <span className="italic text-white/70">South Africa (address to be confirmed)</span>}
              </li>
              {site.hours && (
                <li className="text-sm">
                  <span className="block text-white/70">Hours</span>
                  <span className="text-white/85">{site.hours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <ul className="flex gap-6">
            <li><Link to="/privacy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link to="/terms" className="hover:text-white">Terms of use</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
