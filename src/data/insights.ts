export type PostArt = 'testing' | 'attention' | 'landing' | 'brand' | 'creators';

export type PostBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'stats'; items: { value: string; label: string }[] };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  role: string;
  initials: string;
  art: PostArt;
  featured?: boolean;
  body: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: 'creative-testing-engine',
    title: 'The 7-day creative testing engine behind our best-performing ads',
    excerpt:
      'Most brands don’t have a creative problem — they have a testing problem. Here’s the exact weekly system we use to find winners faster and kill losers sooner.',
    category: 'Performance',
    date: '2026-11-18',
    readTime: '8 min read',
    author: 'Sofia Lindqvist',
    role: 'Head of Performance',
    initials: 'SL',
    art: 'testing',
    featured: true,
    body: [
      {
        type: 'p',
        text: 'Every scaling brand eventually hits the same wall: the ads that got you here stop working. CPMs creep up, frequency climbs, and the account that printed money last quarter suddenly looks like it forgot how. The diagnosis is rarely budget or targeting. It’s a creative pipeline that can’t keep up with the auction.',
      },
      {
        type: 'p',
        text: 'Meta and TikTok now reward novelty at a pace that makes monthly creative drops feel ancient. Our answer is not “make more ads”. It’s a weekly decision engine: a repeatable rhythm that turns messy creative output into a clear read on what to scale, what to fix and what to stop.',
      },
      { type: 'h2', text: 'The real job: one clear decision every seven days' },
      {
        type: 'p',
        text: 'Most accounts drown in data and starve for decisions. Our rule is simple: every week, the account should produce a verdict. Which two or three concepts get more budget, which get one deliberate iteration, and which get killed without ceremony. A testing system that doesn’t end in a decision is just expensive reporting.',
      },
      { type: 'h2', text: 'Day 1–2: Build around angles, not ads' },
      {
        type: 'p',
        text: 'We start with three or four customer angles — the reasons someone actually buys. For example: “my skin looks tired by 3pm”, “I want a protein drink that doesn’t taste like chalk”, “I’m tired of replacing cheap headphones”. Each angle gets two or three distinct executions, so we’re testing the idea, not the thumbnail.',
      },
      {
        type: 'list',
        items: [
          'Concept = angle → hook → proof → call to action. If you can’t write it on a sticky note, it isn’t ready to shoot.',
          'Brief at least two executions per angle — a format test and a message test — so one weak edit doesn’t kill a strong idea.',
          'Name everything with a shared convention (angle_creator_format_week) and log it in one sheet from day one.',
        ],
      },
      { type: 'h2', text: 'Day 3–5: Launch small, read fast' },
      {
        type: 'p',
        text: 'New concepts launch in a dedicated testing campaign with broad targeting and a deliberately modest budget. We want enough data to rank the concepts against each other — roughly 50 conversions or three days of spend per concept, whichever comes first. No stacked audiences, no campaign Frankensteins. Clean inputs, clean read.',
      },
      {
        type: 'p',
        text: 'While the test runs, we watch three leading indicators: hook rate (three-second video views ÷ impressions), hold rate (15-second views ÷ three-second views) and outbound click-through rate. They tell us why something is winning before the purchase data catches up.',
      },
      { type: 'h2', text: 'Day 6–7: Kill, iterate, scale' },
      {
        type: 'p',
        text: 'On day seven, every concept lands in one of three buckets. No lingering, no “let’s give it another week” unless there’s a specific reason.',
      },
      {
        type: 'list',
        items: [
          'Scale: ROAS within 15% of target, CPA at or under target, and hook rate above the account baseline. Move it into the core campaign and raise budget 20–30% every three to four days.',
          'Iterate: strong leading indicators with a weak conversion, or vice versa. A great hook and poor click-through gets a sharper first frame or new proof. Strong clicks with weak conversion gets better offer framing, a clearer guarantee or a different landing page.',
          'Kill: bottom half of the test on every leading indicator. Thank it for its service and move on. Never let a weak concept eat next week’s production budget.',
        ],
      },
      { type: 'h2', text: 'What to do with the winners' },
      {
        type: 'p',
        text: 'Winning concepts are assets, not ads. We cut five to eight variants from each winner — different first three seconds, different creator, different proof point — and feed them back into the testing campaign. Meanwhile, the core campaign runs the proven winner until frequency or CPA tells us it’s tiring. The goal is a rotating portfolio, not a lottery ticket.',
      },
      {
        type: 'quote',
        text: 'The winning concept is rarely the one that looks best in the deck. It’s the one that survives contact with the feed.',
        cite: 'Sofia Lindqvist, Head of Performance',
      },
      { type: 'h2', text: 'The habit is the advantage' },
      {
        type: 'p',
        text: 'A creative testing engine is not a hack — it’s a habit. Twenty solid concepts a month, tested cleanly and decided weekly, will outperform two “big idea” shoots almost every time. If you want a second opinion on your setup, bring your last 30 days of creative data to a growth call and we’ll show you exactly where we’d start.',
      },
    ],
  },
  {
    slug: 'attention-is-not-the-goal',
    title: 'Attention is not the goal. Here’s what to do after you get it.',
    excerpt:
      'Going viral is easy to measure and hard to bank. The brands that win turn borrowed attention into owned desire — then into revenue.',
    category: 'Strategy',
    date: '2026-10-29',
    readTime: '6 min read',
    author: 'Jordan Vale',
    role: 'Founder & Strategy Director',
    initials: 'JV',
    art: 'attention',
    body: [
      {
        type: 'p',
        text: 'Somewhere along the way, marketing convinced itself that attention is the finish line. We celebrate view counts, screenshot impression graphs, and call a million-view post a win. Then we wonder why revenue didn’t move.',
      },
      {
        type: 'p',
        text: 'Attention is the price of entry, not the prize. What a brand does in the seconds after it earns your gaze — and in the weeks after you’ve scrolled on — is where growth actually happens.',
      },
      { type: 'h2', text: 'The attention trap' },
      {
        type: 'p',
        text: 'We see the same pattern in audit after audit: a brand makes one piece of content that pops, spikes in new visitors, and then converts at half its usual rate. Views went up, revenue didn’t. When we dig in, the content was entertaining but anonymous — people remembered the joke, not the brand. Borrowed attention with no place to land.',
      },
      {
        type: 'p',
        text: 'The opposite failure is just as common: a brand obsesses over being remembered — polished brand films, a manifesto, a beautiful identity — and nobody ever sees it, because the work never earned a stop in the feed. Craft without reach is a diary entry.',
      },
      { type: 'h2', text: 'From borrowed attention to owned desire' },
      {
        type: 'p',
        text: 'The brands we admire do three jobs at once, every campaign. They don’t leave any of them to chance.',
      },
      {
        type: 'list',
        items: [
          'Frame: give people a language for what you are. AURELIA didn’t sell “clean skincare”; it sold “engineered glow”. The words do half the work.',
          'Proof: show the product doing its job in the first three seconds. Desire grows when someone can picture the after, not just admire the before.',
          'Place: make the next step obvious and frictionless — a product page built for the exact promise the ad just made, not a generic homepage.',
        ],
      },
      { type: 'h2', text: 'The 3-second, 30-second, 30-day test' },
      {
        type: 'p',
        text: 'Before we ship any campaign, we ask three questions. They’re blunt on purpose, because a campaign that fails any one of them is relying on luck.',
      },
      {
        type: 'stats',
        items: [
          { value: '3s', label: 'Do they stop? Is the first frame impossible to scroll past?' },
          { value: '30s', label: 'Do they get it? Can someone repeat what you stand for and why it matters?' },
          { value: '30d', label: 'Do they come back? Are searches, direct visits and branded mentions moving?' },
        ],
      },
      {
        type: 'p',
        text: 'Most teams only test the first question. The second lives in the landing page and the product, and the third lives in brand search, direct traffic and repeat purchase. You can’t measure a 30-day question with a three-day dashboard.',
      },
      { type: 'h2', text: 'Design the chain, not the spike' },
      {
        type: 'p',
        text: 'Every campaign we build is a chain: a hero film earns the stop, cutdowns carry the proof, creators make it feel native, search captures the demand it created, lifecycle turns the first purchase into the second, and the landing page holds the whole thing together. Each link has one job and passes the audience to the next.',
      },
      {
        type: 'quote',
        text: 'Reach without recall is just expensive entertainment.',
        cite: 'Jordan Vale, Founder & Strategy Director',
      },
      {
        type: 'p',
        text: 'So the next time a piece of content goes viral, celebrate for exactly one minute. Then ask the only question that matters: what did we build to catch the people who cared?',
      },
    ],
  },
  {
    slug: 'landing-page-anatomy',
    title: 'Anatomy of a landing page that converts at 8%',
    excerpt:
      'Your ads earn the click. Your landing page earns the order. Here are the nine components we almost never launch without.',
    category: 'CRO & Web',
    date: '2026-10-02',
    readTime: '7 min read',
    author: 'Theo Marchetti',
    role: 'Design & Web Lead',
    initials: 'TM',
    art: 'landing',
    body: [
      {
        type: 'p',
        text: 'There’s a quiet leak in most growth accounts. The ads are working — click-through rates are healthy, costs are in range — but the landing page turns interested visitors into expensive bounces. Teams respond by making more ads. The page stays exactly where it was.',
      },
      {
        type: 'p',
        text: 'A high-converting landing page isn’t a brochure. It’s an argument, built in a sequence, that makes the next click feel like the obvious decision.',
      },
      { type: 'h2', text: 'Speed is a feature' },
      {
        type: 'p',
        text: 'Before we touch a headline, we make the page fast. Every extra second of load time is a tax on ad spend you already paid. We aim for a largest contentful paint under 3.2 seconds on a mid-range phone, zero layout shift, and images sized properly the first time. Nothing else on this list matters if the visitor leaves before it renders.',
      },
      { type: 'h2', text: 'The nine-block page' },
      {
        type: 'p',
        text: 'Every page we build starts from the same skeleton, adapted to the offer. It reads like a conversation, because that’s what it is.',
      },
      {
        type: 'list',
        items: [
          'Message-matched headline: the ad’s promise, continued — not a clever new slogan that makes visitors wonder if they clicked the wrong link.',
          'Subhead with proof: one sentence that says what the product does and why it’s believable.',
          'Hero visual: the product doing its job. Motion or 3D if it clarifies, never to decorate.',
          'Three benefit blocks: outcomes in the customer’s words, each with a small proof point.',
          'Social proof at the decision point: reviews, before/after, numbers and recognisable faces near the add-to-cart.',
          'Risk reducer: guarantee, free returns, “no commitment” — whichever fear is loudest.',
          'One primary CTA, repeated: the same verb, the same colour, at every decision moment.',
          'Objection-handling FAQ: the five questions the support inbox already knows by heart.',
          'Sticky action bar on mobile: price, proof and the button, always one thumb away.',
        ],
      },
      { type: 'h2', text: 'Test the offer, not the button colour' },
      {
        type: 'p',
        text: 'Most “CRO tests” are a waste of traffic. Changing a button from purple to green teaches you almost nothing. We test in order of leverage: the offer and pricing structure, the promise in the headline, the proof and guarantee, then the layout. Visual tweaks come last.',
      },
      {
        type: 'p',
        text: 'Each test gets a one-page brief: hypothesis, primary metric, guardrail metric, minimum runtime and what decision it unlocks. If a test can’t change a decision, we don’t run it.',
      },
      {
        type: 'stats',
        items: [
          { value: '8.2%', label: 'average landing page conversion rate across our recent builds' },
          { value: '−41%', label: 'average drop in cost per order after a rebuild' },
          { value: '3.2s', label: 'largest contentful paint target on mid-range mobile' },
        ],
      },
      { type: 'h2', text: 'Make it a weekly habit' },
      {
        type: 'p',
        text: 'A landing page is never finished. We keep one meaningful test running at all times and review results in the weekly growth sprint. When a test wins, it ships to the product pages. When it loses, we write down why, so the next hypothesis starts smarter.',
      },
      {
        type: 'quote',
        text: 'A landing page shouldn’t explain the product. It should make the next click feel obvious.',
        cite: 'Theo Marchetti, Design & Web Lead',
      },
      {
        type: 'p',
        text: 'If you’re spending more than $10k a month on traffic, a two-point lift in conversion rate is the cheapest growth you’ll ever buy. Start by reading your page out loud. If it sounds like a brand talking to itself, rebuild it around the nine blocks above.',
      },
    ],
  },
  {
    slug: 'how-to-build-desire',
    title: 'Desire before demand: how to make people want your brand before they need it',
    excerpt:
      'Performance marketing harvests demand. Brands build it. The playbook for turning a good product into a brand people choose before the feed tells them to.',
    category: 'Brand',
    date: '2026-09-10',
    readTime: '7 min read',
    author: 'Mika Okafor',
    role: 'Creative Director',
    initials: 'MO',
    art: 'brand',
    body: [
      {
        type: 'p',
        text: 'Nobody wakes up wanting a better face cream, a new running shoe or a smarter speaker. They wake up with a feeling — tired, restless, bored with their own living room — and then they reach for whatever they see in the feed. The brands that win are the ones already standing there when the feeling arrives.',
      },
      {
        type: 'p',
        text: 'That’s the difference between demand capture and demand creation. Performance marketing is brilliant at capturing people already looking. Brand building creates the people who go looking — for you, by name, before anyone else gets a say.',
      },
      { type: 'h2', text: 'The desire gap' },
      {
        type: 'p',
        text: 'Most challenger brands have a product gap of months and a desire gap of years. The product is good, sometimes better. But in the customer’s head, it doesn’t yet mean anything. So price becomes the only differentiator, and discounting becomes a habit that eats margin and respect in equal measure.',
      },
      { type: 'h2', text: 'Three levers of desire' },
      {
        type: 'list',
        items: [
          'Distinctiveness: own a visual and verbal code people can recognise in half a second — a colour, a shape, a way of framing the problem. TILT’s night-running world gave people something to belong to beyond fabric specs.',
          'Meaning: take a point of view on the category. RITUAL didn’t launch another sparkling drink; it launched flavour drops as cultural moments, each with its own world and soundtrack.',
          'Ritual: give customers a way to belong and a reason to return. Unboxing, serving, sharing, repeating — the physical and digital rituals around a product are brand media that compounds.',
        ],
      },
      { type: 'h2', text: 'Make the product the hero' },
      {
        type: 'p',
        text: 'A lot of “brand” work disappears up its own aesthetic. Beautiful films, moody landscapes, a product that shows up for two seconds. We take the opposite view: the product is the hero, and the world around it exists to make the product mean more. Show it. Show what it does. Show what someone’s day looks like after they use it. Desire grows when people can picture the after.',
      },
      {
        type: 'p',
        text: 'This is also why we build campaign platforms, not one-off films. A strong world can generate a hero film, twenty cutdowns, creator briefs, page design and packaging cues — every touchpoint reinforcing the same feeling.',
      },
      { type: 'h2', text: 'Measure desire like a growth metric' },
      {
        type: 'p',
        text: 'Desire isn’t soft if you choose the right measures. We track what we call brand demand signals alongside ROAS.',
      },
      {
        type: 'list',
        items: [
          'Branded search volume and direct traffic share, week over week',
          'Share of search against your category set',
          'Full-price sell-through and average order value, not just revenue',
          'Repeat purchase rate and subscription retention',
          'Organic saves, mentions and earned creator pick-up',
        ],
      },
      {
        type: 'quote',
        text: 'Discounts rent attention. Brands own it.',
        cite: 'Mika Okafor, Creative Director',
      },
      {
        type: 'p',
        text: 'None of this means slow. Brand campaigns should run in parallel with performance tests from day one — one builds the memory, the other harvests the demand that memory creates. The compounding shows up in your blended CAC about two quarters in. Stay patient long enough to see it.',
      },
    ],
  },
  {
    slug: 'creators-are-your-media-plan',
    title: 'Creators are your media plan: the new economics of influence',
    excerpt:
      'The smartest brands aren’t buying reach — they’re building it with creators who already own the audience’s trust. How to structure partnerships that compound.',
    category: 'Social & Creators',
    date: '2026-08-21',
    readTime: '6 min read',
    author: 'Amara Boateng',
    role: 'Client Partner',
    initials: 'AB',
    art: 'creators',
    body: [
      {
        type: 'p',
        text: 'A decade ago, a media plan was a spreadsheet of placements. Today, the most efficient placement isn’t a placement at all — it’s a person whose audience has opted into hearing from them every day. Creator-led content isn’t an add-on to paid media anymore. It is the media.',
      },
      {
        type: 'p',
        text: 'But most brands still treat creators like billboards: pay, post, pray, move on. The economics change completely when you treat creators as long-term partners and their content as an owned, testable asset.',
      },
      { type: 'h2', text: 'Rented attention vs. owned relationships' },
      {
        type: 'p',
        text: 'Brand-owned channels reach the people who already follow you — a small, precious crowd. Creators let you borrow trust at scale. A single honest recommendation from someone whose taste you admire is worth more than a dozen faceless placements, because it comes with context, tone and permission.',
      },
      { type: 'h2', text: 'The three-tier creator mix' },
      {
        type: 'list',
        items: [
          'Always-on seeds: 20–40 rising creators a month receive product and a one-line territory, not a script. Most posts won’t be classics; a few will become tomorrow’s winning ads.',
          'Amplifiers: creators whose content performs get paid usage rights and whitelisting, so you can run their faces and voices as paid ads and scale only what’s already working.',
          'Anchors: a small group of long-term ambassadors who live your brand across launches and seasons. They bring consistency, story arcs and real creative partnership.',
        ],
      },
      { type: 'h2', text: 'Brief the territory, not the script' },
      {
        type: 'p',
        text: 'The fastest way to kill creator content is to send a script. Give creators a clear territory, three non-negotiables (things that must be said or shown) and complete freedom on how to say them. The best creators are the best editors of their own audience. Your job is to make the brief so clear that they can be themselves inside it.',
      },
      { type: 'h2', text: 'Treat creator content like a media asset' },
      {
        type: 'p',
        text: 'This is where most programmes leave money on the table. Every piece of creator content we commission is negotiated for paid usage, exported with clean audio and captions, cut into multiple formats, and fed into the creative testing engine. The creator post is only the first placement.',
      },
      {
        type: 'list',
        items: [
          'Agree on usage rights and whitelisting windows upfront — six to twelve months is standard for a fair fee.',
          'Tag every piece with creator codes and run holdout tests so you know what creator spend is actually adding.',
          'Repurpose winners across paid social, PDPs, email, landing pages and retail screens. One shoot, ten placements.',
        ],
      },
      {
        type: 'quote',
        text: 'People don’t share ads. They share things that made them feel something — and creators already know how to do that.',
        cite: 'Amara Boateng, Client Partner',
      },
      { type: 'h2', text: 'Start small, build the flywheel' },
      {
        type: 'p',
        text: 'You don’t need a roster of celebrities. Start with ten creators who share your audience and your standards. Measure content performance, not follower count. Pay fast, brief clearly and promote your best partners — the flywheel starts spinning faster than any single campaign ever could.',
      },
    ],
  },
];

export const postCategories = ['All', 'Strategy', 'Performance', 'Brand', 'CRO & Web', 'Social & Creators'];

export function formatPostDate(iso: string) {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${iso}T12:00:00`));
}
