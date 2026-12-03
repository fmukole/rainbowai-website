// ABOUT PAGE CONTENT
// Mission, vision and values below are DRAFT wording for the owner to confirm.
// Team members and credentials: edit the entries in `team` and `credentials`.
// While they are empty, a "to be added" box shows only if site.showPlaceholders is true.

export const about = {
  intro:
    'RAINBOWAI is a full-service Artificial Intelligence agency based in South Africa. We help individuals and organisations understand AI, decide where it fits, put it to work and keep it working well.',
  whoWeAre: [
    'We bridge the gap between fast-moving AI technology and the real needs of people and organisations. Our work covers the whole journey: training and education, strategy and consulting, implementation, automation and custom development, and ongoing support.',
    'We work with individuals and professionals, small businesses, large enterprises, government departments, healthcare and education institutions, and non-profit organisations, in South Africa and internationally.',
  ],
  mission: 'To make Artificial Intelligence understandable, accessible and genuinely useful for every person and organisation we work with.',
  vision: 'A future in which organisations of every size use AI confidently and responsibly, so that its benefits reach everyone, not only the few.',
  values: [
    { title: 'Practical', icon: 'target', text: 'We judge AI by the problems it solves, not by how impressive it sounds.' },
    { title: 'Plain-spoken', icon: 'chat', text: 'We explain clearly, avoid jargon and tell clients when AI is not the answer.' },
    { title: 'Responsible', icon: 'shield', text: 'We protect people’s information and keep humans accountable for important decisions.' },
    { title: 'Inclusive', icon: 'users', text: 'We design for different budgets, skills, languages and sectors.' },
    { title: 'Always learning', icon: 'graduation', text: 'AI changes quickly. We keep learning, and help our clients do the same.' },
    { title: 'Accountable', icon: 'checklist', text: 'We agree measures of success upfront and report honestly against them.' },
  ],
  approach: [
    { title: 'People before technology', text: 'We start with the people doing the work, their goals and frustrations, then look for where AI can help.' },
    { title: 'Start small, prove value', text: 'A focused pilot with clear measures beats a large programme built on assumptions.' },
    { title: 'Humans stay in control', text: 'AI drafts, sorts and suggests. People review, decide and remain accountable.' },
    { title: 'Build skills, not dependency', text: 'We train your people so you understand and can manage what we deliver.' },
  ],
  whyPractical:
    'Many organisations have tried AI tools and found the results disappointing, or have been put off by hype and fear. The value of AI is not in the technology itself, but in applying it carefully to real work: the report that takes a day instead of a week, the enquiry answered at night, the officer who finds the right policy in seconds. Practical AI is AI that people use, trust and benefit from.',
  responsible: [
    { title: 'Privacy and data protection', text: 'Personal information is handled in line with POPIA and the client’s own policies, using tools with suitable data terms.' },
    { title: 'Human oversight', text: 'Decisions that affect people, money, health, safety or rights are made by accountable people.' },
    { title: 'Transparency', text: 'Clients and their stakeholders know where and how AI is used.' },
    { title: 'Accuracy', text: 'AI output is checked, and systems are tested with real examples before going live.' },
    { title: 'Fairness', text: 'We look for bias and unequal effects, especially where AI touches the public or vulnerable groups.' },
    { title: 'Security', text: 'Access is limited to what each tool needs, and activity is logged.' },
  ],
  accessible: [
    { title: 'Affordable entry points', text: 'Training sessions and small pilots that let organisations start without large budgets.' },
    { title: 'Plain-language learning', text: 'Courses designed for people with no technical background.' },
    { title: 'Support for non-profits', text: 'Approaches suited to the budgets and responsibilities of NGOs and NPOs.' },
    { title: 'Local context', text: 'Examples, regulations and realities from South Africa, alongside international good practice.' },
  ],
  // photo: a name from scripts/images.mjs
  team: [
    { name: 'Geoffrey Benson', role: 'Chief Executive Officer', short: 'CEO', photo: 'team-geoffrey-benson', tone: 'purple' },
    { name: 'Kaniki Mandinda', role: 'Chief Technology Officer', short: 'CTO', photo: 'team-kaniki-mandinda', tone: 'blue' },
    { name: 'Fwamba Mukole', role: 'Head of Training and Development', short: 'Training', photo: 'team-fwamba-mukole', tone: 'teal' },
    { name: 'Shureim Shahid', role: 'Head of Marketing', short: 'Marketing', photo: 'team-shureim-shahid', tone: 'pink' },
  ],
  credentials: [], // { title, detail }  e.g. qualifications, certifications, memberships, partnerships
}
