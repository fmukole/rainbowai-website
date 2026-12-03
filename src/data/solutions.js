// AI SOLUTIONS, PRODUCTS, DEMOS AND DOWNLOADS
// Shown on Home, on /solutions (with filters) and on related service and industry pages.
// To add one, copy an object and edit it.
//
//   status     'concept'   an example of what we can build (not an existing product)
//              'prototype' built and being tested
//              'demo'      a demonstration visitors can try (set demoUrl)
//              'live'      a product in use (set productUrl if it has its own site)
//   type       'assistant' | 'tool' | 'dashboard' | 'download' | 'course'
//   services, industries   tags that decide which pages also show this item
//   mockup     illustration shown on the card: 'chat' | 'dashboard' | 'workflow' | 'agent' | 'document'
//   demoUrl, productUrl, downloadUrl   optional links; buttons appear automatically when set
//
// Only mark something 'prototype', 'demo' or 'live' when it really exists.

export const solutions = [
  {
    slug: 'knowledge-assistant',
    mockup: 'chat',
    name: 'Organisational knowledge assistant',
    status: 'concept',
    type: 'assistant',
    description: 'An assistant that answers staff questions from your own policies, manuals and procedures.',
    problem: 'Staff waste time searching documents or asking the same colleagues the same questions.',
    features: ['Answers with links to the source document', 'Access rules per team', 'Works in web chat or Teams'],
    users: 'HR, operations and front-line teams',
    services: ['ai-implementation', 'ai-tools-development'],
    industries: ['government-public-sector', 'business-industry', 'healthcare-education', 'professional-financial-services'],
  },
  {
    slug: 'report-drafting',
    mockup: 'agent',
    name: 'Proposal and report drafting assistant',
    status: 'concept',
    type: 'assistant',
    description: 'Turns programme data, notes and templates into first drafts of donor reports and proposals.',
    problem: 'Reporting cycles take staff away from programme work for days at a time.',
    features: ['Uses your templates and tone', 'Pulls figures from your spreadsheets', 'Human review before anything is sent'],
    users: 'NGOs, NPOs and development agencies',
    services: ['ai-automation-agents', 'ai-tools-development'],
    industries: ['non-profit-development'],
  },
  {
    slug: 'document-intake',
    mockup: 'document',
    name: 'Document intake and extraction tool',
    status: 'concept',
    type: 'tool',
    description: 'Reads incoming forms, invoices and applications and captures the key fields for you.',
    problem: 'Manual capture is slow, error-prone and builds backlogs.',
    features: ['Handles scans and PDFs', 'Flags low-confidence fields for checking', 'Exports to your existing system'],
    users: 'Government offices, finance teams and professional firms',
    services: ['ai-implementation', 'ai-automation-agents', 'ai-tools-development'],
    industries: ['government-public-sector', 'professional-financial-services', 'business-industry'],
  },
  {
    slug: 'enquiry-assistant',
    mockup: 'chat',
    name: 'Customer enquiry assistant',
    status: 'concept',
    type: 'assistant',
    description: 'Answers common customer questions on your website or WhatsApp, and hands over to a person when needed.',
    problem: 'Customers wait for simple answers, and staff repeat the same replies all day.',
    features: ['Trained on your FAQs and price lists', 'Clear hand-over to staff', 'Multilingual replies'],
    users: 'Retailers, tourism operators and service businesses',
    services: ['ai-implementation', 'ai-automation-agents'],
    industries: ['business-industry', 'healthcare-education'],
  },
  {
    slug: 'operations-dashboard',
    mockup: 'dashboard',
    name: 'Plain-language operations dashboard',
    status: 'concept',
    type: 'dashboard',
    description: 'A dashboard that summarises what changed this week and answers questions about your data in plain language.',
    problem: 'Managers have data but no time to analyse it before decisions are due.',
    features: ['Weekly AI-written summaries', 'Ask questions in plain English', 'Alerts for unusual changes'],
    users: 'Operations, production and programme managers',
    services: ['ai-tools-development', 'ai-implementation'],
    industries: ['business-industry', 'government-public-sector', 'non-profit-development'],
  },
  {
    slug: 'invoice-generator',
    mockup: 'document',
    name: 'AI invoice generator',
    status: 'concept',
    type: 'tool',
    description: 'Creates accurate, branded invoices and quotes from a short description, a job card or a WhatsApp message.',
    problem: 'Small teams lose evenings to invoicing, and late or incorrect invoices delay payment.',
    features: ['Line items, VAT and totals worked out for you', 'Your logo, banking details and terms on every invoice', 'Payment reminders drafted automatically for your approval'],
    users: 'Small businesses, freelancers and trades',
    services: ['ai-tools-development', 'ai-automation-agents'],
    industries: ['business-industry', 'professional-financial-services'],
  },
  {
    slug: 'customer-service-assistant',
    mockup: 'chat',
    name: 'AI customer service assistant',
    status: 'concept',
    type: 'assistant',
    description: 'Supports your service team: sorts incoming messages and complaints, drafts replies and tracks every case until it is resolved.',
    problem: 'Service teams juggle email, WhatsApp and phone messages, and urgent cases get lost in the queue.',
    features: ['Sorts and prioritises messages from every channel', 'Drafts replies for an agent to check and send', 'Flags unhappy customers and urgent cases'],
    users: 'Customer service teams, call centres and front desks',
    services: ['ai-implementation', 'ai-automation-agents'],
    industries: ['business-industry', 'government-public-sector', 'healthcare-education', 'professional-financial-services'],
  },
]

export const statusLabels = {
  concept: 'Concept',
  prototype: 'Prototype',
  demo: 'Demo available',
  live: 'Live product',
}

export const typeLabels = {
  assistant: 'AI assistant',
  tool: 'AI tool',
  dashboard: 'Dashboard',
  download: 'Download',
  course: 'Online course',
}
