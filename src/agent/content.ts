// Copy for the Agent Network pages. Programme numbers here must match the backend
// (pitchBackend/src/modules/agent/agent.helpers.ts AGENT_RULES and the tier table).

export const TIERS = [
  { name: 'Standard', owners: '1–4', rate: '5%' },
  { name: 'Growth', owners: '5–14', rate: '7%' },
  { name: 'Elite', owners: '15+', rate: '10%' },
];

export const HOW_IT_WORKS = [
  { title: 'Apply', body: 'Fill in the short application. Our team reviews it and emails you when you are approved.' },
  { title: 'Onboard a pitch owner', body: 'Help a pitch owner who isn\'t on PitchLink yet register in the PitchLink Host app with their own email.' },
  { title: 'The owner adds venues', body: 'The owner lists their venues and pitches in the Host app themselves. You never add venues.' },
  { title: 'Link the owner', body: "Enter the owner's email in your portal. They get a 6-digit code by email; enter it to confirm you're their agent." },
  { title: 'Earn for life', body: "You earn your tier's percentage of PitchLink's net revenue on every paid booking at all the owner's venues, for as long as they're on PitchLink, straight into your wallet." },
];

/** Illustrative only: real deductions vary per booking and per venue. */
export const EXAMPLE = {
  gmv: 2_250_000,
  platformRate: 10,
  platformCommission: 225_000,
  deductions: 33_750,
  netRevenue: 191_250,
  agentRate: 5,
};

/** Why an agent's payout is a share of PitchLink's net revenue, not of the pitch price. */
export const NET_REVENUE_EXPLAINER = {
  intro: "As a PitchLink Agent, you earn a percentage of the net revenue PitchLink makes from completed, paid bookings at the venues linked to your account, based on your current tier.",
  reasons: [
    { title: 'Payment processing fees', body: "Players pay the listed booking price without extra checkout surcharges. Third-party payment gateway fees are deducted first, so your percentage applies to what PitchLink actually nets, not the raw booking amount." },
    { title: 'Venue-specific terms', body: "Different pitches can have different commercial arrangements with PitchLink, which also affects the net revenue generated per booking." },
  ],
  summary: "In short: whenever your pitches get paid bookings, PitchLink takes its net cut and automatically credits your tier share to your agent balance.",
  example: "For example, if PitchLink's net revenue from a booking is ₦100 and your tier is 10%, you earn ₦10.",
};

/** The programme rules every applicant accepts. Keep in step with the PRD's business rules. */
export const RULES: { title: string; body: string }[] = [
  { title: 'Approval first', body: 'You can only sign in and link pitch owners after PitchLink approves your application.' },
  { title: 'What you earn', body: "Your tier's percentage of PitchLink's net revenue from paid bookings at your owners' venues: what PitchLink keeps after payment processing fees and other charges. It is not a percentage of the booking amount or the owner's revenue." },
  { title: 'Per owner, for life', body: "Commission covers every venue and pitch the owner has or adds, from the day you link them, with no end date. It stops only if PitchLink unlinks the owner, for example for a breach of these rules." },
  { title: 'Only new owners', body: 'Link owners within 30 days of them registering in the Host app. Owners who were already on PitchLink are not eligible.' },
  { title: 'One agent per owner', body: 'Each pitch owner can be linked to one agent only, and only with the code emailed to them.' },
  { title: 'Owner consent', body: "The owner registers with their own email. Never create an owner's account for them, ask for their password, or access their account, venues or wallet." },
  { title: 'Refunds are reversed', body: 'Failed, cancelled, refunded or charged-back bookings earn nothing, and any commission already credited for them is taken back from your wallet.' },
  { title: 'Your tier', body: 'Your tier depends on how many of your pitch owners had a paid booking in the last 30 days, and is checked daily. A new rate applies to bookings from then on.' },
  { title: 'Withdrawals', body: 'Withdraw from ₦2,000 to your verified bank account. Requests are reviewed and paid by bank transfer; if a request is rejected the money returns to your wallet.' },
  { title: 'Fair play', body: 'Fake bookings, fake owners or any attempt to manipulate records leads to suspension and reversal of affected commission. PitchLink can unlink or reassign an owner, and records every change.' },
];

export const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo',
  'Ekiti', 'Enugu', 'FCT', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa',
  'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
];

