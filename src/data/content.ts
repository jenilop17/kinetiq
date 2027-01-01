export type ArtVariant = 'aurelia' | 'ritual' | 'tilt' | 'halo';

export type CaseStudy = {
  id: string;
  client: string;
  industry: string;
  campaign: string;
  year: string;
  tags: string[];
  services: string[];
  art: ArtVariant;
  summary: string;
  challenge: string;
  approach: string[];
  metrics: { value: string; label: string }[];
  quote: { text: string; name: string; role: string };
};

export const navLinks = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
  { label: 'Pricing', href: '/pricing' },
];

export const caseStudyFilters = ['All', 'Brand', 'Creative', 'Performance', 'Launch', 'Social', 'Campaign', 'Web'];

export const clientLogos = [
  { name: 'AURELIA', style: 'serif' },
  { name: 'RITUAL', style: 'black' },
  { name: 'TILT', style: 'wide' },
  { name: 'HALO', style: 'mono' },
  { name: 'Northstar', style: 'italic' },
  { name: 'VELVET', style: 'thin' },
  { name: 'ODEON', style: 'black' },
  { name: 'Māni', style: 'serif' },
];

export const engineSteps = [
  {
    no: '01',
    key: 'ATTENTION',
    titleLead: 'Stop the',
    titleAccent: 'scroll.',
    body: 'We turn sharp insight into creative that earns attention — not just impressions. Hooks, story, motion and media working together from the very first frame.',
    metric: '3.8s',
    metricLabel: 'average video hook rate',
    tags: ['Creative strategy', 'Content engine', 'Paid social'],
  },
  {
    no: '02',
    key: 'DESIRE',
    titleLead: 'Make them',
    titleAccent: 'obsessed.',
    body: 'Positioning, story and design that make your brand feel like the only choice. We build desire into every touchpoint — from the first ad to the unboxing.',
    metric: '2.4×',
    metricLabel: 'lift in branded search',
    tags: ['Brand positioning', 'Identity & design', 'Campaign worlds'],
  },
  {
    no: '03',
    key: 'CONVERSION',
    titleLead: 'Turn it into',
    titleAccent: 'revenue.',
    body: 'Full-funnel media, high-velocity landing pages and relentless CRO. Every click is measured, every test makes the next one smarter, every dollar works harder.',
    metric: '4.2×',
    metricLabel: 'average blended ROAS',
    tags: ['Performance media', 'CRO & web', 'Lifecycle'],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'aurelia',
    client: 'AURELIA',
    industry: 'Luxury Skincare',
    campaign: 'The Glow Edit',
    year: '2026',
    tags: ['Brand', 'Creative', 'Performance'],
    services: ['Brand repositioning', 'Campaign production', 'Paid social & search', 'CRO'],
    art: 'aurelia',
    summary: 'A cult skincare formula reframed as “engineered glow” — and scaled into a category leader.',
    challenge:
      'AURELIA had a rave-worthy serum and a quiet shelf presence. Growth had plateaued, creative was fatiguing, and rising acquisition costs were eating into margin. The brand needed to feel bigger than its media budget.',
    approach: [
      'Repositioned the brand from “clean skincare” to “engineered glow” — a sharper, more ownable luxury promise.',
      'Built a cinematic content engine producing 40+ assets a month, with hooks tested weekly against revenue.',
      'Redesigned the product page and quiz, cutting the path from click to cart in half.',
      'Rebalanced media into a full-funnel mix of creator-led prospecting and high-intent search.',
    ],
    metrics: [
      { value: '+312%', label: 'revenue growth in 6 months' },
      { value: '4.8×', label: 'blended ROAS' },
      { value: '18M', label: 'organic views' },
    ],
    quote: {
      text: 'KINETIQ didn’t just make us look louder — they made us more money. Every piece of creative now has a job to do.',
      name: 'Maya Chen',
      role: 'Founder & CEO, AURELIA',
    },
  },
  {
    id: 'ritual',
    client: 'RITUAL',
    industry: 'Beverage',
    campaign: 'Pop Culture',
    year: '2026',
    tags: ['Launch', 'Social', 'Retail'],
    services: ['Launch strategy', 'Creator studio', 'Paid social', 'Retail activation'],
    art: 'ritual',
    summary: 'Three flavour drops turned into cultural moments — and a sell-out in 48 hours.',
    challenge:
      'RITUAL made a great-tasting sparkling drink in a category nobody needed another of. The brief: launch three new flavours with zero brand awareness, a modest budget and a shelf full of louder competitors.',
    approach: [
      'Launched each flavour as a limited-edition “drop” with its own world, soundtrack and creator crew.',
      'Flooded short-form with 60 creator-led videos built around one repeatable, remixable format.',
      'Turned every sell-out into a waitlist, then turned the waitlist into retail leverage.',
      'Built a real-time command centre to shift spend toward winning hooks every 48 hours.',
    ],
    metrics: [
      { value: '27M', label: 'organic views in 8 weeks' },
      { value: '6.4×', label: 'blended ROAS' },
      { value: '48h', label: 'to sell out every drop' },
    ],
    quote: {
      text: 'They turned a drinks launch into a cultural moment. We sold out three times — and retailers started calling us.',
      name: 'Elena Rossi',
      role: 'CMO, RITUAL',
    },
  },
  {
    id: 'tilt',
    client: 'TILT',
    industry: 'Performance Apparel',
    campaign: 'Run the Night',
    year: '2025',
    tags: ['Campaign', 'Community', 'Performance'],
    services: ['Campaign platform', 'Film & content', 'Community activations', 'Paid social'],
    art: 'tilt',
    summary: 'A running brand for people who hate running — repositioned around the night runners.',
    challenge:
      'TILT was another performance apparel label shouting pace and PRs at the same audience as everyone else. Growth had gone flat and full-price sell-through was slipping. They needed a reason to exist beyond fabric specs.',
    approach: [
      'Owned an untapped territory: “Run the Night” — a campaign for the after-hours running community.',
      'Built a 10-city night run series with local crews, film crews and creators embedded in each city.',
      'Created a modular content system: one hero film, 80 cutdowns and daily community stories.',
      'Paired brand media with always-on performance creative, reallocating spend weekly to winning themes.',
    ],
    metrics: [
      { value: '+214%', label: 'DTC revenue year on year' },
      { value: '3.9×', label: 'blended MER' },
      { value: '61%', label: 'new customers' },
    ],
    quote: {
      text: 'They operate like an in-house team with better taste and more urgency. The first campaign paid for the entire year.',
      name: 'Marcus Hale',
      role: 'Head of Growth, TILT',
    },
  },
  {
    id: 'halo',
    client: 'HALO',
    industry: 'Consumer Tech',
    campaign: 'Home, Reimagined',
    year: '2025',
    tags: ['Brand', 'Web', 'Performance'],
    services: ['Positioning', '3D & motion', 'Landing page system', 'Performance media'],
    art: 'halo',
    summary: 'A smart speaker that finally felt as desirable as the home it lived in.',
    challenge:
      'HALO’s speaker out-performed the competition on specs and lost on desire. People compared it on price, demos didn’t convert, and the brand looked like a gadget instead of a design object. CAC was climbing fast.',
    approach: [
      'Repositioned HALO as a design object first and a smart speaker second — “Home, Reimagined”.',
      'Led with cinematic, demo-first creative that showed the feeling of a HALO home in the first three seconds.',
      'Built a modular landing page system with interactive 3D product views and social proof at the decision point.',
      'Rebuilt the paid account around qualified traffic, value-based bidding and weekly CRO experiments.',
    ],
    metrics: [
      { value: '−42%', label: 'cost per acquisition' },
      { value: '5.2×', label: 'return on ad spend' },
      { value: '2.4M', label: 'launch film views' },
    ],
    quote: {
      text: 'We’d cycled through three agencies. KINETIQ was the first team that treated our P&L like their own.',
      name: 'Priya Nair',
      role: 'VP Marketing, HALO',
    },
  },
];

export const stats = [
  { value: 180, prefix: '$', suffix: 'M+', decimals: 0, label: 'Client revenue influenced' },
  { value: 4.2, prefix: '', suffix: '×', decimals: 1, label: 'Average blended ROAS' },
  { value: 120, prefix: '', suffix: '+', decimals: 0, label: 'Ambitious brands scaled' },
  { value: 14, prefix: '', suffix: '', decimals: 0, label: 'Industry awards & features' },
];

export type ServiceIcon = 'compass' | 'spark' | 'bolt' | 'cursor' | 'orbit';

export type Service = {
  no: string;
  icon: ServiceIcon;
  title: string;
  desc: string;
  bullets: string[];
  span: 'wide' | 'mid' | 'third';
  /** One-line outcome used on the services page */
  outcome: string;
  deliverables: string[];
  timeline: string;
};

export const services: Service[] = [
  {
    no: '01',
    icon: 'compass',
    title: 'Brand Strategy & Identity',
    desc: 'Positioning, messaging and a visual world that makes you the obvious choice — not just another option.',
    bullets: ['Positioning & narrative', 'Visual identity', 'Launch strategy'],
    span: 'wide',
    outcome: 'A sharp position, a story people repeat, and an identity that looks like the category leader you intend to be.',
    deliverables: [
      'Brand audit & category landscape',
      'Positioning & value proposition',
      'Messaging architecture & tone of voice',
      'Naming & tagline exploration',
      'Visual identity system & guidelines',
      'Launch & rollout playbook',
    ],
    timeline: '4–8 weeks',
  },
  {
    no: '02',
    icon: 'spark',
    title: 'Creative & Content Studio',
    desc: 'Campaigns, film, photo, motion and UGC built to stop thumbs at scale. Made to be watched, made to sell.',
    bullets: ['Campaign concepts', 'Film & photo production', 'Motion & 3D', 'Creator content'],
    span: 'mid',
    outcome: 'A steady stream of films, ads and social content that stops thumbs, holds attention and sells.',
    deliverables: [
      'Campaign platforms & big ideas',
      'Hero films & cutdown systems',
      'Art direction, photography & motion',
      'Modular ad creative built for testing',
      'Creator & UGC briefs',
      'Always-on content calendars',
    ],
    timeline: 'Per campaign or ongoing',
  },
  {
    no: '03',
    icon: 'bolt',
    title: 'Performance Media',
    desc: 'Paid social, search and shopping managed as one compounding revenue system — not a collection of channels.',
    bullets: ['Meta, TikTok & Google', 'Creative testing', 'Media planning'],
    span: 'third',
    outcome: 'Every dollar working harder, with a clear read on what’s driving revenue and what’s just making noise.',
    deliverables: [
      'Account audit & media plan',
      'Meta, TikTok, Google & YouTube',
      'Creative testing roadmap',
      'Audience & exclusion strategy',
      'Weekly optimisation sprints',
      'Live performance dashboard',
    ],
    timeline: 'Ongoing · 90-day minimum',
  },
  {
    no: '04',
    icon: 'cursor',
    title: 'Web & Digital Experiences',
    desc: 'High-velocity landing pages, ecommerce and interactive experiences engineered to turn clicks into customers.',
    bullets: ['Shopify & headless web', 'CRO & A/B testing', 'Interactive & 3D'],
    span: 'third',
    outcome: 'Fast, beautiful landing pages and stores engineered to turn attention into checkout.',
    deliverables: [
      'Landing page strategy & copy',
      'Design & build (Shopify / headless)',
      'Interactive 3D & motion',
      'Quiz, bundle & offer flows',
      'A/B testing programme',
      'Speed & SEO fundamentals',
    ],
    timeline: '3–6 weeks',
  },
  {
    no: '05',
    icon: 'orbit',
    title: 'Social & Lifecycle',
    desc: 'Always-on content, creator partnerships and retention flows that keep the flywheel spinning long after the click.',
    bullets: ['Organic social', 'Email & SMS', 'Loyalty & subscriptions'],
    span: 'third',
    outcome: 'A flywheel that keeps earning attention and repeat revenue long after the first click.',
    deliverables: [
      'Organic social strategy & calendars',
      'Community management playbooks',
      'Creator partnership programmes',
      'Email & SMS flows',
      'Loyalty & subscription experiences',
      'Retention reporting & testing',
    ],
    timeline: 'Ongoing',
  },
];

export const testimonials = [
  {
    quote:
      'KINETIQ didn’t just make us look louder — they made us more money. Every piece of creative now has a job to do, and we can see exactly what’s working.',
    name: 'Maya Chen',
    role: 'Founder & CEO',
    company: 'AURELIA',
    initials: 'MC',
    tint: 'aurelia',
    results: [
      { value: '+312%', label: 'revenue growth' },
      { value: '4.8×', label: 'blended ROAS' },
    ],
  },
  {
    quote:
      'They operate like an in-house team with better taste and more urgency. The first campaign paid for the entire year.',
    name: 'Marcus Hale',
    role: 'Head of Growth',
    company: 'TILT',
    initials: 'MH',
    tint: 'tilt',
    results: [
      { value: '+214%', label: 'DTC revenue' },
      { value: '3.9×', label: 'blended MER' },
    ],
  },
  {
    quote:
      'We’d cycled through three agencies. KINETIQ was the first team that treated our P&L like their own — and the numbers proved it.',
    name: 'Priya Nair',
    role: 'VP Marketing',
    company: 'HALO',
    initials: 'PN',
    tint: 'halo',
    results: [
      { value: '−42%', label: 'cost per acquisition' },
      { value: '5.2×', label: 'return on ad spend' },
    ],
  },
];

export type PricingTier = {
  name: string;
  tagline: string;
  price: string;
  priceNote: string;
  features: string[];
  cta: string;
  featured?: boolean;
  bestFor: string;
};

export const pricingTiers: PricingTier[] = [
  {
    name: 'Launch Sprint',
    tagline: 'For new brands and big ideas that need momentum yesterday.',
    price: '$6k',
    priceNote: 'from · one-off project · 4 weeks',
    features: [
      'Brand positioning & messaging',
      'Visual identity refresh',
      'Conversion landing page',
      '12 launch-ready creative assets',
      '30-day paid social launch plan',
      'Weekly strategy calls',
    ],
    cta: 'Start a sprint',
    bestFor: 'launch',
  },
  {
    name: 'Growth Engine',
    tagline: 'For scaling brands ready to turn spend into serious, predictable revenue.',
    price: '$12k',
    priceNote: 'from · per month · 90-day minimum',
    features: [
      'Full-funnel growth strategy',
      'Dedicated creative studio (20+ assets/mo)',
      'Paid social, search & shopping',
      'CRO & landing page testing',
      'Email & SMS lifecycle flows',
      'Live reporting dashboard',
      'Senior strategist + weekly sprints',
    ],
    cta: 'Scale my brand',
    featured: true,
    bestFor: 'scale',
  },
  {
    name: 'Brand Partner',
    tagline: 'For market leaders who want an embedded growth team without the headcount.',
    price: 'Custom',
    priceNote: 'from · 6-month partnership',
    features: [
      'Everything in Growth Engine',
      'Big-brand campaigns & 3D experiences',
      'Influencer & creator partnerships',
      'Multi-market / multi-brand rollout',
      'Quarterly planning & board reporting',
      'Priority access to our senior team',
    ],
    cta: 'Book a strategy call',
    bestFor: 'partner',
  },
];

export const pricingIncludes = [
  'Senior team, no hand-offs to juniors',
  'Live reporting dashboard',
  'Shared Slack channel',
  'No long lock-ins',
];

export const faqs = [
  {
    q: 'How fast will we see results?',
    a: 'Creative testing starts in week one. Most partners get their first meaningful read on performance inside 30 days, with compounding gains from month two onward. We set targets together in your 90-day growth plan so there are no mystery metrics.',
  },
  {
    q: 'Do you work with our existing in-house team?',
    a: 'Constantly. We plug into your team as the strategy, creative or performance layer you’re missing — or all three. You get a dedicated strategist and a shared Slack channel, and we make your team’s work better, not redundant.',
  },
  {
    q: 'What kinds of brands do you work with?',
    a: 'Ambitious consumer brands — DTC, beauty, beverage, apparel, consumer tech and hospitality — usually somewhere between $500k and $50M in revenue. If you’re pre-launch with a strong idea, the Launch Sprint was built for you.',
  },
  {
    q: 'Is there a minimum ad spend?',
    a: 'For full-funnel media management we typically need at least $15k per month in working media to make a meaningful dent. Brand, creative and web engagements have no minimum spend.',
  },
  {
    q: 'Who actually does the work?',
    a: 'The senior people you meet in the pitch. We stay deliberately small and senior — every account is led by a strategist with 8+ years of experience, supported by specialist creatives, media buyers and developers. No hand-offs to a junior pod.',
  },
  {
    q: 'What happens on the growth call?',
    a: 'Thirty minutes, zero pitch theatre. We’ll tear down your funnel live, show you the three biggest opportunities we see, and leave you with a plan you can run with whether we work together or not. If we’re a fit, you’ll get a proposal within 48 hours.',
  },
];

export const goalOptions = [
  'Scale DTC revenue',
  'Launch a new brand',
  'Rebuild our identity',
  'Fix our paid media',
  'Get more qualified leads',
  'Something else',
];

export const revenueOptions = [
  'Pre-launch / under $250k',
  '$250k – $1M',
  '$1M – $5M',
  '$5M – $20M',
  '$20M+',
  'Prefer not to say',
];

export const budgetOptions = ['Under $6k', '$6k – $12k', '$12k – $25k', '$25k+', 'Not sure yet'];

export const timelineOptions = ['As soon as possible', 'Next 1–2 months', 'This quarter', 'Just exploring'];
