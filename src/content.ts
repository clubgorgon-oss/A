// Every string, figure and piece of seed data on the site lives here.
// Change the studio's name, projects, people and copy in this one file.

export const SITE = {
  name: 'KLN Works',
  short: 'KLN',
  role: 'Strategic branding and commercial creative',
  email: 'hello@klnworks.com',
  phone: '+971 50 735 9072',
  offices: [
    { city: 'GCC', lines: ['Selected European engagements'], hours: 'From vision to market' },
  ],
  social: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
  ],
}

// ---------------------------------------------------------------------------
// Photography. Every image on the site is picked by key from this one map, so
// swapping an image means changing `src` (a file in public/images or any URL)
// and `alt` here.


// ---------------------------------------------------------------------------
// Navigation

export const NAV = [
  { to: '/expertise', label: 'Expertise' },
  { to: '/#work', label: 'Work' },
  { to: '/studio', label: 'Studio' },
  { to: '/#portfolio', label: 'Portfolio' },
  { to: '/contact', label: 'Contact' },
] as const


// ---------------------------------------------------------------------------
// Home page

export const HOME = {
  title: ['Make the vision', 'unmistakable.'],
  explore: 'Explore our expertise',
  portfolio: 'Get the portfolio',
  stats: [
    { value: 3, unit: '', label: 'Connected disciplines' },
    { value: 4, unit: '', label: 'Stages in our method' },
    { value: 2, unit: '', label: 'Market regions' },
  ],
  bigWord: ['KLN', 'Works'],
  approach: {
    label: 'One idea. Many encounters.',
    lead: 'A project can be extraordinary on paper — and still lose what makes it distinct when its identity, campaigns, brochures and sales materials tell different stories.',
    rest: 'The market should encounter one clear idea, wherever it meets the brand.',
    tags: [
      { label: 'Strategy', tone: 'signal' as const },
      { label: 'Identity', tone: 'outline' as const },
      { label: 'Commercial creative', tone: 'ink' as const },
    ],
    cards: [
      { value: 3, unit: '', label: 'Connected disciplines' },
      { value: 4, unit: '', label: 'Stages in our method' },
      { value: 2, unit: '', label: 'Market regions' },
    ],
    bigLabel: 'Disciplines, one idea',
    bigValue: 3,
    bigUnit: '',
  },
  cta: {
    title: ['Tell us what', 'you’re building'],
    body: 'A new development, a changing business or a more ambitious market position starts with a conversation. Tell us where you’re heading.',
    button: 'Discuss a project',
  },
}

// ---------------------------------------------------------------------------
// Studio page

export const STUDIO = {
  title: ['A clear idea', 'is where great work begins.'],
  intro:
    'KLN Works partners with founders and leadership teams who have something meaningful to build. We invest in understanding what makes a business or development distinct, then define a strategic direction and translate it into considered brand and commercial work.',
  body: 'Our approach joins business thinking and creative judgment. A brand should do more than look impressive on one screen: its story and identity should make sense wherever people encounter it.',
  stats: [
    { value: 3, unit: '', label: 'Connected disciplines' },
    { value: 4, unit: '', label: 'Stages in our method' },
    { value: 2, unit: '', label: 'Market regions' },
  ],
  methodLabel: 'Our method',
  methodTitle: 'We start with the business, not a style.',
  method: [
    { title: 'Understand', body: 'Listen to leadership, study the market and define the problem worth solving.' },
    { title: 'Define', body: 'Agree on the positioning, the story and the principles guiding the work.' },
    { title: 'Build', body: 'Translate that direction into a recognisable identity system.' },
    { title: 'Deliver', body: 'Apply it to the approved market-facing materials and hand it over clearly.' },
  ],
  convictionTitle: 'Good design is not the first decision.',
  convictionBody:
    'Before we choose the colours, typography or imagery, we want to understand what the business needs to communicate and why the market should care. That conviction shapes the strategy and every creative decision that follows.',
  where: 'GCC / Selected European engagements',
}

// ---------------------------------------------------------------------------
// Expertise page

export const SERVICES = [
  {
    title: 'Brand strategy',
    lead: 'Find the idea.',
    body: 'We go beyond a questionnaire to understand the business, the audience and the market. Through research and leadership conversations, we develop the position, narrative and message that give the work purpose.',
    items: ['Leadership and stakeholder discovery', 'Market and audience research', 'Competitive context', 'Positioning and narrative', 'Naming and brand architecture'],
  },
  {
    title: 'Brand identity',
    lead: 'Make it recognisable.',
    body: 'We develop a visual identity with the character and consistency to stand apart: typography, colour, logo, imagery, art direction and agreed applications built as one usable system.',
    items: ['Logo and symbol', 'Typography and palette', 'Graphic language and art direction', 'Core applications and system rules', 'Practical brand guidelines'],
  },
  {
    title: 'Commercial creative',
    lead: 'Bring it into the world.',
    body: 'We translate the identity into campaigns and materials people actually encounter — from project brochures and sales presentations to launch communications and selected digital or outdoor creative.',
    items: ['Campaign concepts and key visuals', 'Launch and social creative', 'Brochures and sales presentations', 'Outdoor and sales collateral', 'CGI, film and web when separately scoped'],
  },
]

export const PROCESS = [
  { title: 'Understand', note: 'Discovery, stakeholder interviews and market research.', body: 'Listen to leadership, study the market and define the problem worth solving.' },
  { title: 'Define', note: 'Positioning, story and the principles that guide the work.', body: 'Agree on the positioning, the story and the principles guiding the work.' },
  { title: 'Build', note: 'Identity system, applications and guidelines.', body: 'Translate that direction into a recognisable identity system.' },
  { title: 'Deliver', note: 'Approved market-facing materials, handed over clearly.', body: 'Apply it to the approved market-facing materials and hand it over clearly.' },
]

export const FAQS = [
  { q: 'What kinds of projects do you work on?', a: 'Our focus is real estate developments and ambitious businesses preparing a launch, repositioning or significant commercial move. We assess the fit around the business objective, timing and scope.' },
  { q: 'When should we involve KLN in a development?', a: 'Ideally before project positioning and market-facing identity are fixed. We can also review an existing brand and identify where new creative or greater consistency may be useful.' },
  { q: 'Can you work with an existing brand instead of creating a new one?', a: 'Yes. The first step is understanding what is already working, what needs to change and whether the challenge calls for strategy, identity or an application of the current system.' },
  { q: 'Do you handle branding only, or also launch materials?', a: 'We work across brand strategy, brand identity and commercial creative. Depending on the brief, that may include campaigns, brochures, presentations, outdoor and digital creative. Exact quantities and production requirements are scoped separately.' },
  { q: 'Can you create websites, films, CGI or visualisation?', a: 'These may be included through an explicitly scoped specialist engagement. We confirm available production resources, technical requirements, deliverables and fees before making commitments.' },
  { q: 'How does a KLN engagement begin?', a: 'We begin with a conversation about the business, audience, objectives, timeline and decision process. If there is a strong fit, we recommend a scope, milestones and commercial arrangement for approval.' },
  { q: 'How long does the work take?', a: 'Timelines depend on the project, the decisions required and what needs to be produced. We agree the work plan, review points and final delivery milestones before the engagement starts.' },
  { q: 'Can you work alongside our internal marketing or sales teams?', a: 'Yes. We can align the strategic direction and agreed creative materials with the people responsible for bringing the brand into the market. Roles, inputs and approvals are defined at the outset.' },
  { q: 'Do you guarantee sales, enquiries or project absorption?', a: 'No creative partner can responsibly guarantee those outcomes without controlling the many commercial factors that influence them. We agree the strategic and creative deliverables and, where relevant, how the work can be evaluated.' },
  { q: 'Who owns the final creative work?', a: 'Usage rights, transfer of approved deliverables and any third-party licensing are set out in each project’s agreement and handover terms.' },
]

// ---------------------------------------------------------------------------
// Start a project (the brief form)

export const BRIEF = {
  steps: ['Project', 'Scope', 'You', 'Review'],
  typologies: [
    'A development before launch',
    'A business that has outgrown its brand',
    'Communications that need one story',
    'Something else',
  ],
  stages: ['Before launch', 'A brand repositioning', 'A consistency review', 'Just exploring'],
  budgets: ['Under $25k', '$25k to $75k', '$75k to $150k', 'Over $150k', 'Not sure yet'],
  timelines: ['Within a month', 'In one to three months', 'Later this year', 'Not sure yet'],
  sources: ['A friend or client', 'Press', 'Instagram', 'Search', 'Other'],
}

export const FOOTER = {
  pitch: 'Strategic branding and commercial creative. From vision to market.',
}

// ---------------------------------------------------------------------------
// Media. The studio's looped films live in public/media (no stills are used).
// Originals are kept untouched in assets-original/ and "NEW VIDEOS/".
// No client project is shown on the site: the portfolio is sent on request.

const f = (folder: string, file: string) => encodeURI(`/media/${folder}/${file}`)

export const MEDIA = {
  // The studio's looped films (public/media/<group>/; raw drops and masters in assets-original/videos), each used ONCE.
  // `skin` is the cursor shape that film wears (components/Cursor.tsx); `note` is its caption. No stills are used.
  // KLN itself: the figure in the hood. One opens the home page, the other closes it.
  klnFront: { video: f('KLN', 'kln-veil-front.mp4'), skin: 'globe', label: 'Nº 03 Veil', note: 'Nº 03 / Veil' },
  klnProfile: { video: f('KLN', 'kln-veil-profile.mp4'), skin: 'globe', label: 'Veil, in profile', note: 'Nº 03 / Veil, in profile' },
  // Monolith: the woman in the jacket, black and white, commercial edge
  composure: { video: f('Woman Jacket', 'portrait-composure.mp4'), skin: 'keyline', label: '01 / Composure', note: '01 / Composure' },
  standing: { video: f('Woman Jacket', 'portrait-standing.mp4'), skin: 'ruler', label: '02 / Presence', note: '02 / Presence' },
  seated: { video: f('Woman Jacket', 'portrait-seated.mp4'), skin: 'plumb', label: '03 / Poise', note: '03 / Poise' },
  // Unseen: the woman in the hat, the aesthetic, high-end end of the studio
  hatIdentity: { video: f('Woman hat', 'hat-identity.mp4'), skin: 'glitch', label: 'Identity withheld', note: 'Subject_01 / Identity withheld' },
  hatContact: { video: f('Woman hat', 'hat-contact-sheet.mp4'), skin: 'viewfinder', label: 'Contact sheet', note: 'Subject_02 / Contact sheet' },
  hatTable: { video: f('Woman hat', 'hat-table.mp4'), skin: 'tag', label: 'Hush', note: 'Subject_03 / Table study' },
  // Rare: the woman in the glasses, hard light, black label
  glassesLabel: { video: f('Woman Glasses', 'glasses-black-label.mp4'), skin: 'blade', label: 'Black label', note: 'Subject_04 / Black label' },
  glassesEqual: { video: f('Woman Glasses', 'glasses-no-equal.mp4'), skin: 'mirror', label: 'No equal', note: 'Subject_05 / No equal' },
  glassesNot: { video: f('Woman Glasses', 'glasses-not-for-everyone.mp4'), skin: 'no', label: 'Not for everyone', note: 'Subject_06 / Not for everyone' },
  processGallery: { video: f('Process', 'gallery.mp4'), skin: 'globe', label: 'The gallery', note: '01 / The gallery' },
  processPortrait: { video: f('Process', 'portrait-study.mp4'), skin: 'globe', label: 'Portrait study', note: '02 / Portrait study' },
  processDirection: { video: f('Process', 'brand-direction.mp4'), skin: 'globe', label: 'Brand direction', note: '03 / Brand direction' },
  processMaterials: { video: f('Process', 'material-study.mp4'), skin: 'globe', label: 'Material study', note: '04 / Material study' },
  processArchitecture: { video: f('Process', 'architecture.mp4'), skin: 'globe', label: 'Architecture', note: '05 / Architecture' },
  processDrawing: { video: f('Process', 'architectural-study.mp4'), skin: 'globe', label: 'Architectural study', note: '06 / Architectural study' },
  processStone: { video: f('Process', 'light-and-stone.mp4'), skin: 'globe', label: 'Light and stone', note: '07 / Light and stone' },
}

/**
 * The work: three series of three films. The home page shows ONE film per series (`lead`); the series page
 * (/work/:slug) holds the other two (`more`). Each film has its own cursor (components/Cursor.tsx).
 */
export const WORK = {
  eyebrow: 'Selected work',
  title: ['Three series.', 'Nine films.'],
  body: 'Our own creative, made to show how far a point of view can be pushed. One film from each series is here; open a series for the rest. The full client portfolio is sent on request.',
  series: [
    {
      slug: 'monolith',
      no: '01',
      name: 'Monolith',
      title: ['Standing still,', 'holding the room.'],
      line: 'Black and white, cut with one red line.',
      body: 'Figures in black and white and crimson who hold a room by standing still. Restraint, presence and a sharp point of view.',
      lead: 'composure',
      more: ['standing', 'seated'],
    },
    {
      slug: 'unseen',
      no: '02',
      name: 'Unseen',
      title: ['Seen,', 'never read.'],
      line: 'Faces half hidden, type that comes and goes.',
      body: 'The aesthetic end of the studio. Shadow, texture and type that arrives like a signal and leaves again, so the idea is felt before it is read.',
      lead: 'hatIdentity',
      more: ['hatContact', 'hatTable'],
    },
    {
      slug: 'rare',
      no: '03',
      name: 'Rare',
      title: ['Not for', 'everyone.'],
      line: 'Hard light, black label, one red mark.',
      body: 'Hard light, sharp lines and a single red mark. Brand films for work that is not meant for everyone, and does not apologise for it.',
      lead: 'glassesNot',
      more: ['glassesLabel', 'glassesEqual'],
    },
  ],
} as const

export const PORTFOLIO = {
  eyebrow: 'The portfolio',
  title: ['Our portfolio,', 'in your inbox.'],
  body: 'Get in touch and we will send you the KLN Works portfolio.',
  label: 'Your email',
  placeholder: 'name@company.com',
  button: 'Send me the portfolio',
  note: 'We will use your email to send the portfolio and to follow up about it.',
  success: 'Thank you. We have your request and will send the portfolio to',
}
