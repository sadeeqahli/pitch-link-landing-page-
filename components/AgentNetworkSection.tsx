import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { HOW_IT_WORKS, NET_REVENUE_EXPLAINER } from '../src/agent/content';
import { useTiers } from '../src/agent/tiers';
import { linkTo } from '../src/agent/router';

/** Home page section introducing the PitchLink Agent Network. */
const AgentNetworkSection: React.FC = () => {
  const tiers = useTiers();

  return (
    <section
      id="agents"
      className="py-20 lg:py-24 bg-[#0A0F0D] border-t border-[#1E2C25] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#22C55E] mb-3">
            PitchLink Agent Network
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Know a pitch owner?{' '}
            <span className="text-[#22C55E]">Earn recurring revenue from every paid booking.</span>
          </h2>
          <p className="mt-4 text-[#B6C4BD] text-base sm:text-lg leading-relaxed">
            Onboard pitch owners to PitchLink Host and earn a tier-based percentage of PitchLink&apos;s net revenue across all of their pitches.
          </p>
        </div>

        {/* 5-Step Flow */}
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
          {HOW_IT_WORKS.map((step, i) => (
            <li
              key={step.title}
              className="bg-[#111815] border border-[#1E2C25] rounded-2xl p-5 flex flex-col"
            >
              <span className="font-mono text-xs font-semibold text-[#22C55E] tabular-nums">
                0{i + 1}.
              </span>
              <h3 className="text-white font-semibold mt-2 text-base">{step.title}</h3>
              <p className="text-sm text-[#A3B3AB] mt-2 leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>

        {/* Commission Tiers (30-Day Active Owners) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {tiers.map((t) => (
            <div
              key={t.name}
              className="bg-[#111815] border border-[#1E2C25] rounded-2xl p-6 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-semibold text-white">{t.name} Tier</p>
                <span className="text-xs font-mono text-[#A3B3AB] tabular-nums">
                  {t.owners} active owners
                </span>
              </div>
              <p className="text-4xl font-bold text-[#22C55E] font-mono tabular-nums my-3">
                {t.rate}
              </p>
              <p className="text-xs text-[#889990] leading-relaxed">
                Of PitchLink&apos;s net revenue on each completed, paid booking
              </p>
            </div>
          ))}
        </div>

        {/* Clear Commission Rules Summary */}
        <div className="bg-[#111815] border border-[#1E2C25] rounded-2xl p-6 sm:p-8 mb-10">
          <h3 className="text-lg font-semibold text-white mb-2">How earnings are calculated</h3>
          <p className="text-sm text-[#B6C4BD] mb-5 leading-relaxed">{NET_REVENUE_EXPLAINER.intro}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {NET_REVENUE_EXPLAINER.points.map((point) => (
              <div
                key={point.title}
                className="bg-[#0A0F0D] border border-[#1E2C25] rounded-xl p-4 flex items-start gap-3"
              >
                <CheckCircle2 size={16} className="text-[#22C55E] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white">{point.title}</h4>
                  <p className="text-xs text-[#A3B3AB] mt-1 leading-relaxed">{point.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="/agents/apply"
            onClick={linkTo('/agents/apply')}
            className="inline-flex items-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-[#0A0F0D] px-6 py-3.5 rounded-xl font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
          >
            <span>Apply to become an agent</span>
            <ArrowRight size={16} />
          </a>
          <a
            href="/agents"
            onClick={linkTo('/agents')}
            className="inline-flex items-center justify-center bg-[#111815] border border-[#1E2C25] hover:border-[#22C55E]/50 text-white px-5 py-3.5 rounded-xl font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
          >
            How it works &amp; programme rules
          </a>
          <a
            href="/agents/login"
            onClick={linkTo('/agents/login')}
            className="text-sm font-medium text-[#B6C4BD] hover:text-white px-2 py-2 transition-colors whitespace-nowrap shrink-0"
          >
            Agent sign in
          </a>
        </div>
      </div>
    </section>
  );
};

export default AgentNetworkSection;
