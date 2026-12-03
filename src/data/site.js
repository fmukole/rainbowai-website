// GLOBAL BUSINESS DETAILS
// Empty strings are placeholders. Wherever a value is empty the site shows
// "To be confirmed" (or hides the item), so fill these in before launch.
import { services } from './services.js'
import { industries } from './industries.js'

export const site = {
  name: 'RAINBOWAI',
  tagline: 'Making AI Work for Everyone',
  promise:
    'We help people and organisations move from understanding AI to putting it to practical work.',
  // PLACEHOLDER domain: replace with the real domain before launch (robots.txt and sitemap update automatically on build).
  url: process.env.SITE_URL || 'https://www.rainbowai.co.za', // set SITE_URL when hosting elsewhere
  email: 'info@rainbowai.co.za',
  phone: '+27 78 668 9387', // shown as written; links use the digits
  whatsapp: '27786689387', // international format, digits only (078 668 9387)
  location: '6 Spin Street, Garden, Cape Town, 8000',
  address: { street: '6 Spin Street', area: 'Garden', city: 'Cape Town', postalCode: '8000', country: 'ZA' },
  // Search text used for the Google Map on the Contact page and the directions link.
  mapQuery: '6 Spin Street, Cape Town, 8000, South Africa',
  hours: 'Open by appointment',
  socials: [], // { label: 'LinkedIn', href: 'https://...' }

  // Set when an online learning platform exists: adds "Learn online" to the menu and training page.
  learningPlatformUrl: '',

  // Shows clearly marked "to be added" boxes (team, credentials, case studies) while content is
  // being gathered. Set to false before launch to hide them.
  showPlaceholders: true,
}

export const primaryCta = { label: 'Book an AI consultation', to: '/contact?type=consultation' }

// Main navigation. Items with `children` open as a mega menu (icon, title and
// description per page, plus a `feature` panel). Services and
// Industries menus are built from their data files, so new pages appear automatically.
export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  {
    label: 'Services',
    to: '/services',
    overview: 'All services',
    feature: { title: 'Not sure where to start?', text: 'Book a consultation and we will suggest the right first step for your organisation.', to: '/contact?type=consultation', label: 'Book a consultation' },
    children: services.map((s) => ({ label: s.title, to: `/services/${s.slug}`, icon: s.icon, tone: s.tone, desc: s.menu || s.short })),
  },
  {
    label: 'Industries',
    to: '/industries',
    overview: 'All industries',
    feature: { title: 'AI that fits your sector', text: 'Practical applications, safeguards and training for each industry we serve.', to: '/industries', label: 'Explore industries' },
    children: industries.map((i) => ({ label: i.title, to: `/industries/${i.slug}`, icon: i.icon, tone: i.tone, desc: i.menu || i.who })),
  },
  { label: 'Consulting', to: '/consulting' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Insights', to: '/insights' },
  ...(site.learningPlatformUrl ? [{ label: 'Learn online', href: site.learningPlatformUrl }] : []),
  { label: 'Contact', to: '/contact' },
]

export const whatsappHref = (text = 'Hello RAINBOWAI, I would like to talk about AI for my organisation.') =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : ''
