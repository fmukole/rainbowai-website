// SERVICES
// Each object below becomes a page at /services/<slug>, a menu item, a
// sitemap entry and a card on Home and /services. To add a service, copy one
// object, change the slug and content, and save. Nothing else needs editing.
//
// Fields:
//   icon, tone               icon name (components/Icon.jsx) and accent colour (lib/tones.js)
//   mockup                   optional interface illustration for the page header
//   short, highlights        used on Home
//   image                    a name from scripts/images.mjs (add fit: 'contain' for graphics that must not be cropped)
//   intro                    first paragraph: says plainly what the service is
//   outcomes                 what changes for the client
//   offerings                what is included (heading + items)
//   diagram                  optional visual: 'readiness' | 'integration' | 'automation-levels' | 'build-stack'
//   showCourses              true = show the course catalogue from data/courses.js
//   approach                 how an engagement runs (a real sequence)
//   audiences                who it suits
//   faqs                     questions and answers (also published as FAQ structured data)
//   cta                      closing call to action

export const services = [
  {
    slug: 'ai-training',
    menu: 'Workshops and courses for teams',
    icon: 'graduation',
    title: 'Training & Development',
    short: 'Training',
    tone: 'purple',
    summary:
      'Hands-on workshops and programmes that help teams and individuals use AI confidently, safely and productively.',
    highlights: ['Corporate and institutional workshops', 'Prompt engineering', 'AI for leaders and managers'],
    image: { name: 'training-planning-board', alt: 'A presenter pointing at a large project planning board covered in coloured timelines', fit: 'contain' },
    seo: {
      title: 'AI Training & Corporate AI Workshops',
      description:
        'Practical AI training in South Africa and online: AI essentials, prompt engineering and sector courses for business, government, NGOs and manufacturing.',
    },
    intro:
      'RAINBOWAI runs practical AI training for organisations and individuals. Participants work on real tasks from their own jobs, using tools they can keep using the next day, and leave knowing what AI is good at, where it fails, and how to use it responsibly.',
    outcomes: [
      { title: 'Confidence instead of guesswork', text: 'People understand what AI tools actually do, so they stop avoiding them or trusting them blindly.' },
      { title: 'Time saved on real work', text: 'Exercises use your own emails, reports and documents, so the skills transfer straight into the job.' },
      { title: 'Safer everyday use', text: 'Everyone learns what information must never go into a public AI tool, and how to check AI output.' },
      { title: 'A shared language', text: 'Leaders and teams can discuss AI opportunities using the same terms and expectations.' },
    ],
    offerings: {
      heading: 'Ways to learn with us',
      items: [
        { title: 'Corporate and institutional training', text: 'Programmes for whole departments or organisations, planned around your tools, policies and sector.' },
        { title: 'Practical AI workshops', text: 'Focused, hands-on sessions on one skill, such as writing with AI, analysing data or automating a routine task.' },
        { title: 'Leadership briefings', text: 'Short, strategic sessions that help executives and boards make informed decisions about AI.' },
        { title: 'Individual learning programmes', text: 'For professionals, job seekers and entrepreneurs who want to build AI skills at their own pace.' },
        { title: 'Train-the-trainer', text: 'We prepare your internal champions to support colleagues and keep skills growing after we leave.' },
        { title: 'Customised curricula', text: 'Content adapted to your sector, language needs, and the AI tools your organisation has approved.' },
      ],
    },
    showCourses: true,
    approach: {
      heading: 'How we plan your training',
      steps: [
        { title: 'Understand your context', text: 'We learn about your teams, their current skills, the tools you allow and the tasks that take the most time.' },
        { title: 'Design the programme', text: 'We select and adapt modules, and prepare examples from your own sector and documents.' },
        { title: 'Deliver hands-on sessions', text: 'In person or online, with practical exercises in every session rather than slides alone.' },
        { title: 'Follow up', text: 'Reference guides, prompt libraries and optional refresher sessions help the skills stick.' },
      ],
    },
    audiences: ['Corporate teams', 'Government departments', 'NGOs and NPOs', 'Schools and universities', 'Small business owners', 'Individual professionals'],
    faqs: [
      { q: 'Do participants need any technical background?', a: 'No. Our introductory courses assume no technical knowledge. We explain concepts in plain English and focus on practical use.' },
      { q: 'Which AI tools do you teach?', a: 'We teach the skills behind the tools, using whichever approved tools your organisation already has, such as general-purpose AI assistants or AI features in your office software.' },
      { q: 'Can training be delivered online?', a: 'Yes. Sessions can run in person in South Africa or live online for teams anywhere.' },
      { q: 'Can you train a large organisation?', a: 'Yes. Larger programmes are planned in groups and can include a train-the-trainer element so your own people can continue the work.' },
    ],
    cta: {
      heading: 'Plan training for your team',
      text: 'Tell us who needs training and what they work on. We will suggest a programme and format that fits.',
      primary: { label: 'Enquire about training', to: '/contact?type=training' },
      secondary: { label: 'Book an AI consultation', to: '/contact?type=consultation' },
    },
  },

  {
    slug: 'ai-implementation',
    menu: 'AI inside the tools you already use',
    icon: 'blocks',
    mockup: 'chat',
    title: 'AI Adoption',
    short: 'Adoption',
    tone: 'teal',
    summary: 'Bring AI into the tools and routines your people already use, and help them adopt it.',
    highlights: ['Knowledge assistants', 'AI-powered customer service', 'Staff adoption and change'],
    image: { name: 'team-at-laptop', alt: 'Two colleagues working together on a laptop at a shared desk' },
    seo: {
      title: 'AI Adoption Services',
      description:
        'AI implementation services: integrate AI platforms, build knowledge assistants and AI customer service, automate documents and support staff adoption.',
    },
    intro:
      'AI implementation is where plans become working systems. We set up and connect AI tools inside your existing software, configure them around your data and policies, and support your staff until the new way of working is routine.',
    outcomes: [
      { title: 'AI where work already happens', text: 'In your email, documents, intranet, website or WhatsApp, not in yet another separate app.' },
      { title: 'Answers grounded in your information', text: 'Assistants that draw on your own policies and knowledge, with sources people can check.' },
      { title: 'Real adoption', text: 'Staff are trained, supported and involved, so the tools are actually used.' },
      { title: 'Measured results', text: 'Agreed measures, such as time saved or response times, tracked from the pilot onwards.' },
    ],
    offerings: {
      heading: 'What we implement',
      items: [
        { title: 'AI adoption within organisations', text: 'Rolling out approved AI tools to teams, with settings, guidance and support in place.' },
        { title: 'Integration of existing AI platforms', text: 'Connecting AI services to your current systems so information flows without copying and pasting.' },
        { title: 'AI-powered customer service', text: 'Assistants that answer common questions on your website or messaging channels and hand over to people.' },
        { title: 'Internal knowledge assistants', text: 'Staff can ask questions in plain language and get answers from your manuals, policies and procedures.' },
        { title: 'Document automation', text: 'Drafting, summarising, classifying and extracting information from documents at scale.' },
        { title: 'Business intelligence', text: 'Making reports and data easier to explore, with AI-generated summaries and plain-language questions.' },
        { title: 'Organisational workflow integration', text: 'Fitting AI steps into approval flows, case management and other routines your teams follow.' },
        { title: 'Staff adoption and change management', text: 'Communication, training and champions that help people trust and use the new tools.' },
      ],
    },
    diagram: 'integration',
    approach: {
      heading: 'How we implement',
      steps: [
        { title: 'Pilot', text: 'Start with one team and one clear use case, with success measures agreed upfront.' },
        { title: 'Integrate', text: 'Connect the solution to your systems, data and access controls, and test it with real users.' },
        { title: 'Adopt', text: 'Train staff, appoint champions and adjust based on feedback.' },
        { title: 'Scale and measure', text: 'Extend to more teams once the pilot proves its value, and keep tracking results.' },
      ],
    },
    audiences: ['Operations and service teams', 'HR and administration', 'Customer service centres', 'Public institutions', 'Professional firms'],
    faqs: [
      { q: 'Will we need to replace our current systems?', a: 'Usually not. We prefer to connect AI to the systems you already use wherever that is possible and secure.' },
      { q: 'How do you keep our information secure?', a: 'We work within your access controls, choose services with suitable data protection terms, and agree what data may be used before we build.' },
      { q: 'How long does a pilot take?', a: 'It depends on scope and on access to your systems. We agree a timeline during planning, and keep pilots deliberately small.' },
      { q: 'What happens after go-live?', a: 'We offer ongoing support and optimisation, including monitoring, updates and refresher training.' },
    ],
    cta: {
      heading: 'Put your first AI use case to work',
      text: 'Tell us about the process you want to improve. We will propose a focused pilot.',
      primary: { label: 'Request a proposal', to: '/contact?type=proposal' },
      secondary: { label: 'Book an AI consultation', to: '/contact?type=consultation' },
    },
  },

  {
    slug: 'ai-automation-agents',
    menu: 'Automated workflows and AI agents',
    icon: 'workflow',
    mockup: 'workflow',
    title: 'AI Automation & Agents',
    short: 'Automation',
    tone: 'orange',
    summary:
      'Take repetitive, multi-step work off your team with automations and AI agents that keep a person in control.',
    highlights: ['Business process automation', 'AI assistants and agents', 'Reporting automation'],
    image: { name: 'reviewing-reports', alt: 'A person reviewing charts on a laptop and tablet at a desk' },
    seo: {
      title: 'AI Automation & AI Agents for Business',
      description:
        'AI automation for businesses: process automation, AI assistants, intelligent agents, customer support automation and multi-step AI workflows with human oversight.',
    },
    intro:
      'AI automation hands repetitive work to software so your people can focus on judgement and relationships. We design automations, AI-assisted workflows and AI agents, choosing the simplest approach that reliably does the job, with people kept in control of important decisions.',
    outcomes: [
      { title: 'Hours returned to your team', text: 'Copying, sorting, chasing and formatting happen automatically in the background.' },
      { title: 'Fewer errors', text: 'Consistent steps every time, with checks that flag anything unusual for a person to review.' },
      { title: 'Faster responses', text: 'Enquiries, requests and reports move through your process without waiting in an inbox.' },
      { title: 'Oversight built in', text: 'Every automation has an owner, a log of what it did, and clear points where a person approves.' },
    ],
    levels: {
      heading: 'Automation, AI workflows and agents: what is the difference?',
      intro: 'These terms are often used interchangeably. They are not the same, and the right choice depends on how predictable the work is.',
      items: [
        {
          name: 'Simple automation',
          how: 'Follows fixed rules: when this happens, do that. No AI is involved.',
          example: 'When a form is submitted, save it to a spreadsheet and send a confirmation email.',
          best: 'Predictable, repetitive steps that never change.',
          human: 'Sets the rules and checks the results occasionally.',
        },
        {
          name: 'AI-assisted workflow',
          how: 'A fixed process with AI used at specific steps to read, write, sort or summarise.',
          example: 'Incoming emails are classified by AI, a draft reply is written, and a staff member approves it.',
          best: 'Work involving language or documents, where the overall process is known.',
          human: 'Reviews and approves AI output at agreed checkpoints.',
        },
        {
          name: 'AI agent',
          how: 'Given a goal, the AI plans the steps and uses approved tools to carry them out, adapting as it goes.',
          example: 'Gather figures from several systems, compile a monthly report, and flag anything unusual.',
          best: 'Multi-step tasks that vary each time, within clear limits.',
          human: 'Sets goals and limits, approves important actions and reviews outcomes.',
        },
      ],
    },
    diagram: 'automation-levels',
    offerings: {
      heading: 'What we automate',
      items: [
        { title: 'Business process automation', text: 'End-to-end flows such as onboarding, approvals, invoicing and follow-ups.' },
        { title: 'AI-powered assistants', text: 'Assistants that help staff draft, research and prepare work inside their usual tools.' },
        { title: 'Intelligent agents', text: 'Semi-autonomous agents for multi-step tasks, with defined permissions and human checkpoints.' },
        { title: 'Customer support automation', text: 'Triage, routing and draft replies for enquiries across email, web chat and WhatsApp.' },
        { title: 'Administrative automation', text: 'Scheduling, data capture, filing and reminders handled without manual effort.' },
        { title: 'Workflow orchestration', text: 'Connecting several systems so one action triggers the right steps everywhere.' },
        { title: 'Reporting automation', text: 'Regular reports compiled, summarised and delivered automatically, ready for review.' },
        { title: 'Multi-step AI workflows', text: 'Chains of AI steps, such as extract, check, summarise and draft, designed and tested as one process.' },
      ],
    },
    approach: {
      heading: 'How we build automations',
      steps: [
        { title: 'Map the process', text: 'We document how the work is done today, including exceptions and who is responsible.' },
        { title: 'Choose the right level', text: 'Simple automation, AI-assisted workflow or agent, whichever is simplest and reliable enough.' },
        { title: 'Build with checkpoints', text: 'We add approvals, logging and limits, and test with real examples before going live.' },
        { title: 'Monitor and improve', text: 'We watch performance, handle edge cases and refine the automation over time.' },
      ],
    },
    audiences: ['Finance and administration teams', 'Customer support teams', 'Operations managers', 'Small businesses with lean teams', 'Programme and reporting staff'],
    faqs: [
      { q: 'Will automation replace our staff?', a: 'Our aim is to remove repetitive tasks so people can spend more time on work that needs judgement, care and relationships.' },
      { q: 'How do you stop an AI agent from making mistakes?', a: 'Agents only get the permissions they need, important actions require human approval, and every step is logged so it can be reviewed.' },
      { q: 'Which tools do you use?', a: 'We choose tools to suit your systems and budget, from established automation platforms to custom code where needed.' },
      { q: 'Can small businesses benefit?', a: 'Yes. Simple automations are often affordable and can save a small team many hours each week.' },
    ],
    cta: {
      heading: 'Find the work worth automating',
      text: 'Send us a description of a process that takes too much time. We will tell you which level of automation fits.',
      primary: { label: 'Request a proposal', to: '/contact?type=proposal' },
      secondary: { label: 'Book an AI consultation', to: '/contact?type=consultation' },
    },
  },

  {
    slug: 'ai-tools-development',
    menu: 'Custom AI apps, dashboards and assistants',
    icon: 'code',
    mockup: 'dashboard',
    title: 'AI Tools & Development',
    short: 'Development',
    tone: 'pink',
    summary: 'Custom AI applications, dashboards and assistants, built around a specific problem you need solved.',
    highlights: ['Custom AI web applications', 'Chatbots and virtual assistants', 'AI integrations and APIs'],
    image: { name: 'developers-at-work', alt: 'Two developers working at computers in a bright office' },
    seo: {
      title: 'Custom AI Application Development',
      description:
        'Custom AI application development: AI web apps, intelligent dashboards, chatbots, document processing tools and AI integrations built for your organisation.',
    },
    intro:
      'When off-the-shelf tools do not fit, we design and build custom AI applications. From a focused internal tool to a full digital product, we combine proven AI models with your data and a simple interface, and we start small so you can see value early.',
    outcomes: [
      { title: 'A tool shaped around your work', text: 'Built for your users, your process and your terminology, rather than adapting your work to a generic product.' },
      { title: 'Ownership and control', text: 'Clear agreements on who owns the code, the data and the configuration.' },
      { title: 'Early, visible progress', text: 'Working prototypes you can test with real users before committing to a full build.' },
      { title: 'Room to grow', text: 'An architecture that lets you add features, users and integrations later.' },
    ],
    offerings: {
      heading: 'What we build',
      items: [
        { title: 'Custom AI applications', text: 'Purpose-built tools that solve one problem well, for internal teams or customers.' },
        { title: 'AI-powered web applications', text: 'Browser-based apps that people can use on any device without installation.' },
        { title: 'Intelligent dashboards', text: 'Dashboards that explain what changed and why, and answer questions in plain language.' },
        { title: 'Chatbots and virtual assistants', text: 'Conversational assistants for websites, messaging apps and internal support.' },
        { title: 'Document processing tools', text: 'Tools that read, classify and extract information from forms, contracts and reports.' },
        { title: 'Industry-specific AI solutions', text: 'Applications designed around the rules and workflows of a particular sector.' },
        { title: 'AI integrations and APIs', text: 'Connecting AI services to your existing software through secure, documented interfaces.' },
        { title: 'Bespoke digital products', text: 'New AI-enabled products for you to offer your own customers or members.' },
      ],
    },
    diagram: 'build-stack',
    approach: {
      heading: 'How we build',
      steps: [
        { title: 'Define the problem', text: 'Who will use the tool, what it must do, and how we will know it works.' },
        { title: 'Prototype', text: 'A quick, working version to test the idea with real users and real data.' },
        { title: 'Build and secure', text: 'Production development with security, access control, testing and documentation.' },
        { title: 'Launch and improve', text: 'Release, train users, monitor quality and add improvements in planned stages.' },
      ],
    },
    audiences: ['Organisations with a specific, recurring problem', 'Teams that have outgrown spreadsheets', 'Organisations creating digital products', 'Sector bodies and associations'],
    faqs: [
      { q: 'Do we own what you build?', a: 'Ownership of code, data and configuration is agreed in writing before the project starts.' },
      { q: 'Do you build your own AI models?', a: 'In most cases we use proven AI models from established providers and focus on connecting them to your data and process. That is usually faster and more affordable.' },
      { q: 'Can you work with our IT team?', a: 'Yes. We can work alongside your IT team or vendors, and document everything so they can support it.' },
      { q: 'How do you price development?', a: 'After understanding your requirements we provide a written proposal, often starting with a fixed-scope prototype.' },
    ],
    cta: {
      heading: 'Have a problem a custom tool could solve?',
      text: 'Describe it in a few sentences. We will come back with questions and an outline of how we would approach it.',
      primary: { label: 'Request a proposal', to: '/contact?type=proposal' },
      secondary: { label: 'Explore AI solutions', to: '/solutions' },
    },
  },
  {
    slug: 'ai-marketing',
    menu: 'Content, campaigns, SEO and insight',
    icon: 'megaphone',
    title: 'AI for Marketing',
    short: 'Marketing',
    tone: 'pink',
    summary: 'Plan, create and measure marketing faster with AI, while keeping your brand voice and your customers’ trust.',
    highlights: ['Content and social media', 'SEO and AI search visibility', 'Campaign insight and reporting'],
    image: { name: 'marketing-goals-tree', alt: 'Illustration of a tree with coloured circles and the words goals, ideas, strategy, marketing, business and plan on its branches', fit: 'contain' },
    seo: {
      title: 'AI for Marketing: Content, SEO & Campaigns',
      description:
        'AI for marketing in South Africa: content creation, social media, SEO and AI search visibility, email and WhatsApp campaigns, customer insight and reporting.',
    },
    intro:
      'AI for Marketing helps your team produce more useful content, understand customers better and see what is working, without losing the human judgement that makes a brand trustworthy. We set up practical AI workflows for planning, writing, design, SEO and reporting, and train your marketers to use them well.',
    outcomes: [
      { title: 'More content, same team', text: 'First drafts of posts, articles, emails and ads in minutes, refined by your marketers.' },
      { title: 'A consistent brand voice', text: 'Brand guidelines turned into prompts and templates so every channel sounds like you.' },
      { title: 'Found in search and AI answers', text: 'Content structured so search engines and AI assistants can understand and recommend you.' },
      { title: 'Clear results', text: 'Campaign data summarised in plain language, so decisions are based on evidence.' },
    ],
    offerings: {
      heading: 'What AI for Marketing covers',
      items: [
        { title: 'Content creation', text: 'Articles, posts, newsletters, product descriptions and scripts, drafted with AI and edited by people.' },
        { title: 'Social media management', text: 'Content calendars, captions in several languages and faster replies to comments and messages.' },
        { title: 'SEO and AI search visibility', text: 'Keyword research, page structure and content that helps you appear in search results and AI answers.' },
        { title: 'Email and WhatsApp campaigns', text: 'Personalised messages for different audiences, with consent and opt-outs respected.' },
        { title: 'Customer insight', text: 'Summaries of reviews, surveys and enquiries that show what customers want and where they struggle.' },
        { title: 'Design and visuals', text: 'AI-assisted graphics, image variations and short videos, checked for quality and rights.' },
        { title: 'Campaign analytics and reporting', text: 'Regular reports that explain results and suggest next steps, in plain language.' },
        { title: 'Brand voice and AI guidelines', text: 'Rules and prompt libraries so AI-assisted content stays accurate, on-brand and honest.' },
      ],
    },
    approach: {
      heading: 'How we work with your marketing team',
      steps: [
        { title: 'Review', text: 'We look at your channels, content, data and the tasks that take your team the most time.' },
        { title: 'Set up', text: 'We create brand prompts, templates and workflows in the tools you use or choose.' },
        { title: 'Train', text: 'Hands-on sessions for your marketers on writing, design, SEO and reporting with AI.' },
        { title: 'Measure and refine', text: 'We track output, engagement and time saved, and improve the workflows over time.' },
      ],
    },
    audiences: ['Marketing and communications teams', 'Small business owners', 'Retail and tourism businesses', 'NGO communications staff', 'Agencies and freelancers'],
    faqs: [
      { q: 'Will AI-written content sound generic?', a: 'Not if it is set up well. We build your brand voice into prompts and templates, and a person always edits before anything is published.' },
      { q: 'Can AI help us appear in ChatGPT or Google AI answers?', a: 'Clear, well-structured and accurate content gives AI search tools the best chance to understand and cite you. Nobody can guarantee placement, but we follow current good practice.' },
      { q: 'Is it allowed to use AI-generated images?', a: 'Usually, but rights and disclosure rules vary by tool and platform. We help you choose tools and set rules that protect your brand.' },
      { q: 'Do you run our marketing for us?', a: 'Our focus is helping your team use AI well: setup, training and support. Ask us if you need hands-on campaign help.' },
    ],
    cta: {
      heading: 'Put AI to work in your marketing',
      text: 'Tell us about your channels and goals. We will suggest where AI can save time and improve results first.',
      primary: { label: 'Book an AI consultation', to: '/contact?type=consultation' },
      secondary: { label: 'Enquire about training', to: '/contact?type=training' },
    },
  },
]

// AI CONSULTING
// Not part of the Services menu: consulting has its own page at /consulting
// (src/pages/Consulting.jsx), which combines this content with the
// consultation framework in data/consultation.js. Industries and articles can
// still recommend it with the slug 'ai-consulting-strategy'.
export const consultingService = {
  slug: 'ai-consulting-strategy',
  href: '/consulting', // has its own page (/consulting), shared with the consultation framework
  menu: 'Readiness, roadmaps and governance',
  icon: 'compass',
  title: 'AI Consulting & Strategy',
  short: 'Strategy',
  tone: 'blue',
  summary: 'Find out where AI will genuinely help, what it will take, and in what order to do it.',
  highlights: ['AI readiness assessments', 'Adoption roadmaps', 'Responsible AI governance'],
  image: { name: 'consulting-laptop', alt: 'A consultant working on a laptop at a shared desk' },
  seo: {
    title: 'AI Consulting & Strategy',
    description:
      'AI consulting in South Africa: readiness assessments, opportunity mapping, AI strategy, adoption roadmaps, technology selection and responsible AI governance.',
  },
  intro:
    'Our AI consulting helps you decide where AI belongs in your organisation before you spend money on tools. We assess your readiness, identify the opportunities with the clearest value, and turn them into a practical, costed roadmap with the right safeguards.',
  outcomes: [
    { title: 'Clear priorities', text: 'A short list of AI opportunities ranked by value, effort and risk, instead of a long wish list.' },
    { title: 'Fewer wasted purchases', text: 'Technology choices based on your actual needs, data and budget, not on vendor promises.' },
    { title: 'Leadership alignment', text: 'A shared plan that executives, IT, legal and operations can all support.' },
    { title: 'Managed risk', text: 'Governance for privacy, accuracy and accountability, agreed before anything goes live.' },
  ],
  offerings: {
    heading: 'What our consulting covers',
    items: [
      { title: 'AI readiness assessments', text: 'An honest review of your strategy, skills, data, processes, technology and governance.' },
      { title: 'AI opportunity identification', text: 'Workshops and interviews that surface where AI could save time, reduce errors or improve service.' },
      { title: 'Organisational AI strategy', text: 'How AI supports your wider goals, with principles, priorities and ownership.' },
      { title: 'AI adoption roadmaps', text: 'A phased plan with quick wins, longer projects, budgets, owners and measures of success.' },
      { title: 'Workflow and process analysis', text: 'Mapping how work flows today, so we can see exactly where AI fits and where it does not.' },
      { title: 'AI technology selection', text: 'Independent comparison of platforms and vendors against your requirements and constraints.' },
      { title: 'Responsible AI governance', text: 'Policies for acceptable use, data protection, human oversight and accountability.' },
      { title: 'Data and AI implementation planning', text: 'What data you need, where it lives, how good it is, and what must happen before implementation.' },
    ],
  },
  diagram: 'readiness',
  approach: {
    heading: 'How a consulting engagement runs',
    steps: [
      { title: 'Discover', text: 'Interviews and workshops with leaders and staff to understand goals, pain points and constraints.' },
      { title: 'Assess', text: 'We review readiness across six areas and map the workflows with the most potential.' },
      { title: 'Prioritise', text: 'Opportunities are scored on value, feasibility and risk, and agreed with your leadership.' },
      { title: 'Plan', text: 'You receive a roadmap, governance recommendations and a clear first project to start.' },
    ],
  },
  audiences: ['Executives and boards', 'Government departments', 'Growing SMEs', 'NGOs and development agencies', 'Healthcare and education leaders'],
  faqs: [
    { q: 'What do we receive at the end of an assessment?', a: 'A written readiness report, a prioritised list of opportunities, and recommendations for your next steps. Roadmap engagements also include a phased plan with owners and measures.' },
    { q: 'Are you tied to any AI vendor?', a: 'Our recommendations are based on your requirements. We will tell you if a simpler or cheaper option will do the job.' },
    { q: 'We have very little data. Can we still use AI?', a: 'Often, yes. Many useful AI applications work with documents and knowledge you already have. The assessment will show what is realistic.' },
    { q: 'Can you help us write an AI policy?', a: 'Yes. Responsible AI governance, including acceptable use policies, is part of our consulting work.' },
  ],
  cta: {
    heading: 'Start with a readiness conversation',
    text: 'Book a consultation to discuss your goals. We will suggest whether an assessment, a workshop or a roadmap is the right first step.',
    primary: { label: 'Book an AI consultation', to: '/contact?type=consultation' },
    secondary: { label: 'Request a proposal', to: '/contact?type=proposal' },
  },
}
