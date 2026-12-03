// INDUSTRIES
// Each object becomes a page at /industries/<slug>, a menu item and a sitemap
// entry. To add an industry page, copy one object and edit it.
//
// Fields:
//   who, uses           short versions used on Home
//   image               a name from scripts/images.mjs
//   intro               first paragraph
//   challenges          pressures the sector faces
//   icon, tone          menu/card icon (components/Icon.jsx) and accent colour (lib/tones.js)
//   sectors             optional sub-sectors, each with its own applications (and optional image + imageAlt)
//   applications        optional list of practical AI applications (used when there are no sub-sectors)
//   notice              optional highlighted statement (e.g. AI supports professionals, never replaces them)
//   responsible         safeguards specific to this sector
//   services            recommended services: { slug, why }
//   faqs, cta

export const industries = [
  {
    slug: 'business-industry',
    menu: 'SMEs, manufacturing, mining, retail',
    icon: 'factory',
    tone: 'blue',
    title: 'Business & Industry',
    who: 'SMEs, enterprises, manufacturing, agriculture, mining, retail, construction, transport and logistics',
    uses: [
      'Answer customer and supplier queries faster, in more than one language',
      'Turn maintenance logs, quotes and reports into drafts in minutes',
      'Spot patterns in sales, stock and production data',
    ],
    image: { name: 'business-desk', alt: 'Hands holding a phone above a desk with a laptop showing charts, a calculator, a newspaper and coffee' },
    seo: {
      title: 'AI for Business, Manufacturing & Industry',
      description:
        'AI solutions for SMEs, enterprises, manufacturing, agriculture, mining, retail, construction and logistics in South Africa: automation, reporting and data insight.',
    },
    intro:
      'From a five-person family business to a large manufacturer, every organisation has work that is repetitive, slow or hard to see clearly. We help businesses and industrial operations use AI where it pays off: in customer service, administration, planning, quality and reporting.',
    challenges: [
      { title: 'Rising costs and thin margins', text: 'Every hour of manual admin is an hour not spent on customers or production.' },
      { title: 'Skills shortages', text: 'Experienced staff spend time on routine tasks that could be supported or automated.' },
      { title: 'Data that nobody has time to read', text: 'Sales, stock, machine and safety data exist, but insights arrive too late.' },
      { title: 'Customers who expect fast answers', text: 'Enquiries arrive on WhatsApp, email and phone at all hours.' },
    ],
    sectors: [
      { name: 'Small and medium businesses', icon: 'store', applications: ['Draft quotes, proposals and marketing content in minutes', 'Answer common customer questions on WhatsApp or your website', 'Automate invoicing reminders, bookings and follow-ups'] },
      { name: 'Corporates and enterprises', icon: 'building', applications: ['Internal knowledge assistants for policies and procedures', 'Automated reporting across departments', 'Staff AI training and governance at scale'] },
      { name: 'Manufacturing', icon: 'factory', image: 'engineers-tablet', imageAlt: 'Three engineers in hard hats and overalls checking a tablet in a factory', applications: ['Summarise maintenance logs to anticipate equipment problems', 'Support quality checks and non-conformance reports', 'Generate work instructions and training material from existing documents'] },
      { name: 'Agriculture', icon: 'leaf', image: 'farmer-field', imageAlt: 'A farmer crouching to inspect young plants in a dry field', applications: ['Turn weather, yield and input data into clear weekly summaries', 'Answer farmworker and supplier questions in local languages', 'Simplify compliance and certification paperwork'] },
      { name: 'Mining', icon: 'pickaxe', image: 'mine-tunnel', imageAlt: 'A miner in a hard hat and reflective vest walking through an underground tunnel', applications: ['Search safety procedures and incident history in plain language', 'Draft shift reports and incident summaries for review', 'Analyse equipment and production data for trends'] },
      { name: 'Retail and tourism', icon: 'store', image: 'shopkeeper', imageAlt: 'A smiling shopkeeper standing among packed shelves in a small store', applications: ['Product descriptions, promotions and multilingual customer replies', 'Stock and sales insights without complex spreadsheets', 'Booking enquiries handled around the clock'] },
      { name: 'Construction', icon: 'hardhat', image: 'construction-tablet', imageAlt: 'A construction worker in a hard hat and safety vest using a tablet on site', applications: ['Extract key terms and dates from tenders and contracts', 'Turn site notes and photos into structured progress reports', 'Track variations, snags and documentation more easily'] },
      { name: 'Transport and logistics', icon: 'truck', image: 'truck-highway', imageAlt: 'A cargo truck driving along a highway', applications: ['Automate delivery updates and customer notifications', 'Process waybills, invoices and proof-of-delivery documents', 'Summarise route, fuel and fleet data for managers'] },
    ],
    responsible: {
      heading: 'Safeguards for business use',
      points: [
        'Customer and employee data handled in line with POPIA',
        'Clear rules on which tools staff may use, and for what',
        'Human review of anything sent to customers or affecting safety',
        'Start small, measure results, then scale',
      ],
    },
    services: [
      { slug: 'ai-training', why: 'Give your team practical skills and safe habits.' },
      { slug: 'ai-automation-agents', why: 'Remove repetitive admin from quoting to invoicing.' },
      { slug: 'ai-tools-development', why: 'Build a tool around a process unique to your business.' },
    ],
    faqs: [
      { q: 'Is AI affordable for a small business?', a: 'Often, yes. Many useful AI tools cost little or are included in software you already pay for. We help you start with low-cost, high-value uses.' },
      { q: 'Can AI work with our older systems?', a: 'In many cases AI can work alongside existing systems through exports, integrations or document processing. We assess what is practical during a consultation.' },
      { q: 'Where should a manufacturer start?', a: 'Usually with documentation, reporting and maintenance records, where data already exists and the risk is low.' },
    ],
    cta: {
      heading: 'Find the AI opportunity in your business',
      text: 'Tell us about your business and the work that takes the most time. We will suggest practical first steps.',
    },
  },

  {
    slug: 'government-public-sector',
    menu: 'Departments and public institutions',
    icon: 'landmark',
    tone: 'purple',
    title: 'Government & Public Sector',
    who: 'National, provincial and local government departments and public institutions',
    uses: [
      'Process applications and correspondence with less manual capture',
      'Give citizens clear answers through well-governed assistants',
      'Train public servants to use AI responsibly',
    ],
    image: { name: 'union-buildings', alt: 'The Union Buildings in Pretoria under a clear blue sky' },
    seo: {
      title: 'AI Adoption for Government & the Public Sector',
      description:
        'AI adoption for government: public service automation, document processing, citizen communication, knowledge management, reporting and AI training for public servants.',
    },
    intro:
      'Public institutions are asked to serve more people, faster, with limited resources, and to do so transparently. We help government departments and public bodies adopt AI responsibly: reducing administrative backlogs, improving communication with citizens, and building the skills of public servants, with accountability built in.',
    challenges: [
      { title: 'Backlogs and manual processes', text: 'Applications, correspondence and records often depend on manual capture and paper trails.' },
      { title: 'High expectations from citizens', text: 'People expect clear, timely answers through the channels they already use.' },
      { title: 'Knowledge locked in documents', text: 'Policies, circulars and procedures are hard to search, especially for new staff.' },
      { title: 'Accountability and trust', text: 'Any use of AI must be transparent, fair, lawful and open to scrutiny.' },
    ],
    applications: [
      { title: 'Public service automation', text: 'Automate routine steps in applications, permits and service requests, with officials approving decisions.' },
      { title: 'Administrative efficiency', text: 'Draft letters, minutes, memos and submissions faster, for officials to review and sign.' },
      { title: 'Citizen communication', text: 'Clear, multilingual answers to common questions on websites, SMS or WhatsApp, with a route to a person.' },
      { title: 'Document processing', text: 'Classify, summarise and extract information from forms, correspondence and records.' },
      { title: 'Data analysis and reporting', text: 'Turn service data into plain-language performance summaries and reports.' },
      { title: 'Knowledge management', text: 'Let staff search policies, legislation summaries and procedures by asking questions.' },
      { title: 'AI training for public servants', text: 'Practical programmes on safe, effective AI use, tailored to public-sector responsibilities.' },
      { title: 'Responsible AI governance', text: 'Policies, risk assessments and oversight structures for AI use across a department.' },
    ],
    responsible: {
      heading: 'Principles for public-sector AI',
      points: [
        'Decisions that affect people remain with accountable officials',
        'Personal information protected in line with POPIA and departmental policy',
        'Transparency about where and how AI is used',
        'Regular checks for accuracy, bias and unintended effects',
        'Alignment with procurement and records-management requirements',
      ],
    },
    services: [
      { slug: 'ai-consulting-strategy', why: 'Readiness assessments and governance before you invest.' },
      { slug: 'ai-training', why: 'Build confident, responsible AI skills among officials.' },
      { slug: 'ai-implementation', why: 'Deploy knowledge assistants and document automation.' },
    ],
    faqs: [
      { q: 'Can AI make decisions about citizens?', a: 'We design systems where AI supports officials, for example by summarising or drafting. Decisions affecting people remain with accountable staff.' },
      { q: 'How do you handle procurement requirements?', a: 'We can provide written proposals and documentation suited to public-sector procurement processes.' },
      { q: 'Can training be delivered to large numbers of staff?', a: 'Yes. Programmes can be delivered in groups, online or in person, with a train-the-trainer option.' },
    ],
    cta: {
      heading: 'Plan responsible AI for your department',
      text: 'Start with a readiness conversation or a training programme for your team.',
    },
  },

  {
    slug: 'healthcare-education',
    menu: 'Hospitals, clinics, wellness and education',
    icon: 'health',
    tone: 'teal',
    title: 'Healthcare & Wellness',
    who: 'Hospitals, clinics, schools, colleges and universities',
    uses: [
      'Reduce administrative load on clinical and teaching staff',
      'Support research, lesson preparation and communication',
      'Adopt AI with clear rules: it supports professionals, never replaces them',
    ],
    image: { name: 'doctor-child-patient', alt: 'A doctor in a patterned surgical cap laughing with a young girl sitting up in a hospital bed' },
    seo: {
      title: 'AI for Healthcare, Wellness & Education',
      description:
        'Responsible AI for clinics, hospitals, schools, colleges and universities: administrative efficiency, communication, research support and staff training.',
    },
    intro:
      'Health workers and educators spend a large share of their time on administration. We help hospitals, clinics, schools, colleges and universities use AI to reduce that load, improve communication and support learning and research, so professionals can give more time to patients and students.',
    notice: {
      title: 'AI supports professionals. It does not replace them.',
      text: 'AI does not diagnose, prescribe, grade or make decisions about patients or learners. Qualified medical professionals and educators remain responsible for all clinical and educational judgements.',
    },
    challenges: [
      { title: 'Administrative overload', text: 'Forms, records, scheduling and reporting take time away from care and teaching.' },
      { title: 'Stretched staff', text: 'Large patient loads and class sizes leave little time for preparation and follow-up.' },
      { title: 'Communication gaps', text: 'Patients, parents and students need clear information, often in more than one language.' },
      { title: 'Sensitive information', text: 'Health records and learner data require the highest standard of protection.' },
    ],
    sectors: [
      {
        name: 'Hospitals and clinics', icon: 'stethoscope',
        image: 'eye-test-clinic', imageAlt: 'A health worker using an eye-testing machine with a patient at a screening table',
        applications: [
          'Draft referral letters, discharge summaries and reports for clinicians to review',
          'Schedule appointments and send reminders automatically',
          'Answer common patient questions about services, hours and preparation',
          'Help staff search clinical guidelines and internal procedures',
          'Summarise operational data for managers',
        ],
      },
      {
        name: 'Schools, colleges and universities', icon: 'school',
        image: 'coding-team-office', imageAlt: 'A young woman pointing at a laptop screen while a colleague on the phone looks on, in a busy computer room',
        applications: [
          'Support teachers with lesson plans, worksheets and differentiated materials',
          'Communicate with parents and students clearly and consistently',
          'Assist researchers with literature searches and summarising sources',
          'Reduce administrative work in admissions and student services',
          'Teach students to use AI responsibly and to think critically about it',
        ],
      },
    ],
    responsible: {
      heading: 'Safeguards in healthcare, wellness and education',
      points: [
        'Patient and learner information never entered into unapproved tools',
        'Compliance with POPIA and sector-specific confidentiality rules',
        'Every clinical or academic output reviewed by a qualified person',
        'Clear policies on academic integrity and acceptable AI use',
      ],
    },
    services: [
      { slug: 'ai-training', why: 'Train staff, teachers and lecturers to use AI safely.' },
      { slug: 'ai-consulting-strategy', why: 'Set policies for responsible AI use and data protection.' },
      { slug: 'ai-implementation', why: 'Automate scheduling, communication and administrative work.' },
    ],
    faqs: [
      { q: 'Can AI be used with patient records?', a: 'Only with appropriate safeguards, approved systems and the right legal basis. Often the best starting point is administrative work that does not involve clinical records.' },
      { q: 'Should schools allow students to use AI?', a: 'That is each institution’s decision. We help schools develop clear policies and teach staff and learners to use AI responsibly.' },
      { q: 'Will AI replace teachers or nurses?', a: 'No. Our aim is to give professionals more time for the work only they can do.' },
    ],
    cta: {
      heading: 'Give your professionals more time',
      text: 'Talk to us about responsible AI training or reducing administrative work in your institution.',
    },
  },

  {
    slug: 'non-profit-development',
    menu: 'NGOs, NPOs and development agencies',
    icon: 'hand-heart',
    tone: 'pink',
    title: 'Non-Profit & Development',
    who: 'NGOs, NPOs, humanitarian organisations and development agencies',
    uses: [
      'Draft proposals, donor updates and programme reports faster',
      'Make monitoring data easier to analyse and report on',
      'Protect beneficiary information while using AI tools',
    ],
    image: { name: 'npo-team-laptop', alt: 'Three colleagues looking at a laptop together and discussing their work' },
    seo: {
      title: 'AI for NGOs, NPOs & Development Organisations',
      description:
        'Affordable AI for NGOs and NPOs: proposal and report writing, donor communication, programme monitoring, data protection and AI training for non-profit teams.',
    },
    intro:
      'Non-profit teams do important work with small budgets and heavy reporting demands. We help NGOs, NPOs and development agencies use AI to save time on writing, reporting and administration, affordably and with strong protection for the people they serve.',
    challenges: [
      { title: 'Reporting takes over', text: 'Proposals, donor reports and compliance paperwork consume time meant for programmes.' },
      { title: 'Small teams, many roles', text: 'Staff are fundraisers, writers, data officers and communicators at once.' },
      { title: 'Tight budgets', text: 'Technology must be affordable and simple to maintain.' },
      { title: 'Duty of care to beneficiaries', text: 'Personal and sensitive information about vulnerable people must be protected.' },
    ],
    applications: [
      { title: 'Fundraising and donor communication', text: 'Draft tailored appeals, thank-you letters and donor updates in your organisation’s voice.' },
      { title: 'Proposal and report writing', text: 'Turn programme notes and data into first drafts of proposals and reports for staff to refine.' },
      { title: 'Programme monitoring and reporting', text: 'Summarise monitoring data, field notes and survey responses into clear findings.' },
      { title: 'Administrative automation', text: 'Automate data capture, reminders, filing and routine correspondence.' },
      { title: 'Social media and communications', text: 'Plan and draft posts, newsletters and stories, adapted for different audiences.' },
      { title: 'Knowledge management', text: 'Make past proposals, reports and lessons learned easy to search and reuse.' },
      { title: 'Data analysis', text: 'Explore survey and programme data with plain-language questions.' },
      { title: 'AI training for non-profit professionals', text: 'Practical courses designed for non-profit roles, budgets and responsibilities.' },
    ],
    responsible: {
      heading: 'Protecting the people you serve',
      points: [
        'Remove or anonymise beneficiary details before using AI tools',
        'Choose tools whose terms keep your data out of model training',
        'Comply with POPIA and your donors’ data-protection requirements',
        'Keep humans responsible for stories, images and claims about beneficiaries',
        'Prefer low-cost tools and non-profit licensing where available',
      ],
    },
    services: [
      { slug: 'ai-training', why: 'Affordable, practical training for non-profit teams.' },
      { slug: 'ai-automation-agents', why: 'Cut the hours spent on reporting and admin.' },
      { slug: 'ai-consulting-strategy', why: 'Set responsible data rules before adopting tools.' },
    ],
    faqs: [
      { q: 'We have almost no budget. Can we still benefit?', a: 'Yes. Many gains come from training and from tools your organisation may already have access to. We help you prioritise low-cost options.' },
      { q: 'Is it ethical to write proposals with AI?', a: 'AI can help draft and structure, but your team remains responsible for accuracy and honesty. We teach how to use it transparently and check every claim.' },
      { q: 'How do we protect beneficiary data?', a: 'By anonymising information, using approved tools with suitable data terms, and setting clear internal rules. We help you put these in place.' },
    ],
    cta: {
      heading: 'Spend more time on your mission',
      text: 'Tell us about your organisation and your reporting load. We will suggest affordable first steps.',
    },
  },

  {
    slug: 'professional-financial-services',
    menu: 'Legal, accounting, finance, insurance',
    icon: 'briefcase',
    tone: 'orange',
    title: 'Professional & Financial Services',
    who: 'Legal practices, accounting firms, consultants, financial services and insurers',
    uses: [
      'Summarise and compare long documents with source references',
      'Speed up research, drafting and client reporting',
      'Handle routine client communication consistently',
    ],
    image: { name: 'finance-meeting', alt: 'Two people shaking hands over financial documents and a calculator' },
    seo: {
      title: 'AI for Legal, Accounting & Financial Services',
      description:
        'AI for professional and financial services: document workflows, research assistance, reporting, client communication and operational efficiency for firms.',
    },
    intro:
      'Professional and financial services run on documents, research and client communication. We help law firms, accounting practices, consultancies, financial service providers and insurers use AI to work faster on these tasks, while protecting confidentiality and meeting professional obligations.',
    challenges: [
      { title: 'Document-heavy work', text: 'Contracts, statements, policies and reports take hours to read, compare and summarise.' },
      { title: 'Pressure on fees and time', text: 'Clients expect faster turnaround without higher costs.' },
      { title: 'Confidentiality', text: 'Client information is privileged or regulated and must stay protected.' },
      { title: 'Accuracy is non-negotiable', text: 'Errors carry professional, legal and reputational consequences.' },
    ],
    sectors: [
      { name: 'Legal practices', icon: 'scale', image: 'professional-desk', imageAlt: 'A woman writing notes at her desk next to a computer', applications: ['Summarise and compare contracts and case documents', 'First drafts of letters and standard documents for review', 'Search precedents and internal knowledge by asking questions'] },
      { name: 'Accounting firms', icon: 'coins', image: 'finance-desk', imageAlt: 'A man in a suit working through figures with a calculator and laptop', applications: ['Extract data from statements, invoices and receipts', 'Draft management commentary and client reports', 'Automate reminders for documents and deadlines'] },
      { name: 'Consultants and advisers', icon: 'briefcase', applications: ['Research summaries and briefing notes', 'Proposal and report drafting in your house style', 'Meeting notes turned into actions and follow-ups'] },
      { name: 'Financial services and insurance', icon: 'shield', image: 'service-desk', imageAlt: 'Customer service agents wearing headsets at their desks', applications: ['Process claims documents and application forms', 'Consistent answers to routine client queries', 'Summaries of policy terms and product information'] },
    ],
    responsible: {
      heading: 'Safeguards for professional firms',
      points: [
        'Client and privileged information kept in approved, secure tools',
        'Every output checked against sources by a qualified professional',
        'Alignment with your regulatory and professional-body obligations',
        'Clear records of where AI was used in client work',
      ],
    },
    services: [
      { slug: 'ai-implementation', why: 'Knowledge assistants and document automation for your firm.' },
      { slug: 'ai-tools-development', why: 'Custom tools for your specific document workflows.' },
      { slug: 'ai-training', why: 'Train professionals in accurate, confidential AI use.' },
    ],
    faqs: [
      { q: 'Can AI tools be trusted with legal or financial research?', a: 'AI can speed up research, but it can also be wrong. We set up workflows where results link to sources and are checked by a professional.' },
      { q: 'Is client information safe?', a: 'We recommend tools with appropriate security and data terms, and set up access controls so client data stays protected.' },
      { q: 'Can AI follow our house style?', a: 'Yes. Templates, examples and style guides can be used so drafts match your firm’s standards.' },
    ],
    cta: {
      heading: 'Work faster without lowering your standards',
      text: 'Tell us which documents and tasks take your team the most time.',
    },
  },
]

export const markets = [
  'Individuals & professionals', 'Entrepreneurs & small businesses', 'SMEs & growing businesses',
  'Corporates & enterprises', 'Manufacturing & industrial', 'Government & public institutions',
  'Healthcare & medical', 'Schools, colleges & universities', 'NGOs, NPOs & humanitarian',
  'Financial, legal & professional', 'Retail & tourism', 'Agriculture & mining', 'Construction & logistics',
]
