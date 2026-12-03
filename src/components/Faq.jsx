import SectionHeader from './SectionHeader.jsx'

// Native <details> accordion: works without JavaScript and with the keyboard.
export default function Faq({ faqs = [], title = 'Common questions', id = 'faq-title' }) {
  if (!faqs.length) return null
  return (
    <section className="section bg-lavender" aria-labelledby={id}>
      <div className="container-site grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeader id={id} label="FAQ" title={title} />
        </div>
        <div className="space-y-3 lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl bg-white px-5 py-1 shadow-card open:shadow-lift">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-6 py-3 text-lg font-medium text-navy [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-tint text-purple transition-transform group-open:rotate-45 group-open:bg-purple group-open:text-white">
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5"><path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                </span>
              </summary>
              <p className="max-w-3xl pb-5 pr-12 text-ink/75">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
