import Seo from '../components/Seo.jsx'
import Hero from '../sections/Hero.jsx'
import AIToolsMarquee from '../sections/AIToolsMarquee.jsx'
import Testimonials from '../sections/Testimonials.jsx'
import Opportunity from '../sections/Opportunity.jsx'
import ServicesBento from '../sections/ServicesBento.jsx'
import Industries from '../sections/Industries.jsx'
import AIShowcase from '../sections/AIShowcase.jsx'
import Journey from '../sections/Journey.jsx'
import Solutions from '../sections/Solutions.jsx'
import WhyUs from '../sections/WhyUs.jsx'
import Insights from '../sections/Insights.jsx'
import FinalCta from '../sections/FinalCta.jsx'
import { site } from '../data/site.js'
import { localBusinessLd } from '../lib/seo.js'

const orgLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  slogan: site.tagline,
  url: site.url,
  description:
    'RAINBOWAI is a full-service AI agency in South Africa offering AI training, consulting, implementation, automation and custom AI development.',
  areaServed: ['ZA', 'Worldwide'],
  ...(site.email && { email: site.email }),
  ...(site.phone && { telephone: site.phone }),
}

export default function Home() {
  return (
    <>
      <Seo
        path="/"
        description="RAINBOWAI is an AI agency in South Africa. We offer AI training, AI consulting, implementation, automation, AI agents and custom AI tools for organisations of every size."
        jsonLd={[orgLd, localBusinessLd()].filter(Boolean)}
      />
      <Hero />
      <AIToolsMarquee />
      <Opportunity />
      <ServicesBento />
      <AIShowcase />
      <Industries />
      <Journey />
      <Solutions />
      <WhyUs />
      <Testimonials />
      <Insights />
      <FinalCta />
    </>
  )
}
