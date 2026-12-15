import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../constants';
import { linkTo } from '../src/agent/router';

interface HeroProps {
  badgeText: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  isOwnerView: boolean;
  onSelectAudience: (owner: boolean) => void;
  appStoreLink: string;
  playStoreLink: string;
}

const PROOF_METRICS = [
  { label: 'Active Players', value: '2,000+', note: 'Booking weekly across local turfs' },
  { label: 'Slot Accuracy', value: 'Real-Time', note: 'Live calendar sync & manual holds' },
  { label: 'Owner Payouts', value: 'Automated', note: 'Direct verified bank settlements' },
  { label: 'Agent Tiers', value: '10%–20%', note: 'Of PitchLink net booking revenue' },
];

const Hero: React.FC<HeroProps> = ({
  badgeText,
  titleLine1,
  titleLine2,
  subtitle,
  isOwnerView,
  onSelectAudience,
  appStoreLink,
  playStoreLink,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="hero" className="relative pt-28 pb-16 lg:pt-32 lg:pb-24 bg-[#0A0F0D] overflow-hidden">
      {/* Subtle forest-emerald radial atmosphere */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 75% 20%, rgba(27, 67, 50, 0.35), transparent 70%), radial-gradient(ellipse 50% 45% at 15% 10%, rgba(31, 78, 61, 0.22), transparent 65%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <motion.div
            key={titleLine1}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-6 flex flex-col justify-center text-left"
          >
            {/* Interactive Audience Switcher */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div
                role="tablist"
                aria-label="Select audience view"
                className="inline-flex items-center p-1 rounded-xl bg-[#111815] border border-[#1E2C25]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isOwnerView}
                  onClick={() => onSelectAudience(false)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    !isOwnerView
                      ? 'bg-[#22C55E] text-[#0A0F0D]'
                      : 'text-[#A3B3AB] hover:text-white'
                  }`}
                >
                  For Players
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isOwnerView}
                  onClick={() => onSelectAudience(true)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isOwnerView
                      ? 'bg-[#22C55E] text-[#0A0F0D]'
                      : 'text-[#A3B3AB] hover:text-white'
                  }`}
                >
                  For Pitch Owners
                </button>
              </div>

              <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#22C55E]">
                {badgeText}
              </span>
            </div>

            <h1
              className="font-display font-bold text-white tracking-tight leading-[1.08] mb-5"
              style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)', textWrap: 'balance' }}
            >
              {titleLine1}{' '}
              <span className="text-[#22C55E]">{titleLine2}</span>
            </h1>

            <p className="text-[#B6C4BD] text-base sm:text-lg mb-8 max-w-xl leading-relaxed">
              {subtitle}
            </p>

            {/* Primary App Download Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href={playStoreLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#22C55E] hover:bg-[#16A34A] text-[#0A0F0D] px-6 py-3.5 rounded-xl font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path
                    fill="currentColor"
                    d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.3,13.1L17.58,15.88L15.39,13.7L17.58,11.5L20.3,10.9C20.7,11.3 20.7,12.7 20.3,13.1M16.81,8.88L14.54,11.15L6.05,2.66L16.81,8.88Z"
                  />
                </svg>
                <div className="flex flex-col items-start leading-tight">
                  <span className="text-[10px] uppercase font-semibold opacity-75">Get it on</span>
                  <span className="text-sm font-bold">Google Play</span>
                </div>
              </a>

              <a
                href={appStoreLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl font-semibold text-white bg-[#111815] border border-[#1E2C25] hover:border-[#22C55E]/60 transition-colors whitespace-nowrap shrink-0"
              >
                <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.61-.91 1.55.06 2.73.63 3.44 1.69-3.08 1.63-2.56 5.8 1.05 7.16-.62 1.55-1.46 3.09-2.5 4.81zM13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.84 1.51-2.91 1.46-.09-1.21.53-2.43 1.01-3.15z" />
                </svg>
                <div className="flex flex-col items-start leading-tight">
                  <span className="text-[10px] uppercase font-medium text-[#889990]">Download on the</span>
                  <span className="text-sm font-bold">App Store</span>
                </div>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#A3B3AB]">
              <a
                href="/agents/apply"
                onClick={linkTo('/agents/apply')}
                className="inline-flex items-center gap-1.5 text-[#22C55E] hover:underline font-medium"
              >
                Earn as a PitchLink Agent <ArrowRight size={14} />
              </a>
              <span className="text-[#31443A]" aria-hidden="true">·</span>
              <a
                href="/agents/login"
                onClick={linkTo('/agents/login')}
                className="hover:text-white transition-colors"
              >
                Agent Sign In
              </a>
            </div>
          </motion.div>

          {/* Right Media Column (Clean aspect-video container, zero overlapping cards) */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="rounded-2xl overflow-hidden border border-[#1E2C25] bg-[#111815]">
              <div className="aspect-video w-full overflow-hidden bg-gradient-to-br from-[#1B4332]/40 to-[#0A0F0D]">
                {!imgFailed ? (
                  <img
                    src={ASSETS.HERO_BG}
                    alt="Floodlit synthetic football turf arena"
                    className="w-full h-full object-cover"
                    loading="eager"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center">
                    <p className="text-sm font-medium text-[#B6C4BD]">
                      PitchLink Verified Football Arenas
                    </p>
                  </div>
                )}
              </div>
              <div className="px-5 py-4 border-t border-[#1E2C25] flex items-center justify-between gap-4 text-xs text-[#A3B3AB]">
                <span className="font-medium text-white">
                  {isOwnerView ? 'PitchLink Host · Live Facility Control' : 'PitchLink App · Instant Turf Reservations'}
                </span>
                <span className="font-mono text-[#22C55E] whitespace-nowrap shrink-0">
                  iOS &amp; Android
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROOF_METRICS.map((item) => (
            <div
              key={item.label}
              className="bg-[#111815] border border-[#1E2C25] rounded-xl p-5"
            >
              <p className="text-xs font-medium text-[#889990]">{item.label}</p>
              <p className="text-2xl font-bold text-white font-mono tabular-nums mt-1.5">
                {item.value}
              </p>
              <p className="text-xs text-[#A3B3AB] mt-1">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
