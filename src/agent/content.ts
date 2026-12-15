// Copy for the Agent Network pages.

export const TIERS = [
  { name: 'Standard', owners: '1–4', rate: '10%' },
  { name: 'Growth', owners: '5–14', rate: '15%' },
  { name: 'Elite', owners: '15+', rate: '20%' },
];

export const HOW_IT_WORKS = [
  { title: 'Apply', body: 'Fill in the short application. Our team reviews it and emails you when you are approved.' },
  { title: 'Onboard a pitch owner', body: "Help a pitch owner who isn't on PitchLink yet register in the PitchLink Host app with their own email." },
  { title: 'The owner adds venues', body: 'The owner lists their venues and pitches in the Host app themselves. You never add venues.' },
  { title: 'Link the owner', body: "Enter the owner's email in your portal. They get a 6-digit code by email; enter it to confirm you're their agent." },
  { title: 'Earn for life', body: "Earn your tier's percentage of PitchLink's net revenue on every completed, paid booking across all of the owner's pitches, straight into your wallet." },
];

/** Clear explanation of how agent commission and tiers are calculated. */
export const NET_REVENUE_EXPLAINER = {
  intro: "Your commission tier is determined by how many of your linked pitch owners have at least one paid booking in the last 30 days.",
  points: [
    {
      title: 'All pitches under an owner count',
      body: "If a single pitch owner operates multiple pitches under their account, every completed, paid booking across all of their pitches counts toward your earnings.",
    },
    {
      title: "Applied to PitchLink's net revenue only",
      body: "Percentages apply strictly to PitchLink's net revenue on each completed, paid booking—what PitchLink retains after payment processing fees and applicable charges—not the gross booking price or the pitch owner's payout.",
    },
    {
      title: 'Completed, paid bookings only',
      body: 'Refunded, cancelled, or unpaid bookings earn nothing, and any commission credited on a booking that is later refunded or charged back is reversed.',
    },
  ],
};

/** The programme rules every applicant accepts. Keep in step with the PRD's business rules. */
export const RULES: { title: string; body: string }[] = [
  { title: 'Approval first', body: 'You can only sign in and link pitch owners after PitchLink approves your application.' },
  { title: 'What you earn', body: "Your tier's percentage of PitchLink's net revenue from completed, paid bookings across your owners' pitches: what PitchLink retains after payment processing fees and applicable charges. It is not a percentage of the gross booking price or the owner's payout." },
  { title: 'All pitches, per owner', body: "If a pitch owner operates multiple pitches under their account, every completed, paid booking across all of their pitches counts toward your earnings from the day you link them." },
  { title: 'Only new owners', body: 'Link owners within 30 days of them registering in the Host app. Owners who were already on PitchLink are not eligible.' },
  { title: 'One agent per owner', body: 'Each pitch owner can be linked to one agent only, and only with the code emailed to them.' },
  { title: 'Owner consent', body: "The owner registers with their own email. Never create an owner's account for them, ask for their password, or access their account, venues or wallet." },
  { title: 'Refunds earn nothing', body: 'Refunded, cancelled, failed or unpaid bookings earn nothing, and any commission already credited for a refunded or charged-back booking is reversed from your wallet.' },
  { title: 'Your tier (30-day active owners)', body: 'Your tier (Standard 1–4 at 10%, Growth 5–14 at 15%, Elite 15+ at 20%) is based on linked pitch owners with at least one paid booking in the last 30 days, and is checked daily.' },
  { title: 'Withdrawals', body: 'Withdraw from ₦2,000 to your verified bank account. Requests are reviewed and paid by bank transfer; if a request is rejected the money returns to your wallet.' },
  { title: 'Fair play', body: 'Fake bookings, fake owners or any attempt to manipulate records leads to suspension and reversal of affected commission. PitchLink can unlink or reassign an owner, and records every change.' },
];

export const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo',
  'Ekiti', 'Enugu', 'FCT', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa',
  'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
];
