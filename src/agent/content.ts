// Copy for the Agent Network pages. Programme numbers here must match the backend
// (pitchBackend/src/modules/agent/agent.helpers.ts AGENT_RULES and the tier table).

export const TIERS = [
  { name: 'Standard', venues: '1–4 active venues', rate: '5%' },
  { name: 'Growth', venues: '5–14 active venues', rate: '7%' },
  { name: 'Elite', venues: '15+ active venues', rate: '10%' },
];

export const HOW_IT_WORKS = [
  { title: 'Apply', body: 'Fill in the short application. Our team reviews it and emails you when you are approved.' },
  { title: 'Submit a venue', body: "Tell us about a football venue that isn't on PitchLink yet, with the owner's permission." },
  { title: 'Help the owner join', body: 'Once we approve your lead, help the owner sign up in the PitchLink Host app and list their venue.' },
  { title: 'Confirm the owner', body: "The owner gets a 6-digit code by email. Enter it in your portal to confirm you're their agent." },
  { title: 'Earn for 12 months', body: "After we verify the venue, you earn a share of PitchLink's commission on every paid booking there, straight into your wallet." },
];

export const EXAMPLE = {
  gmv: 2_250_000,
  platformRate: 10,
  platformCommission: 225_000,
  agentRate: 5,
  agentEarnings: 11_250,
};

/** The programme rules every applicant accepts. Keep in step with the PRD's business rules. */
export const RULES: { title: string; body: string }[] = [
  { title: 'Approval first', body: 'You can only sign in and submit venues after PitchLink approves your application.' },
  { title: 'What you earn', body: "5% to 10% of the platform commission PitchLink actually collects from your venues' paid bookings — not a share of the booking amount, the owner's revenue, or PitchLink's profit." },
  { title: 'Per venue, for 12 months', body: 'Commission is attached to the venue (all of its pitches) and lasts 12 months from the day the venue is verified. Adding pitches does not restart it. After 12 months the venue stays on PitchLink and your commission ends.' },
  { title: 'Only new venues', body: 'Venues and owners already on PitchLink are not eligible. Submitting an existing owner’s phone number does not earn commission. A new venue from an existing owner needs its own approved lead.' },
  { title: 'One agent per venue', body: 'Each venue can be credited to one agent only. Approved leads are protected for you for 30 days while the owner signs up.' },
  { title: 'Owner consent', body: "Only submit an owner's details with their permission. Never create an owner's account for them, ask for their password, or access their account or wallet." },
  { title: 'Refunds are reversed', body: 'Failed, cancelled, refunded or charged-back bookings earn nothing, and any commission already credited for them is taken back from your wallet.' },
  { title: 'Your tier', body: 'Your tier depends on how many of your venues had a paid booking in the last 30 days, and is checked daily. A new rate applies to bookings from then on.' },
  { title: 'Withdrawals', body: 'Withdraw from ₦2,000 to your verified bank account. Requests are reviewed and paid by bank transfer; if a request is rejected the money returns to your wallet.' },
  { title: 'Fair play', body: 'Fake bookings, fake leads or any attempt to manipulate records leads to suspension and reversal of affected commission. PitchLink decides on lead approval and attribution, and records every change.' },
];

export const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo',
  'Ekiti', 'Enugu', 'FCT', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa',
  'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
];

export const NIGERIAN_BANKS = [
  'Access Bank', 'Citibank', 'Ecobank', 'Fidelity Bank', 'First Bank', 'FCMB', 'Globus Bank', 'GTBank', 'Heritage Bank',
  'Jaiz Bank', 'Keystone Bank', 'Kuda', 'Moniepoint', 'OPay', 'PalmPay', 'Parallex Bank', 'Polaris Bank', 'Providus Bank',
  'Stanbic IBTC', 'Standard Chartered', 'Sterling Bank', 'SunTrust Bank', 'Taj Bank', 'Titan Trust Bank', 'Union Bank',
  'UBA', 'Unity Bank', 'Wema Bank', 'Zenith Bank',
];
