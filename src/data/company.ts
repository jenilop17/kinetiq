export type TeamMember = {
  name: string;
  role: string;
  initials: string;
  tint: 'aurelia' | 'ritual' | 'tilt' | 'halo' | 'violet';
  bio: string;
};

export const team: TeamMember[] = [
  {
    name: 'Jordan Vale',
    role: 'Founder & Strategy Director',
    initials: 'JV',
    tint: 'aurelia',
    bio: 'Ex-brand strategist turned growth obsessive. Jordan sets the thesis for every engagement — and still writes the briefs.',
  },
  {
    name: 'Mika Okafor',
    role: 'Creative Director',
    initials: 'MO',
    tint: 'ritual',
    bio: 'Film-maker at heart. Mika turns strategy into worlds people actually want to watch, remember and share.',
  },
  {
    name: 'Sofia Lindqvist',
    role: 'Head of Performance',
    initials: 'SL',
    tint: 'tilt',
    bio: 'Lives in the numbers, thinks in creative. Sofia makes media and creative answer to the same P&L.',
  },
  {
    name: 'Theo Marchetti',
    role: 'Design & Web Lead',
    initials: 'TM',
    tint: 'halo',
    bio: 'Builds the digital moments where desire becomes a decision — fast, accessible and impossible to ignore.',
  },
  {
    name: 'Amara Boateng',
    role: 'Client Partner',
    initials: 'AB',
    tint: 'violet',
    bio: 'Keeps every engagement tight, honest and moving. Your shortest route to the right person on our team.',
  },
];

export const values = [
  {
    no: '01',
    title: 'Revenue is the brief.',
    body: 'We don’t hide behind impressions or trade awards. If it doesn’t move the business, it doesn’t make the plan.',
  },
  {
    no: '02',
    title: 'Taste is a growth lever.',
    body: 'In a feed of sameness, craft is the differentiator. We sweat the frame, the word, the pause — because audiences do.',
  },
  {
    no: '03',
    title: 'Speed beats slides.',
    body: 'We ship, measure and learn every week. Momentum compounds. Committees, on the other hand, do not.',
  },
  {
    no: '04',
    title: 'One team, no hand-offs.',
    body: 'The people in the pitch are the people doing the work. Always senior, always accountable, always in your Slack.',
  },
];

export const aboutParagraphs = [
  'KINETIQ started with a simple frustration: the best creative and the sharpest media lived in different buildings. Brand agencies made beautiful things that couldn’t be measured. Performance shops bought media for creative nobody remembered. We built the studio we always wanted to hire — one senior team where positioning, storytelling, design, media and web answer to the same number.',
  'We stay deliberately small and deliberately senior. Every partner gets a strategist, a creative lead and a growth lead who know their P&L by name. No junior pods, no telephone game, no 40-page decks that could have been a conversation.',
  'Our clients are ambitious consumer brands with something to prove — from pre-launch ideas with a cult product to category leaders fighting to stay interesting. We’re not for everyone. If you want a vendor, we’re the wrong call. If you want a partner who’ll argue for the bigger idea and then prove it in the numbers, keep reading.',
];

export const milestones = [
  { year: '2019', title: 'Two people, one table', body: 'Founded in London with a belief that creative and performance belong in the same room.' },
  { year: '2021', title: 'First eight-figure partner', body: 'Scaled our first DTC brand past $10M and quietly built the playbook that became the Growth Engine.' },
  { year: '2023', title: 'One engine, three stages', body: 'Merged studio, media and web into a single team — attention, desire and conversion under one roof.' },
  { year: '2025', title: 'Across three markets', body: '120+ brands later, we’re a distributed senior team working across London, New York and wherever the work takes us.' },
  { year: '2026', title: 'The Brand Partner model', body: 'Launched embedded partnerships for market leaders who want an in-house-grade team without the headcount.' },
];

export const engagementSteps = [
  {
    no: '01',
    title: 'Diagnose',
    body: 'A 30-minute growth call and a full-funnel teardown. We find where attention leaks, where desire stalls and where revenue is hiding.',
    duration: 'Week 0',
  },
  {
    no: '02',
    title: 'Design',
    body: 'A 90-day growth plan with clear targets, creative territories and a media mix built around your unit economics — not our template.',
    duration: 'Week 1',
  },
  {
    no: '03',
    title: 'Deploy',
    body: 'Senior strategists, creatives and media buyers ship weekly sprints: launch, measure, learn and double down on what moves the number.',
    duration: 'Week 2 onward',
  },
  {
    no: '04',
    title: 'Compound',
    body: 'Every test makes the next one smarter. We widen the moat with brand, lifecycle and new channels as the numbers earn it.',
    duration: 'Ongoing',
  },
];

export const contactSteps = [
  {
    no: '01',
    title: 'Tell us the goal',
    body: 'Share where you are and where you want to be. Two minutes, no obligation.',
  },
  {
    no: '02',
    title: 'Get a free teardown',
    body: 'We review your funnel, creative and media before the call, then walk you through the three biggest opportunities we see.',
  },
  {
    no: '03',
    title: 'Leave with a plan',
    body: 'You’ll get a 90-day growth plan you can run with — whether we work together or not. Proposal within 48 hours if we’re a fit.',
  },
];

export const aboutStats = {
  note: 'A few numbers we’re proud of — and the only ones we’ll brag about.',
};
