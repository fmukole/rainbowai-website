// INSIGHTS AND RESOURCES
// Articles, tutorials, guides, industry insights and resources. Each entry
// becomes a page at /insights/<slug>. Newest first. Structured so a content
// management system can later supply the same fields.
//
//   type       'Article' | 'Tutorial' | 'Guide' | 'Industry insight' | 'Resource' | 'Responsible AI'
//   services, industries   tags: the article also appears on those pages
//   sample     true = starter draft written for launch; review before publishing
//   body       blocks: { type: 'p' | 'h2' | 'ul' | 'ol' | 'quote' | 'note', text or items }
//   image      { name, alt, fit } photo for the card and cover (a name from scripts/images.mjs; fit: 'contain' for graphics)
//   cover      optional 'prompt-laptop': an animated illustration used instead of the photo on the cover story
//   downloadUrl optional file for resource-type entries (put files in public/downloads)

export const insightTypes = ['Article', 'Tutorial', 'Guide', 'Industry insight', 'Resource', 'Responsible AI']

export const insights = [
  {
    slug: 'sandwich-method-better-prompts',
    image: { name: 'insight-typing-laptop', alt: 'A man typing on a laptop on a small white table, seen from above' },
    cover: 'prompt-laptop', // animated laptop shown when this is the cover story
    type: 'Tutorial',
    topic: 'Prompting',
    title: 'Better prompts with the sandwich method',
    excerpt:
      'Give the AI context, a clear task and the format you want back. A simple three-layer structure that makes everyday AI tools far more useful.',
    date: '2026-12-03',
    readTime: 4,
    sample: true,
    services: ['ai-training'],
    industries: [],
    body: [
      { type: 'p', text: 'Most disappointing AI answers come from short, vague instructions. The AI has to guess who you are, what you need and what a good answer looks like. The sandwich method removes the guessing with three layers.' },
      { type: 'h2', text: 'Layer 1: context' },
      { type: 'p', text: 'Tell the AI who it is writing for and what it needs to know. For example: “I run a small catering business in Cape Town. Our customers are mostly offices ordering lunch for meetings.”' },
      { type: 'h2', text: 'Layer 2: the task' },
      { type: 'p', text: 'Say exactly what you want done, in one or two sentences: “Write a friendly reply to a customer whose delivery arrived 30 minutes late. Apologise, explain that traffic was the cause, and offer 10% off their next order.”' },
      { type: 'h2', text: 'Layer 3: the format' },
      { type: 'p', text: 'Describe what the answer should look like: “Keep it under 100 words, use plain English, and end with my name, Thandi.”' },
      { type: 'h2', text: 'Then improve it in conversation' },
      { type: 'ul', items: ['Ask for two or three versions and choose the best one.', 'Point out what to change: “Make it warmer” or “Remove the second sentence”.', 'Save prompts that work well in a shared document so your team can reuse them.'] },
      { type: 'note', text: 'Always read the answer before you use it. AI can sound confident and still be wrong.' },
    ],
  },
  {
    slug: 'ai-marketing-tasks-to-hand-over',
    image: { name: 'insight-website-review', alt: 'Two women looking at a product website on a laptop by a large window' },
    type: 'Article',
    topic: 'Marketing',
    title: 'Five marketing tasks AI can help with this month',
    excerpt:
      'From first drafts of social posts to summarising customer feedback: practical places to start using AI in marketing, and where people must stay in charge.',
    date: '2026-12-02',
    readTime: 5,
    sample: true,
    services: ['ai-marketing', 'ai-training'],
    industries: ['business-industry'],
    body: [
      { type: 'p', text: 'Marketing teams are often small and stretched. AI will not replace good judgement about your brand and customers, but it can take a lot of the first-draft work off your plate. Here are five tasks that are safe and useful places to start.' },
      { type: 'h2', text: '1. First drafts of social media posts' },
      { type: 'p', text: 'Give the AI your key message, audience and tone, and ask for several short options. Edit the best one so it sounds like you.' },
      { type: 'h2', text: '2. Repurposing content' },
      { type: 'p', text: 'Turn a blog post into a newsletter section, three social posts and a short video script. The ideas are yours; AI does the reshaping.' },
      { type: 'h2', text: '3. Summarising customer feedback' },
      { type: 'p', text: 'Paste in anonymised reviews or survey answers and ask for the main themes, both positive and negative. Check the summary against a sample of the originals.' },
      { type: 'h2', text: '4. Campaign planning' },
      { type: 'p', text: 'Ask for a draft content calendar around a launch or season, then adjust it to your budget and channels.' },
      { type: 'h2', text: '5. Search-friendly page drafts' },
      { type: 'p', text: 'Use AI to suggest page outlines and questions your customers are likely to ask. Write the final copy with your own knowledge and real examples.' },
      { type: 'h2', text: 'Where people must stay in charge' },
      { type: 'ul', items: ['Claims about prices, results or guarantees', 'Customer testimonials (never let AI invent them)', 'Anything sensitive, political or about real people'] },
    ],
  },
  {
    slug: 'where-to-start-with-ai-small-business',
    image: { name: 'insight-project-cycle', alt: 'A hand drawing a project management cycle: design, develop, analyse and evaluate', fit: 'contain' },
    type: 'Guide',
    topic: 'Small business',
    title: 'Where to start with AI in a small business',
    excerpt:
      'Pick one repetitive task, measure how long it takes today, and test one tool against it for two weeks. A simple method for getting a first win.',
    date: '2026-12-01',
    readTime: 5,
    sample: true,
    services: ['ai-training', 'ai-automation-agents'],
    industries: ['business-industry'],
    body: [
      { type: 'p', text: 'Most small businesses do not need an AI strategy document to get started. They need one useful result that saves real time. The quickest way to get it is to start with a task you already do every week.' },
      { type: 'h2', text: '1. Choose one repetitive task' },
      { type: 'p', text: 'Look for work that is frequent, text-heavy and low-risk. Good first candidates include:' },
      { type: 'ul', items: ['Replying to common customer enquiries', 'Writing product descriptions or social media posts', 'Drafting quotes and follow-up emails', 'Summarising long supplier documents'] },
      { type: 'p', text: 'Avoid starting with anything that involves sensitive personal information, legal commitments or money moving automatically.' },
      { type: 'h2', text: '2. Measure the current effort' },
      { type: 'p', text: 'For one week, note roughly how long the task takes and how often it happens. Without this baseline you will not know whether AI actually helped.' },
      { type: 'h2', text: '3. Test one tool for two weeks' },
      { type: 'p', text: 'Use a general AI assistant or an AI feature already included in software you pay for. Write down the instructions that work well so you can reuse them. Check every output before it reaches a customer.' },
      { type: 'h2', text: '4. Decide with evidence' },
      { type: 'p', text: 'Compare the time spent before and after, and the quality of the results. If it helped, make it part of your routine and pick the next task. If it did not, you have learned something cheaply.' },
      { type: 'note', text: 'Ground rule: never paste customer personal information, passwords or confidential financial details into a public AI tool.' },
    ],
  },
  {
    slug: 'ai-acceptable-use-policy-in-an-afternoon',
    image: { name: 'insight-ai-code-editor', alt: 'A laptop screen showing the home page of an AI code editor' },
    type: 'Responsible AI',
    topic: 'Policy',
    title: 'Write a simple AI acceptable use policy in one afternoon',
    excerpt:
      'Your staff are probably already using AI. A one-page policy tells them which tools are allowed, what information must stay out, and who to ask.',
    date: '2026-11-28',
    readTime: 6,
    sample: true,
    services: ['ai-consulting-strategy', 'ai-training'],
    industries: [],
    body: [
      { type: 'p', text: 'Many organisations wait for a perfect AI strategy before saying anything to staff. Meanwhile, people use free AI tools on their own, often with work information. A short, clear acceptable use policy closes that gap quickly.' },
      { type: 'h2', text: 'What to include' },
      { type: 'ol', items: ['Purpose: why the organisation supports careful use of AI.', 'Approved tools: which AI tools staff may use for work, and on which accounts.', 'Information that must never be entered: personal information, passwords, confidential client or financial details.', 'Checking: every AI output is reviewed by a person before it is used or sent.', 'Transparency: when staff should say that AI helped produce something.', 'Contacts: who to ask, and how to report a mistake or a concern.'] },
      { type: 'h2', text: 'Keep it short' },
      { type: 'p', text: 'One or two pages is enough to start. Use plain language and real examples from your own work, so staff can apply it without interpretation.' },
      { type: 'h2', text: 'Make it stick' },
      { type: 'ul', items: ['Walk teams through it in a short session rather than only emailing it.', 'Ask staff which tasks they already use AI for, and add guidance for those.', 'Review the policy every six to twelve months, because tools change quickly.'] },
      { type: 'note', text: 'A template is a starting point. Check the final policy against POPIA and your sector’s own rules.' },
    ],
  },
  {
    slug: 'automation-workflows-agents-difference',
    image: { name: 'insight-chatbot-diagram', alt: 'Diagram of a chatbot connected to a user, natural language processing, machine learning and existing systems', fit: 'contain' },
    type: 'Article',
    topic: 'Automation',
    title: 'Automation, AI workflows and agents: what is the difference?',
    seoTitle: 'Automation vs AI Workflows vs AI Agents', // optional shorter title for search results
    excerpt:
      'Rules-based automation follows fixed steps. AI-assisted workflows add judgement at certain points. Agents plan steps themselves. Here is when to use each.',
    date: '2026-11-24',
    readTime: 6,
    sample: true,
    services: ['ai-automation-agents'],
    industries: [],
    body: [
      { type: 'p', text: 'The words automation, AI workflow and AI agent are often used as if they mean the same thing. They describe three different levels of independence, and choosing the right one affects cost, reliability and risk.' },
      { type: 'h2', text: 'Simple automation: fixed rules' },
      { type: 'p', text: 'Traditional automation follows instructions exactly: when a form arrives, save it and send a confirmation. There is no AI involved. It is cheap, predictable and ideal for steps that never change.' },
      { type: 'h2', text: 'AI-assisted workflows: AI at set points' },
      { type: 'p', text: 'Here the overall process is still fixed, but AI handles steps that involve language or judgement, such as classifying an email, summarising a document or drafting a reply. A person usually approves the AI output before it is used.' },
      { type: 'h2', text: 'AI agents: goals instead of steps' },
      { type: 'p', text: 'An agent is given a goal and a set of tools it may use. It decides which steps to take, checks results and adapts. Agents suit multi-step work that varies each time, such as compiling a report from several sources.' },
      { type: 'p', text: 'Because agents act more independently, they need clear limits: which systems they can access, what they may change, and which actions require human approval.' },
      { type: 'h2', text: 'How to choose' },
      { type: 'ul', items: ['If the steps never change, use simple automation.', 'If the steps are known but involve reading or writing, use an AI-assisted workflow.', 'If the steps change each time and the goal is clear, consider an agent with human checkpoints.'] },
      { type: 'p', text: 'The best choice is usually the simplest one that reliably does the job.' },
    ],
  },
  {
    slug: 'ai-in-clinics-start-with-admin',
    image: { name: 'insight-robot-doctor', alt: 'A humanoid robot talking with a doctor wearing a stethoscope' },
    type: 'Industry insight',
    topic: 'Healthcare',
    title: 'AI in clinics: start with admin, not diagnosis',
    excerpt:
      'The safest and quickest wins for clinics and practices are in scheduling, reminders and paperwork, well away from clinical decisions and patient records.',
    date: '2026-11-20',
    readTime: 5,
    sample: true,
    services: ['ai-implementation', 'ai-training'],
    industries: ['healthcare-education'],
    body: [
      { type: 'p', text: 'Headlines about AI in healthcare often focus on diagnosis. For most clinics and practices, the real opportunity is much closer to home: the administration that takes time away from patients.' },
      { type: 'h2', text: 'Good places to start' },
      { type: 'ul', items: ['Appointment reminders and rescheduling messages', 'Answers to common questions about hours, services and preparation', 'First drafts of internal reports, rosters and meeting notes', 'Searching internal procedures and guidelines in plain language'] },
      { type: 'h2', text: 'What to avoid at first' },
      { type: 'p', text: 'Keep AI away from diagnosis, treatment decisions and patient records until you have approved systems, clear legal advice and strong safeguards. AI supports health professionals; it does not replace their judgement.' },
      { type: 'h2', text: 'Protecting patient information' },
      { type: 'ul', items: ['Never enter patient names, ID numbers or health details into public AI tools.', 'Use organisational accounts with suitable data terms for any approved tool.', 'Train every staff member, including reception and administration, on what is allowed.'] },
      { type: 'h2', text: 'Measure the benefit' },
      { type: 'p', text: 'Track missed appointments, phone volumes or hours spent on paperwork before and after. Clear numbers make it easier to decide what to do next.' },
    ],
  },
  {
    slug: 'ai-and-beneficiary-data-ngo-checklist',
    image: { name: 'insight-laptop-handshake', alt: 'A hand reaching out of a laptop screen to shake hands with a person at a café table' },
    type: 'Responsible AI',
    topic: 'Non-profit',
    title: 'Using AI with beneficiary data: a checklist for NGOs',
    excerpt:
      'What to anonymise, how to check a tool’s data terms, and how POPIA applies when your team uses AI assistants.',
    date: '2026-11-17',
    readTime: 7,
    sample: true,
    services: ['ai-training', 'ai-consulting-strategy'],
    industries: ['non-profit-development'],
    body: [
      { type: 'p', text: 'AI assistants can save non-profit teams many hours on reports and proposals. But NGOs often hold sensitive information about vulnerable people, and that information deserves the highest level of care. This checklist helps you use AI without putting beneficiaries at risk.' },
      { type: 'h2', text: 'Before anyone uses an AI tool' },
      { type: 'ol', items: ['Agree which AI tools staff may use, and for which tasks.', 'Read each tool’s data terms: is your input used to train models, and where is it stored?', 'Prefer business or organisational plans that exclude your data from training.', 'Write a short acceptable-use guideline and share it with every staff member and volunteer.'] },
      { type: 'h2', text: 'When preparing information' },
      { type: 'ul', items: ['Remove names, ID numbers, addresses, phone numbers and photographs.', 'Replace identifying details with general descriptions, such as “a mother of three in a rural area”.', 'Be careful with small communities, where a few details can still identify someone.', 'Never enter health, HIV status, legal or immigration details into a public AI tool.'] },
      { type: 'h2', text: 'POPIA in brief' },
      { type: 'p', text: 'South Africa’s Protection of Personal Information Act (POPIA) applies whenever you process personal information, including when you paste it into an online service. Processing should be lawful, limited to its purpose and adequately secured. Information about children and special personal information, such as health data, carries additional restrictions. When in doubt, seek advice from your information officer or a legal adviser.' },
      { type: 'h2', text: 'When using AI output' },
      { type: 'ul', items: ['Check every fact, figure and quote against your own records.', 'Do not let AI invent beneficiary stories or testimonials.', 'Be transparent with donors about how you use AI if they ask.'] },
      { type: 'note', text: 'This checklist is general guidance, not legal advice.' },
    ],
  },
]
