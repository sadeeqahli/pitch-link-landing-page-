import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AGENT_FEATURES, OWNER_FEATURES, PLAYER_FEATURES } from '../constants';
import { linkTo } from '../src/agent/router';

interface FeaturesProps {
  isOwnerView: boolean;
  onSelectAudience: (owner: boolean) => void;
}

type FeatureTab = 'players' | 'owners' | 'agents';

const TAB_COPY: Record<FeatureTab, { heading: string; description: string }> = {
  players: {
    heading: 'Everything players need from search to kickoff',
    description: 'Find verified football turfs nearby, lock open slots instantly, and pay securely in-app.',
  },
  owners: {
    heading: 'Built for pitch owners and facility managers',
    description: 'Manage live online bookings, block regular or manual walk-in slots, and settle payouts cleanly.',
  },
  agents: {
    heading: 'Earn recurring commission onboarding pitch owners',
    description: 'Introduce venues to PitchLink Host and earn 10% to 20% of PitchLink net revenue across all their pitches.',
  },
};

const Features: React.FC<FeaturesProps> = ({ isOwnerView, onSelectAudience }) => {
  const [activeTab, setActiveTab] = useState<FeatureTab>(isOwnerView ? 'owners' : 'players');

  useEffect(() => {
    setActiveTab((prev) => (prev === 'agents' ? prev : isOwnerView ? 'owners' : 'players'));
  }, [isOwnerView]);

  const handleTabClick = (tab: FeatureTab) => {
    setActiveTab(tab);
    if (tab === 'players') onSelectAudience(false);
    if (tab === 'owners') onSelectAudience(true);
  };

  const list =
    activeTab === 'players'
      ? PLAYER_FEATURES
      : activeTab === 'owners'
        ? OWNER_FEATURES
        : AGENT_FEATURES;

  const copy = TAB_COPY[activeTab];

  return (
    <section
      id="features"
      className="py-20 lg:py-24 bg-[#0A0F0D] border-t border-[#1E2C25] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#22C55E] mb-3">
              Platform Capabilities
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {copy.heading}
            </h2>
            <p className="text-[#B6C4BD] text-base sm:text-lg mt-3 leading-relaxed">
              {copy.description}
            </p>
          </div>

          {/* 3-Audience Segmented Switcher */}
          <div
            role="tablist"
            aria-label="Platform capabilities by role"
            className="inline-flex flex-wrap items-center p-1 rounded-xl bg-[#111815] border border-[#1E2C25] self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'players'}
              onClick={() => handleTabClick('players')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'players'
                  ? 'bg-[#22C55E] text-[#0A0F0D]'
                  : 'text-[#A3B3AB] hover:text-white'
              }`}
            >
              Players
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'owners'}
              onClick={() => handleTabClick('owners')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'owners'
                  ? 'bg-[#22C55E] text-[#0A0F0D]'
                  : 'text-[#A3B3AB] hover:text-white'
              }`}
            >
              Pitch Owners
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'agents'}
              onClick={() => handleTabClick('agents')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'agents'
                  ? 'bg-[#22C55E] text-[#0A0F0D]'
                  : 'text-[#A3B3AB] hover:text-white'
              }`}
            >
              Agents
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map((feature) => (
            <div
              key={feature.title}
              className="bg-[#111815] border border-[#1E2C25] hover:border-[#22C55E]/40 rounded-2xl p-6 sm:p-7 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#1B4332]/50 border border-[#1F4E3D] flex items-center justify-center text-[#22C55E] mb-5">
                  <feature.icon size={20} strokeWidth={1.75} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-[#A3B3AB] leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {activeTab === 'agents' && (
          <div className="mt-8 flex flex-wrap items-center gap-4 pt-6 border-t border-[#1E2C25]">
            <a
              href="/agents/apply"
              onClick={linkTo('/agents/apply')}
              className="inline-flex items-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-[#0A0F0D] px-6 py-3 rounded-lg font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
            >
              Apply to become an agent <ArrowRight size={16} />
            </a>
            <a
              href="/agents"
              onClick={linkTo('/agents')}
              className="inline-flex items-center gap-2 bg-[#111815] border border-[#1E2C25] hover:border-[#22C55E]/50 text-white px-5 py-3 rounded-lg font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
            >
              Programme rules &amp; tiers
            </a>
            <a
              href="/agents/login"
              onClick={linkTo('/agents/login')}
              className="text-sm font-medium text-[#B6C4BD] hover:text-white transition-colors px-2 py-2 whitespace-nowrap shrink-0"
            >
              Agent sign in
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default Features;
