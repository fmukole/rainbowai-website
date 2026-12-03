import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import SignalHero from '../components/heroes/SignalHero.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import { WhatsAppIcon } from '../components/WhatsAppFloat.jsx'
import { enquiryTypes, nextSteps } from '../data/contact.js'
import { industries } from '../data/industries.js'
import { site, whatsappHref } from '../data/site.js'
import { breadcrumbLd } from '../lib/seo.js'
import GoogleMap, { directionsHref } from '../components/GoogleMap.jsx'
import Icon from '../components/Icon.jsx'
import { localBusinessLd } from '../lib/seo.js'

function Detail({ label, value, href, external }) {
  return (
    <div className="border-t border-line py-4">
      <dt className="text-sm text-ink/70">{label}</dt>
      <dd className="mt-1">
        {value ? (
          href ? <a href={href} className="font-medium text-navy hover:text-purple" {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>{value}</a> : <span className="font-medium text-navy">{value}</span>
        ) : (
          <span className="italic text-ink/70">To be confirmed</span>
        )}
      </dd>
    </div>
  )
}

export function Component() {
  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Contact' }]
  const [params, setParams] = useSearchParams()
  // Read the query string after hydration so the pre-rendered HTML matches.
  const [state, setState] = useState({ type: 'consultation', prefill: {} })
  useEffect(() => {
    const t = params.get('type')
    const industry = params.get('industry') || ''
    setState({
      type: enquiryTypes.some((e) => e.id === t) ? t : 'consultation',
      prefill: {
        course: params.get('course') || '',
        solution: params.get('solution') || '',
        industry,
        industryTitle: industries.find((i) => i.slug === industry)?.title || '',
      },
    })
  }, [params])

  const wa = whatsappHref()
  const contactLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Contact ${site.name}`,
    url: `${site.url}/contact`,
    about: { '@type': 'Organization', name: site.name, url: site.url, ...(site.email && { email: site.email }), ...(site.phone && { telephone: site.phone }) },
  }

  return (
    <>
      <Seo
        title="Contact Us & Book an AI Consultation"
        description="Contact RAINBOWAI to book an AI consultation, enquire about corporate AI training or request a proposal for an AI project. Based in South Africa, working worldwide."
        path="/contact"
        jsonLd={[contactLd, localBusinessLd(), breadcrumbLd(crumbs)]}
      />
      <SignalHero
        label="Contact & consultation"
        title="Let’s talk about AI for your organisation"
        intro="Book a consultation, ask about training or request a proposal. Choose the option that fits and tell us a little about what you need."
        crumbs={crumbs}
        highlight="AI"
        channels={[
          wa && { label: 'WhatsApp', value: site.phone, href: wa, external: true, icon: 'whatsapp', bg: 'bg-[#25D366]', action: 'Start a chat' },
          site.phone && { label: 'Call us', value: site.phone, href: `tel:${site.phone.replace(/[^\d+]/g, '')}`, icon: 'phone', bg: 'bg-blue', action: 'Call now' },
          site.email && { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: 'mail', bg: 'bg-purple', action: 'Write to us' },
          { label: 'Enquiry form', value: 'Consultation, training or proposal', href: '#enquiry', icon: 'checklist', bg: 'bg-orange', action: 'Fill in the form' },
        ].filter(Boolean)}
      />

      <section className="section bg-lavender" aria-label="Enquiry form and contact details">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div id="enquiry" className="scroll-mt-24 lg:col-span-8">
            <EnquiryForm
              initialType={state.type}
              prefill={state.prefill}
              onTypeChange={(id) => setParams((p) => { p.set('type', id); return p }, { replace: true, preventScrollReset: true })}
            />
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="rounded-card bg-navy p-7 text-white">
              <h2 className="flex items-center gap-3 text-xl font-medium">
                <WhatsAppIcon className="h-6 w-6 text-[#25D366]" /> WhatsApp
              </h2>
              <p className="mt-2 text-white/75">Prefer to chat? Send us a message on WhatsApp.</p>
              {wa ? (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn mt-5 w-full bg-[#25D366] text-night hover:bg-[#1fbd5a]">
                  Chat on WhatsApp
                </a>
              ) : (
                <p className="mt-5 rounded-xl border border-dashed border-white/30 p-4 text-sm italic text-white/70">WhatsApp number to be confirmed</p>
              )}
            </div>

            <div className="rounded-card bg-white p-7 shadow-card">
              <h2 className="text-xl font-medium text-navy">Contact details</h2>
              <dl className="mt-4">
                <Detail label="Email" value={site.email} href={`mailto:${site.email}`} />
                <Detail label="Telephone" value={site.phone} href={`tel:${site.phone.replace(/\s/g, '')}`} />
                <Detail label="Location" value={site.location || ''} />
                <Detail label="Office hours" value={site.hours} />
              </dl>
              <p className="mt-2 text-sm text-ink/70">We work with clients across South Africa and internationally, in person and online.</p>
            </div>

            <div className="rounded-card bg-white p-7 shadow-card">
              <h2 className="text-xl font-medium text-navy">What happens next</h2>
              <ol className="mt-5 space-y-5">
                {nextSteps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple/10 font-display font-medium text-purple">{i + 1}</span>
                    <div>
                      <h3 className="font-medium text-navy">{s.title}</h3>
                      <p className="mt-1 text-sm text-ink/70">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>

      <section id="visit" className="section scroll-mt-20 bg-white" aria-labelledby="visit-title">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col rounded-card bg-navy p-7 text-white sm:p-9 lg:col-span-4">
            <p className="eyebrow text-white/90">Visit us</p>
            <h2 id="visit-title" className="mt-4 text-3xl font-medium">Our Cape Town office</h2>
            <ul className="mt-6 space-y-5">
              <li className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-soft"><Icon name="pin" className="h-5 w-5" /></span>
                <div><p className="text-sm text-white/70">Address</p><p className="mt-0.5 font-medium">{site.address.street}<br />{site.address.area}, {site.address.city}, {site.address.postalCode}</p></div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-soft"><Icon name="clock" className="h-5 w-5" /></span>
                <div><p className="text-sm text-white/70">Opening hours</p><p className="mt-0.5 font-medium">{site.hours}</p><p className="mt-1 text-sm text-white/70">Please book before visiting so we can make sure the right person is available.</p></div>
              </li>
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <a href="#enquiry" className="btn btn-primary">Book an appointment</a>
              <a href={directionsHref()} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">Get directions</a>
            </div>
          </div>
          <div className="overflow-hidden rounded-card shadow-card ring-1 ring-line lg:col-span-8">
            <GoogleMap className="lg:min-h-[440px]" />
          </div>
        </div>
      </section>
    </>
  )
}
