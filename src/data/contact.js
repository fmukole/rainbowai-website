// CONTACT AND ENQUIRY FORM SETTINGS
import { services } from './services.js'
import { courses } from './courses.js'
import { solutions } from './solutions.js'

// Where form submissions go.
//   ''  (empty)  Netlify Forms: works automatically once the site is deployed on Netlify.
//                Set up email notifications in Netlify > Forms > Form notifications.
//   a URL        any form service that accepts a POST (e.g. a Formspree endpoint).
// Never put secret API keys here: this file is public.
export const formEndpoint = ''

export const enquiryTypes = [
  {
    id: 'consultation',
    label: 'AI consultation',
    heading: 'Book an AI consultation',
    intro: 'Tell us about your organisation and what you would like to achieve. We will arrange a conversation to explore where AI could help.',
    submit: 'Request my consultation',
  },
  {
    id: 'training',
    label: 'Training',
    heading: 'Enquire about training',
    intro: 'Tell us who needs training and what they do. We will suggest a programme and format.',
    submit: 'Send training enquiry',
  },
  {
    id: 'proposal',
    label: 'Project proposal',
    heading: 'Request a proposal',
    intro: 'Describe the problem or project. The more context you share, the more useful our response will be.',
    submit: 'Request a proposal',
  },
  {
    id: 'general',
    label: 'General enquiry',
    heading: 'Send us a message',
    intro: 'Questions, partnerships, media or anything else.',
    submit: 'Send message',
  },
]

export const organisationTypes = [
  'Individual or professional', 'Small business or entrepreneur', 'SME or growing business', 'Corporate or enterprise',
  'Manufacturing or industrial', 'Government or public institution', 'Healthcare', 'Education',
  'NGO, NPO or development agency', 'Legal, financial or professional services', 'Other',
]

export const interestOptions = [...services.map((s) => ({ value: s.slug, label: s.title })), { value: 'not-sure', label: 'Not sure yet' }]
export const courseOptions = [...courses.map((c) => ({ value: c.slug, label: c.title })), { value: 'custom', label: 'A customised programme' }]
export const solutionOptions = solutions.map((s) => ({ value: s.slug, label: s.name }))
export const formatOptions = ['In person', 'Live online', 'Not sure yet']
export const timelineOptions = ['As soon as possible', 'Within 1 to 3 months', 'Within 3 to 6 months', 'Just exploring for now']
export const contactMethods = ['Email', 'Phone', 'WhatsApp']

export const nextSteps = [
  { title: 'We read your enquiry', text: 'A member of our team reviews it personally.' },
  { title: 'We get in touch', text: 'By your preferred method, to ask any questions and arrange a conversation.' },
  { title: 'You get a clear next step', text: 'Advice, a training outline or a written proposal, depending on what you need.' },
]
