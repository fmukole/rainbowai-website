// Home page copy that is not shared with other pages.

export const hero = {
  badge: 'AI consultancy in South Africa, working worldwide',
  lines: ['Making AI Work', 'for Everyone.'],
  statement:
    'We help organisations understand, adopt and implement Artificial Intelligence through practical training, strategic consulting, intelligent automation and custom AI-powered solutions.',
  // Words in the statement that get a coloured highlight
  highlights: ['practical training', 'strategic consulting', 'intelligent automation', 'custom AI-powered solutions'],
  // Floating interface fragments around the hero animation (illustrative)
  chips: [
    { icon: 'chat', tone: 'purple', title: 'AI assistant', text: 'Answer found in HR policy' },
    { icon: 'workflow', tone: 'teal', title: 'Automation', text: '3 steps done, 1 awaiting approval' },
    { icon: 'chart', tone: 'orange', title: 'Insight', text: 'Weekly summary ready' },
  ],
}

export const opportunity = {
  heading: 'AI can give your people hours back. Getting there is the hard part.',
  intro:
    'Most organisations already see what AI could do. What holds them back is knowing where to start, who to trust, and how to make it stick. That is the gap we close.',
  challenges: [
    {
      title: 'Not sure where to start',
      icon: 'compass',
      help: 'We map your work and point to the few places AI will make the clearest difference first.',
    },
    {
      title: 'Teams without AI skills',
      icon: 'graduation',
      help: 'Practical training, in plain English, built around the tools and tasks your people already have.',
    },
    {
      title: 'Worries about data and risk',
      icon: 'shield',
      help: 'Clear rules for privacy, accuracy and oversight, set up before anything goes live.',
    },
    {
      title: 'Tools that do not connect',
      icon: 'blocks',
      help: 'We integrate AI into your existing systems instead of adding another app nobody opens.',
    },
    {
      title: 'Pilots that never scale',
      icon: 'rocket',
      help: 'Each step has an owner, a measure of success and support after launch.',
    },
  ],
}

// A real sequence, so it is numbered on the page.
export const journey = [
  {
    title: 'Understand',
    text: 'Your leaders and teams learn what AI can and cannot do, with examples from your own sector.',
    output: 'Training and awareness sessions',
  },
  {
    title: 'Assess',
    text: 'We review your workflows, data and readiness to find the opportunities worth pursuing.',
    output: 'AI readiness assessment',
  },
  {
    title: 'Plan',
    text: 'Together we prioritise, choose suitable tools and agree on governance, budget and measures.',
    output: 'AI adoption roadmap',
  },
  {
    title: 'Implement',
    text: 'We build, integrate and automate, then help your people adopt the new way of working.',
    output: 'Working solutions in your systems',
  },
  {
    title: 'Support & improve',
    text: 'We monitor results, refine what is working and keep your team up to date as AI changes.',
    output: 'Ongoing support and optimisation',
  },
]

export const reasons = [
  {
    title: 'Practical before impressive',
    icon: 'target',
    text: 'We recommend what will be used and maintained, not the most complex option.',
  },
  {
    title: 'Plain English, always',
    icon: 'chat',
    text: 'You will understand what we propose, what it costs and why. No jargon walls.',
  },
  {
    title: 'Responsible by default',
    icon: 'shield',
    text: 'Privacy, accuracy and human oversight are designed in from the first conversation.',
  },
  {
    title: 'One partner, start to finish',
    icon: 'handshake',
    text: 'Training, strategy, build and support from the same team, so nothing gets lost in hand-overs.',
  },
  {
    title: 'Sized to your budget',
    icon: 'coins',
    text: 'Start small, prove value, then grow. Useful for a sole trader and a government department alike.',
  },
  {
    title: 'Local insight, global standards',
    icon: 'globe',
    text: 'Grounded in South African realities, ready to work with clients anywhere.',
  },
]
