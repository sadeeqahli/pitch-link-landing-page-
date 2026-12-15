import React from 'react';
import { ArrowRight, CheckCircle2, Info, ShieldCheck } from 'lucide-react';
import { HOW_IT_WORKS, NET_REVENUE_EXPLAINER, RULES } from '../content';
import { useTiers } from '../tiers';
import { LinkButton } from '../ui';
import PublicShell from './PublicShell';

/** /agents — the full programme: how it works, commission tiers, earnings calculation, and rules. */
const ProgramPage: React.FC = () => {
  const tiers = useTiers();

  return (
    <PublicShell>
      {/* Hero */}
      <section className="relative border-b border-[#1E2C25] bg-[#0A0F0D]">
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            background: 'radial-gradient(ellipse 65% 55% at 20% 0%, rgba(27, 67, 50, 0.45), transparent 70%)',
          }}
        />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-14 relative z-10">
          <p className="text-[#22C55E] text-xs font-semibold uppercase tracking-[0.18em]">
            PitchLink Agent Network
          </p>
          <h1
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white mt-3 max-w-3xl leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            Bring pitch owners to PitchLink. Earn from every paid booking.
          </h1>
          <p className="text-[#B6C4BD] text-base sm:text-lg mt-5 max-w-2xl leading-relaxed">
            Agents onboard pitch owners to PitchLink. Each owner registers in the PitchLink Host app and lists their own venues; you link them to your agent account and earn a percentage of PitchLink's net revenue on every completed, paid booking across all their pitches.
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-8">
            <LinkButton
              to="/agents/apply"
              className="bg-[#22C55E] text-[#0A0F0D] hover:bg-[#16A34A] rounded-lg px-6 py-3 font-semibold whitespace-nowrap shrink-0"
            >
              Apply to become an agent <ArrowRight size={16} />
            </LinkButton>
            <LinkButton
              to="/agents/login"
              variant="secondary"
              className="bg-[#111815] border-[#1E2C25] hover:border-[#22C55E]/50 text-white rounded-lg px-6 py-3 whitespace-nowrap shrink-0"
            >
              Agent sign in
            </LinkButton>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 border-b border-[#1E2C25]">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#22C55E]">Onboarding Flow</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2">How it works</h2>
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {HOW_IT_WORKS.map((s, i) => (
            <li
              key={s.title}
              className="bg-[#111815] border border-[#1E2C25] rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-xs font-semibold text-[#22C55E] tabular-nums">
                  0{i + 1}
                </span>
                <h3 className="font-semibold text-white mt-2 text-base">{s.title}</h3>
                <p className="text-sm text-[#A3B3AB] mt-2 leading-relaxed">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Commission Tiers & How Earnings Are Calculated */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 border-b border-[#1E2C25]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Commission Tiers */}
          <div className="lg:col-span-5 bg-[#111815] border border-[#1E2C25] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">Commission tiers</h2>
              <p className="text-sm text-[#A3B3AB] leading-relaxed mb-6">
                Your tier depends on how many of your linked pitch owners have at least one paid booking in the last 30 days.
              </p>
              <table className="w-full text-sm">
                <thead className="text-[#889990] text-xs uppercase tracking-wider border-b border-[#1E2C25]">
                  <tr>
                    <th className="text-left pb-3 font-semibold">Tier</th>
                    <th className="text-left pb-3 font-semibold">Active owners (30d)</th>
                    <th className="text-right pb-3 font-semibold">Share of net</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1E2C25]">
                  {tiers.map((t) => (
                    <tr key={t.name}>
                      <td className="py-4 font-semibold text-white">{t.name}</td>
                      <td className="py-4 text-[#B6C4BD] font-mono tabular-nums">{t.owners}</td>
                      <td className="py-4 text-right text-[#22C55E] font-bold font-mono tabular-nums text-base">
                        {t.rate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#889990] mt-6 pt-4 border-t border-[#1E2C25] leading-relaxed">
              Tiers are evaluated daily based on active linked owners over the trailing 30-day window.
            </p>
          </div>

          {/* How Earnings Are Calculated */}
          <div id="net-revenue" className="lg:col-span-7 bg-[#111815] border border-[#1E2C25] rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 flex items-center gap-2.5">
              <Info size={20} className="text-[#22C55E] shrink-0" />
              How earnings are calculated
            </h2>
            <p className="text-sm text-[#B6C4BD] leading-relaxed mb-6">
              {NET_REVENUE_EXPLAINER.intro}
            </p>

            <div className="space-y-4">
              {NET_REVENUE_EXPLAINER.points.map((point, index) => (
                <div
                  key={point.title}
                  className="rounded-xl bg-[#0A0F0D] border border-[#1E2C25] p-4 sm:p-5"
                >
                  <h3 className="text-sm font-semibold text-white">
                    <span className="font-mono text-[#22C55E] mr-2 tabular-nums">0{index + 1}.</span>
                    {point.title}
                  </h3>
                  <p className="text-sm text-[#A3B3AB] mt-1.5 leading-relaxed">{point.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programme Rules */}
      <section id="rules" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 border-b border-[#1E2C25]">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
            <ShieldCheck size={22} className="text-[#22C55E] shrink-0" />
            Programme rules
          </h2>
          <p className="text-[#A3B3AB] text-sm mt-2">
            Every agent reviews and agrees to these rules when submitting an application.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {RULES.map((r) => (
            <div key={r.title} className="bg-[#111815] border border-[#1E2C25] rounded-2xl p-5 flex gap-3.5">
              <CheckCircle2 size={18} className="text-[#22C55E] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-white text-base">{r.title}</h3>
                <p className="text-sm text-[#A3B3AB] mt-1 leading-relaxed">{r.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h2 className="text-2xl sm:text-4xl font-bold text-white">Ready to start onboarding pitches?</h2>
        <p className="text-[#A3B3AB] mt-3 max-w-xl mx-auto text-sm sm:text-base">
          Applications are reviewed by the PitchLink team. You will receive an email once your agent account is approved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
          <LinkButton
            to="/agents/apply"
            className="bg-[#22C55E] text-[#0A0F0D] hover:bg-[#16A34A] rounded-lg px-6 py-3 font-semibold whitespace-nowrap shrink-0"
          >
            Apply to become an agent <ArrowRight size={16} />
          </LinkButton>
          <LinkButton
            to="/agents/login"
            variant="secondary"
            className="bg-[#111815] border-[#1E2C25] hover:border-[#22C55E]/50 text-white rounded-lg px-6 py-3 whitespace-nowrap shrink-0"
          >
            Agent sign in
          </LinkButton>
        </div>
      </section>
    </PublicShell>
  );
};

export default ProgramPage;
