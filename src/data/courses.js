// COURSES AND TRAINING PROGRAMMES
// Shown as a filterable catalogue on the AI Training page, and on any industry
// page listed in `industries`. To add a course, copy one object and edit it.
//
//   audience   used for the catalogue filter: 'everyone' | 'business' | 'public' | 'non-profit' | 'leaders' | 'professionals'
//   level      'Beginner' | 'Intermediate' | 'Leadership'
//   formats    any of 'In person', 'Live online', 'Self-paced' (self-paced = online learning platform)
//   industries industry slugs where this course should also appear
//   onlineUrl  optional: link to the course on an online learning platform, once one exists

export const courses = [
  {
    slug: 'ai-essentials',
    title: 'AI Essentials',
    audience: 'everyone',
    level: 'Beginner',
    formats: ['In person', 'Live online'],
    summary: 'A practical first course for anyone who wants to use AI tools safely and well at work.',
    learn: ['How AI assistants work, in plain English', 'Everyday tasks AI does well, and where it fails', 'What information must never be shared with AI tools'],
    industries: [],
  },
  {
    slug: 'introduction-to-ai',
    title: 'Introduction to Artificial Intelligence',
    audience: 'everyone',
    level: 'Beginner',
    formats: ['In person', 'Live online'],
    summary: 'The concepts behind AI, machine learning and generative AI, explained without jargon.',
    learn: ['Key terms you will hear in meetings', 'How AI models learn from data', 'Realistic expectations of what AI can and cannot do'],
    industries: [],
  },
  {
    slug: 'prompt-engineering',
    title: 'Prompt Engineering',
    audience: 'everyone',
    level: 'Intermediate',
    formats: ['In person', 'Live online'],
    summary: 'Write clear instructions that get reliable, useful results from AI assistants.',
    learn: ['A repeatable structure for effective prompts', 'Giving context, examples and constraints', 'Checking and improving AI output'],
    industries: [],
  },
  {
    slug: 'ai-for-business',
    title: 'AI for Business',
    audience: 'business',
    level: 'Beginner',
    formats: ['In person', 'Live online'],
    summary: 'Use AI for marketing, sales, customer service and administration in a growing business.',
    learn: ['Quick wins for small and medium businesses', 'Choosing affordable tools', 'Measuring time and money saved'],
    industries: ['business-industry'],
  },
  {
    slug: 'ai-for-non-profits',
    title: 'AI for Non-Profit Organisations',
    audience: 'non-profit',
    level: 'Beginner',
    formats: ['In person', 'Live online'],
    summary: 'Save time on proposals, reports and communications while protecting beneficiary data.',
    learn: ['Drafting proposals and donor updates with AI', 'Summarising programme data for reports', 'Responsible use of personal information'],
    industries: ['non-profit-development'],
  },
  {
    slug: 'ai-for-government',
    title: 'AI for Government',
    audience: 'public',
    level: 'Beginner',
    formats: ['In person', 'Live online'],
    summary: 'Practical, responsible AI use for public servants, from correspondence to reporting.',
    learn: ['Everyday administrative uses of AI', 'Transparency, fairness and accountability', 'Protecting citizen information'],
    industries: ['government-public-sector'],
  },
  {
    slug: 'ai-for-manufacturing',
    title: 'AI for Manufacturing',
    audience: 'business',
    level: 'Intermediate',
    formats: ['In person', 'Live online'],
    summary: 'Where AI helps on the factory floor and in the office: quality, maintenance, planning and reporting.',
    learn: ['Using production and maintenance data', 'AI for quality checks and documentation', 'Planning a manufacturing AI pilot'],
    industries: ['business-industry'],
  },
  {
    slug: 'ai-for-professionals',
    title: 'AI for Professionals',
    audience: 'professionals',
    level: 'Intermediate',
    formats: ['In person', 'Live online'],
    summary: 'For lawyers, accountants, consultants and advisers: research, drafting and analysis with AI.',
    learn: ['Research and summarisation with source checking', 'Confidentiality and professional duties', 'Building AI into client work'],
    industries: ['professional-financial-services'],
  },
  {
    slug: 'ai-for-leaders',
    title: 'AI for Management and Leadership',
    audience: 'leaders',
    level: 'Leadership',
    formats: ['In person', 'Live online'],
    summary: 'Make informed decisions about AI strategy, investment, risk and your workforce.',
    learn: ['Spotting real opportunities versus hype', 'Governance and risk for AI', 'Leading teams through change'],
    industries: [],
  },
]

export const audienceLabels = {
  everyone: 'Everyone',
  business: 'Business',
  public: 'Public sector',
  'non-profit': 'Non-profit',
  leaders: 'Leaders',
  professionals: 'Professionals',
}
