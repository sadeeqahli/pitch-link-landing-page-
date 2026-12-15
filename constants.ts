import {
  MapPin,
  Calendar,
  Smartphone,
  ShieldCheck,
  Headphones,
  BadgeCheck,
  BarChart3,
  Users,
  Wallet,
  Lock,
  Handshake,
  TrendingUp,
  Layers,
} from 'lucide-react';
import { FeatureItem, Testimonial } from './types';
import pitchHeroNight from './src/assets/images/pitch_hero_night_1797352843527.jpg';
import pitchShowcaseVenue from './src/assets/images/pitch_showcase_venue_1797352840898.jpg';
import pitchMatchAction from './src/assets/images/pitch_match_action_1797352842840.jpg';

export const ASSETS = {
  LOGO: 'https://i.postimg.cc/9fBXRkS5/E82A553F-F39D-47C2-83D9-353369F353E0.png',
  HERO_BG: pitchHeroNight,
  SHOWCASE_VENUE: pitchShowcaseVenue,
  ACTION_IMG: pitchMatchAction,
  APP_SCREENSHOT: 'https://i.postimg.cc/26mQQN57/IMG-6996.jpg',
  OWNER_APP_SCREENSHOT: 'https://i.postimg.cc/QtX8gfZC/IMG-7632.jpg',
  PROMO_VIDEO: '/promo-video.mp4',
  VIDEO_COVER: '/video-cover.jpg',
};

export const STORE_LINKS = {
  PLAYER_IOS: 'https://apps.apple.com/ng/app/pitchlink/id6762310388',
  PLAYER_ANDROID: 'https://play.google.com/store/apps/details?id=com.sadeeqahli.pitchlink',
  OWNER_IOS: 'https://apps.apple.com/ng/app/pitchlink-host/id6762392155',
  OWNER_ANDROID: 'https://play.google.com/store/apps/details?id=com.pitchlink.host',
};

// --- PLAYER DATA ---

export const PLAYER_FEATURES: FeatureItem[] = [
  {
    title: 'Instant Booking',
    description: 'Browse live pitch calendars and lock in your match slot in seconds without phone tag.',
    icon: Calendar,
  },
  {
    title: 'Nearby Verified Pitches',
    description: 'Discover vetted 5-a-side, 7-a-side, and 11-a-side turfs near you with transparent hourly rates.',
    icon: MapPin,
  },
  {
    title: 'Secure In-App Checkout',
    description: 'Pay safely in the app with instant booking confirmation and digital pass access.',
    icon: ShieldCheck,
  },
  {
    title: 'Venue Quality Assurance',
    description: 'Review surface type, floodlights, changing rooms, and community ratings before booking.',
    icon: BadgeCheck,
  },
  {
    title: 'Live Football & Matchday Feed',
    description: 'Follow live scores and football updates inside the app while coordinating with your squad.',
    icon: Smartphone,
  },
  {
    title: '24/7 Player Support',
    description: 'Reach our support team any time if weather, rescheduling, or venue access comes up.',
    icon: Headphones,
  },
];

export const PLAYER_STEPS = [
  {
    title: 'Find a pitch nearby',
    description: 'Search by location, turf size, and preferred kickoff window with transparent hourly pricing.',
  },
  {
    title: 'Pick an open time slot',
    description: 'View real-time availability synced directly with the venue manager’s live calendar.',
  },
  {
    title: 'Confirm & pay securely',
    description: 'Complete checkout in seconds and receive an instant digital booking confirmation.',
  },
  {
    title: 'Show up & play',
    description: 'Walk onto a reserved pitch with zero double-bookings or gate confusion.',
  },
];

export const PLAYER_TESTIMONIALS: Testimonial[] = [
  {
    name: 'Emmanuel K.',
    role: 'Team Captain',
    content: 'PitchLink changed how we organize our Sunday league games. Booking a turf has never been this smooth. No more endless phone calls.',
    avatar: 'EK',
  },
  {
    name: 'Chinedu O.',
    role: 'Casual Player',
    content: 'The location search is a lifesaver. I found a quality 5-a-side pitch five minutes from my office with confirmed evening lighting.',
    avatar: 'CO',
  },
  {
    name: 'Sarah T.',
    role: 'League Manager',
    content: 'Collecting fees and locking in pitch hours used to take days. Now our squad books in advance and knows our slot is guaranteed.',
    avatar: 'ST',
  },
  {
    name: 'David A.',
    role: 'Midfielder',
    content: 'Checking live pitch availability before driving across town saves our entire group time every single week.',
    avatar: 'DA',
  },
];

// --- OWNER DATA ---

export const OWNER_FEATURES: FeatureItem[] = [
  {
    title: 'Block Regular & Manual Slots',
    description: 'Reserve recurring team sessions, walk-in bookings, or maintenance windows manually so players only see truly open hours.',
    icon: Lock,
  },
  {
    title: 'Automated 24/7 Bookings',
    description: 'Accept online reservations around the clock with live calendar syncing that prevents double-bookings.',
    icon: Calendar,
  },
  {
    title: 'Revenue & Utilization Analytics',
    description: 'Track booking volume, peak hours, and multi-pitch revenue from one operational dashboard.',
    icon: BarChart3,
  },
  {
    title: 'Direct Bank Payouts',
    description: 'Receive verified booking settlements straight to your facility bank account on schedule.',
    icon: Wallet,
  },
  {
    title: 'Multi-Pitch Facility Profile',
    description: 'Showcase each pitch with surface specs, lighting, parking, and accurate photos.',
    icon: MapPin,
  },
  {
    title: 'Player Discovery & Support',
    description: 'Reach active local squads searching for turf daily, backed by dedicated partner support.',
    icon: Users,
  },
];

export const OWNER_STEPS = [
  {
    title: 'Register in PitchLink Host',
    description: 'Create your venue owner account and add each pitch, surface size, and hourly rate.',
  },
  {
    title: 'Block regular & offline slots',
    description: 'Lock in recurring club bookings, walk-in holds, or maintenance blocks in seconds.',
  },
  {
    title: 'Go live for online bookings',
    description: 'Players discover your open slots and pay in-app with automatic calendar confirmation.',
  },
  {
    title: 'Track revenue & receive payouts',
    description: 'Monitor bookings across every pitch you operate and settle earnings to your bank.',
  },
];

export const OWNER_TESTIMONIALS: Testimonial[] = [
  {
    name: 'Ahmed Musa',
    role: 'Arena Owner',
    content: 'Since listing on PitchLink, our weekday slot bookings have increased by 40%. Blocking off our regular academy hours takes seconds.',
    avatar: 'AM',
  },
  {
    name: 'Tunde B.',
    role: 'Facility Manager',
    content: 'No more phone tag or paper notebooks. Players book open slots, we lock manual walk-ins cleanly, and payouts arrive on time.',
    avatar: 'TB',
  },
  {
    name: 'Grace L.',
    role: 'Sports Complex Owner',
    content: 'Managing three pitches under one owner account gave us clear visibility into peak hours and off-peak pricing.',
    avatar: 'GL',
  },
  {
    name: 'Seyi O.',
    role: 'Turf Manager',
    content: 'PitchLink verified our venue and player trust jumped immediately. Best operational upgrade we made this year.',
    avatar: 'SO',
  },
];

// --- AGENT HIGHLIGHTS FOR FEATURES TAB ---

export const AGENT_FEATURES: FeatureItem[] = [
  {
    title: 'Onboard New Pitch Owners',
    description: 'Introduce venue owners who are not yet on PitchLink and guide them through registering in the Host app.',
    icon: Handshake,
  },
  {
    title: 'Earn 10% to 20% of Net Revenue',
    description: 'Scale your commission tier from 10% (Standard) to 15% (Growth) and 20% (Elite) based on 30-day active owners.',
    icon: TrendingUp,
  },
  {
    title: 'All Pitches Per Owner Count',
    description: 'When a linked pitch owner operates multiple pitches under their account, every paid booking across all of them earns you commission.',
    icon: Layers,
  },
  {
    title: 'Owner-Verified Attribution',
    description: 'Link owners securely with a 6-digit email verification code so your attribution is permanently recorded.',
    icon: ShieldCheck,
  },
  {
    title: 'Transparent Wallet & Withdrawals',
    description: 'Track credited earnings per booking in your agent portal and withdraw to your verified bank account.',
    icon: Wallet,
  },
  {
    title: 'Lifetime Partner Attribution',
    description: 'Continue earning on completed, paid bookings across your linked owners’ venues for as long as they remain on PitchLink.',
    icon: BadgeCheck,
  },
];
