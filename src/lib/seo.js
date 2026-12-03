import { site } from '../data/site.js'

export function breadcrumbLd(crumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      ...(c.to && { item: `${site.url}${c.to === '/' ? '/' : c.to}` }),
    })),
  }
}

export function faqLd(faqs = []) {
  if (!faqs.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
}

export function serviceLd({ title, summary, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title,
    description: summary,
    url: `${site.url}${path}`,
    areaServed: ['ZA', 'Worldwide'],
    provider: { '@type': 'Organization', name: site.name, url: site.url },
  }
}

// Business with a real street address (from data/site.js).
export function localBusinessLd() {
  if (!site.address) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: site.name,
    url: site.url,
    slogan: site.tagline,
    ...(site.email && { email: site.email }),
    ...(site.phone && { telephone: site.phone }),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: ['ZA', 'Worldwide'],
  }
}
