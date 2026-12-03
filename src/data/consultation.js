// CONSULTING PAGE (/consulting): the consulting service (consultingService in
// services.js) combined with this consultation framework for every sector
// Structure follows the owner's "NPO CONSULTANCY" document, broadened to all industries:
// Mission, Life Cycle, Guidelines, Strategy (Blueprint, Trinity, Audits, Data),
// Impact (the Core Four departments), Safety, Skills, Tools, Specialised sectors.

export { consultationSections } from './consultationNav.js'

export const consultation = {
  // Photo shown beside each section heading. fit: 'contain' keeps graphics uncropped.
  photos: {
    'life-cycle': { name: 'lifecycle-team', alt: 'Colleagues working together around computers and laptops in a bright office' },
    safety: { name: 'impact-stop-sign', alt: 'A pink diamond road sign reading Be prepared to stop', fit: 'contain' },
    skills: { name: 'safety-classroom', alt: 'Learners in blue uniforms working at computers in a classroom' },
  },

  seo: {
    title: 'AI Consulting, Strategy & Adoption Framework',
    description:
      'AI consulting in South Africa: readiness assessments, strategy and roadmaps, a 90-day adoption blueprint and AI governance for every sector.',
  },
  hero: {
    label: 'Consulting',
    title: 'Your AI owner’s manual for real results',
    intro:
      'Strategy, readiness and a structured adoption framework for businesses, public institutions, healthcare and education providers and non-profits: from first experiments with AI to a responsible, organisation-wide approach that delivers measurable value.',
  },

  mission: {
    heading: 'AI as a strategic enabler for your organisation',
    intro:
      'Think of AI as a multi-tool for your organisation: not a replacement for people, but a way to give every team more time, better information and greater reach.',
    points: [
      { icon: 'target', tone: 'purple', title: 'Amplify results', text: 'Spend fewer hours on routine work and more on customers, citizens, patients or learners.' },
      { icon: 'users', tone: 'teal', title: 'Strengthen your team', text: 'Help staff work faster, decide better and use new tools with confidence.' },
      { icon: 'chat', tone: 'orange', title: 'Serve people better', text: 'Respond faster, in more languages and on the channels people already use.' },
    ],
  },

  // The four stages of AI adoption.
  lifeCycle: {
    heading: 'The AI adoption life cycle',
    intro: 'Most organisations move through four stages. Knowing where you are tells you what to do next.',
    stages: [
      {
        name: 'Individual use',
        tone: 'purple',
        icon: 'idea',
        text: 'A few staff experiment with AI tools on their own, without shared rules.',
        next: 'Agree basic rules for safe use and give everyone a practical introduction.',
      },
      {
        name: 'Organisational adoption',
        tone: 'blue',
        icon: 'users',
        text: 'AI is used across teams, with approved tools and an acceptable use policy.',
        next: 'Pick the departments with the most repetitive work and measure time saved.',
      },
      {
        name: 'Strategic implementation',
        tone: 'teal',
        icon: 'route',
        text: 'AI is part of your strategy, built into key workflows with clear owners and measures.',
        next: 'Connect AI to your data and systems, and review governance regularly.',
      },
      {
        name: 'Proprietary solutions',
        tone: 'orange',
        icon: 'rocket',
        text: 'You build your own AI tools, such as an assistant trained on your organisation’s knowledge.',
        next: 'Invest in data quality, security and ongoing evaluation of your tools.',
      },
    ],
    // Self-assessment: each answer scores 1 to 4 (matching the stages above).
    quiz: [
      {
        q: 'How does your team use AI tools today?',
        options: ['Only a few people, on their own', 'Many staff use approved tools', 'AI is built into some of our workflows', 'We run AI tools we built ourselves'],
      },
      {
        q: 'Do you have a policy on how staff may use AI?',
        options: ['No policy yet', 'A basic acceptable use policy', 'A policy linked to our strategy and risks', 'Full governance with regular reviews'],
      },
      {
        q: 'How is your organisational data stored?',
        options: ['Scattered across inboxes and personal drives', 'Mostly in shared folders', 'Organised and searchable', 'Structured and connected to our tools'],
      },
      {
        q: 'Who leads AI in your organisation?',
        options: ['Nobody yet', 'An interested staff member', 'A named owner with leadership support', 'A dedicated team or partner'],
      },
    ],
  },

  guidelines: {
    heading: '10 critical guidelines for responsible adoption',
    items: [
      { title: 'Keep a human in the loop', text: 'People review AI output and make every decision that affects others.' },
      { title: 'Start with your goals', text: 'Choose uses that clearly serve your strategy, not technology for its own sake.' },
      { title: 'Protect personal data', text: 'Never put customer, staff or citizen information into unapproved tools.' },
      { title: 'Write it down', text: 'Have a simple acceptable use policy that every staff member knows.' },
      { title: 'Check every fact', text: 'AI can be confidently wrong. Verify figures, quotes and claims.' },
      { title: 'Be transparent', text: 'Tell customers, partners and the public how you use AI when it matters to them.' },
      { title: 'Watch for bias', text: 'Look for unfair or exclusionary effects, especially on vulnerable groups.' },
      { title: 'Start small', text: 'Pilot in one area, measure the result, then expand.' },
      { title: 'Invest in skills', text: 'Training matters more than tools. Bring everyone along.' },
      { title: 'Review regularly', text: 'AI changes quickly. Revisit tools, rules and risks at least once a year.' },
    ],
  },

  strategy: {
    heading: 'Our consultancy framework',
    blueprint: {
      title: 'The 90-day success blueprint',
      intro: 'A structured, week-by-week package that moves your organisation from curiosity to implementation.',
      phases: [
        { weeks: 'Weeks 1–2', title: 'Discover', text: 'Interviews, life cycle assessment and a capabilities and tech audit.', tone: 'purple' },
        { weeks: 'Weeks 3–4', title: 'Prepare', text: 'Mindset and skills workshops, and a first acceptable use policy.', tone: 'blue' },
        { weeks: 'Weeks 5–8', title: 'Pilot', text: 'One focused pilot in the department with the clearest opportunity.', tone: 'teal' },
        { weeks: 'Weeks 9–10', title: 'Measure', text: 'Review time saved, quality and staff feedback, and refine the approach.', tone: 'orange' },
        { weeks: 'Weeks 11–12', title: 'Plan to scale', text: 'A roadmap for the next stage, with owners, budget and governance.', tone: 'pink' },
      ],
    },
    trinity: {
      title: 'The trinity strategy',
      intro: 'Workshops that build three things every organisation needs to succeed with AI.',
      items: [
        { title: 'Mindset', icon: 'brain', tone: 'purple', text: 'Flexibility and curiosity: seeing AI as a partner that changes how work gets done.' },
        { title: 'Skill set', icon: 'wrench', tone: 'teal', text: 'Problem-solving, critical thinking and empathy: the human skills that make AI useful.' },
        { title: 'Tool set', icon: 'layers', tone: 'orange', text: 'Intentional technology choices that fit your budget, data and goals.' },
      ],
    },
    audits: {
      title: 'Capabilities and tech audits',
      text: 'Before you integrate AI, we help you take stock of what you already have.',
      items: ['Staff skills and confidence with AI', 'Data readiness: what you hold, where, and in what state', 'Your current technology stack and licences', 'Policies, risks and compliance obligations'],
    },
    data: {
      title: 'Data resurrection',
      text: 'Years of reports, proposals, procedures and lessons learned often sit in forgotten folders. We help turn these “data graves” into a searchable “data lake” that preserves institutional memory.',
      from: ['Documents in personal drives', 'Reports in email attachments', 'Knowledge that leaves with staff'],
      to: ['One organised, searchable library', 'Answers with links to the source', 'Memory that stays with the organisation'],
    },
  },

  // The Core Four departments
  impact: {
    heading: 'Solutions by department: the Core Four',
    intro: 'Practical AI applications for the four areas where most organisations spend their time.',
    departments: [
      {
        name: 'Growth',
        full: 'Sales, marketing and communication',
        icon: 'megaphone',
        tone: 'purple',
        items: [
          { title: 'Audience insight', text: 'Understand customers, citizens or donors and tailor messages to each group.' },
          { title: 'Content creation', text: 'Graphics, articles, videos and campaigns produced more efficiently.' },
          { title: 'Proposals and tenders', text: 'AI-assisted first drafts of proposals, bids and grant applications, refined by your team.' },
        ],
      },
      {
        name: 'Service',
        full: 'Customer and public service',
        icon: 'chat',
        tone: 'orange',
        items: [
          { title: 'Assistants and chatbots', text: 'Answer common questions on your website or WhatsApp, with a hand-over to staff.' },
          { title: 'Listening and sentiment', text: 'Understand what people are saying about your services and what they need.' },
          { title: 'Faster responses', text: 'Triage, route and draft replies to enquiries and complaints.' },
        ],
      },
      {
        name: 'Operations',
        full: 'Operations, programmes and delivery',
        icon: 'chart',
        tone: 'teal',
        items: [
          { title: 'Planning and dashboards', text: 'Turn operational data into clear, regularly updated performance views.' },
          { title: 'Process automation', text: 'Automate reporting, scheduling and handovers between teams.' },
          { title: 'Knowledge assistants', text: 'Help staff find procedures and answers instantly.' },
        ],
      },
      {
        name: 'Back-office',
        full: 'Finance, HR and administration',
        icon: 'building',
        tone: 'blue',
        items: [
          { title: 'Human resources', text: 'Streamlined recruitment and onboarding that supports diversity and inclusion.' },
          { title: 'Finance and bookkeeping', text: 'Automated expense tracking, reconciliations and compliance reminders.' },
          { title: 'Board and management support', text: 'Board packs, minutes and action tracking prepared faster.' },
        ],
      },
    ],
  },

  safety: {
    heading: 'Policy, protection and ethics',
    intro: 'Responsible AI is what keeps the trust of your customers, partners, staff and the public.',
    pillars: [
      { title: 'Policy', sub: 'Balanced governance', icon: 'checklist', text: 'Acceptable use policies that give enough security without stifling useful innovation: not too strict, not too loose.' },
      { title: 'Privacy', sub: 'Data protection and ethics', icon: 'lock', text: 'Strategies for fair, inclusive AI use that complies with POPIA and, where it applies, the GDPR.' },
      { title: 'Security', sub: 'Cybersecurity defence', icon: 'shield', text: 'Protection against AI-enabled phishing, impersonation and data breaches, including staff awareness.' },
    ],
  },

  skills: {
    heading: 'Learning centre: AI skills for your team',
    prompting: {
      title: 'Prompting: the art of speaking to AI',
      text: 'Clear instructions get better results. We teach structured approaches such as the “sandwich” method:',
      layers: [
        { label: 'Top', text: 'Who the AI should act as, and the context it needs', tone: 'purple' },
        { label: 'Filling', text: 'Your material: notes, data or a draft to work with', tone: 'teal' },
        { label: 'Bottom', text: 'Exactly what you want back: format, length, tone and checks', tone: 'orange' },
      ],
    },
    cards: [
      { title: 'Prompt library', icon: 'book', text: 'A growing collection of tested templates for reports, proposals, customer replies and internal communication, shared with clients.' },
      { title: 'Staff and leadership training', icon: 'graduation', text: 'Courses for staff, managers and boards in every sector.', link: { label: 'See training courses', to: '/services/ai-training' } },
      { title: 'Case studies', icon: 'search', text: 'Real examples of AI in organisations like yours, published as projects are completed.', link: { label: 'Browse insights', to: '/insights' } },
    ],
  },

  tools: {
    heading: 'Resources and tools',
    vendors: {
      title: 'Vendor selection framework',
      text: 'Questions we help you ask before choosing any AI tool or partner:',
      items: [
        'Does it solve a real problem in our work?',
        'What happens to our data, and is it used to train models?',
        'Does it meet POPIA and our sector’s requirements?',
        'What is the total cost, including licences and support?',
        'Can our staff use it without specialist skills?',
        'Can we export our data and leave if needed?',
      ],
    },
    directory: {
      title: 'Tool directory',
      text: 'Examples of widely used tool types. These are not endorsements: we help you choose what fits your needs and budget.',
      groups: [
        { type: 'AI assistants', examples: 'ChatGPT, Claude, Gemini, Microsoft Copilot' },
        { type: 'Design and content', examples: 'Canva, video and audio editing tools' },
        { type: 'Customer management', examples: 'Salesforce and other CRM platforms' },
        { type: 'Workflow automation', examples: 'Zapier, Make, Power Automate' },
      ],
    },
  },

  missions: {
    heading: 'Tailored for your sector',
    items: [
      { title: 'Business and industry', icon: 'factory', tone: 'blue', text: 'SMEs, corporates and industrial operations improving efficiency, service and decision-making.', to: '/industries/business-industry' },
      { title: 'Government and public sector', icon: 'landmark', tone: 'purple', text: 'Departments and public bodies improving service delivery with accountability built in.', to: '/industries/government-public-sector' },
      { title: 'Healthcare and wellness', icon: 'health', tone: 'teal', text: 'Hospitals, clinics, wellness and education providers reducing administration while protecting people’s data.', to: '/industries/healthcare-education' },
      { title: 'Non-profit and development', icon: 'hand-heart', tone: 'pink', text: 'NGOs, foundations and social enterprises doing more for their communities.', to: '/industries/non-profit-development' },
      { title: 'Professional and financial services', icon: 'briefcase', tone: 'orange', text: 'Firms working faster on documents and research while protecting confidentiality.', to: '/industries/professional-financial-services' },
    ],
  },

  cta: {
    heading: 'Start your AI journey with a consultation',
    text: 'Tell us about your organisation and where you are in the AI life cycle. We will suggest the right first step.',
  },
}
