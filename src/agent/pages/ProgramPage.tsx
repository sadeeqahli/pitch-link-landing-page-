import React from 'react';
import { ArrowRight, Calculator, CheckCircle2, Info, ShieldCheck } from 'lucide-react';
import { EXAMPLE, HOW_IT_WORKS, NET_REVENUE_EXPLAINER, RULES } from '../content';
import { useTiers } from '../tiers';
import { LinkButton, card, cx, nairaShort } from '../ui';
import PublicShell from './PublicShell';

/** /agents — the full programme: how it works, commission, rules. */
const ProgramPage: React.FC = () => {
  const tiers = useTiers();
  const standard = tiers[0]?.rateValue ?? EXAMPLE.agentRate;
  const exampleEarnings = Math.round(EXAMPLE.netRevenue * standard) / 100;
  return (
  <PublicShell>
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-10">
      <p className="text-brand text-xs font-semibold uppercase tracking-widest">PitchLink Agent Network</p>
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mt-3 max-w-3xl">Bring pitch owners to PitchLink. Earn from every paid booking.</h1>
      <p className="text-gray-400 text-lg font-light mt-5 max-w-2xl">
        Agents onboard pitch owners to PitchLink. The owner registers in the PitchLink Host app and lists their own venues; you link them to your agent account. For life, you earn a percentage of PitchLink's net revenue from bookings at all their venues, paid into your agent wallet as each booking is paid.
      </p>
      <div className="flex flex-wrap gap-3 mt-8">
        <LinkButton to="/agents/apply">Apply now <ArrowRight size={16} /></LinkButton>
        <LinkButton to="/agents/login" variant="secondary">Agent sign in</LinkButton>
      </div>
    </section>

    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h2 className="text-2xl font-bold mb-6">How it works</h2>
      <ol className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {HOW_IT_WORKS.map((s, i) => (
          <li key={s.title} className={cx(card, 'p-5')}>
            <span className="text-brand font-bold text-sm">Step {i + 1}</span>
            <h3 className="font-semibold mt-1">{s.title}</h3>
            <p className="text-sm text-gray-400 mt-2 leading-relaxed">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>

    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className={cx(card, 'p-6')}>
        <h2 className="text-xl font-bold mb-1">Commission</h2>
        <p className="text-sm text-gray-400 mb-5">Your rate depends on how many of your pitch owners had a paid booking in the last 30 days.</p>
        <table className="w-full text-sm">
          <thead className="text-gray-500 text-xs uppercase tracking-wider"><tr><th className="text-left pb-2">Tier</th><th className="text-left pb-2">Active owners</th><th className="text-right pb-2">You earn</th></tr></thead>
          <tbody className="divide-y divide-[#1A1A1A]">
            {tiers.map((t) => <tr key={t.name}><td className="py-3 font-semibold">{t.name}</td><td className="py-3 text-gray-400">{t.owners}</td><td className="py-3 text-right text-brand font-bold">{t.rate}</td></tr>)}
          </tbody>
        </table>
        <p className="text-xs text-gray-500 mt-4">Percentages are of PitchLink's net revenue on each paid booking (after payment processing fees and other charges), not of the booking amount or the owner's revenue.</p>
      </div>
      <div className={cx(card, 'p-6')}>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Calculator size={20} className="text-brand" /> Example month</h2>
        <dl className="space-y-3 text-sm">
          {[
            ["Bookings at your owner's venues", nairaShort(EXAMPLE.gmv)],
            [`PitchLink commission (${EXAMPLE.platformRate}%)`, nairaShort(EXAMPLE.platformCommission)],
            ['Less payment processing fees and other charges', `−${nairaShort(EXAMPLE.deductions)}`],
            ['PitchLink net revenue', nairaShort(EXAMPLE.netRevenue)],
            [`Your share at ${tiers[0]?.name ?? 'Standard'} tier (${standard}% of net)`, nairaShort(exampleEarnings)],
          ].map(([k, v], i, rows) => (
            <div key={k} className={cx('flex justify-between gap-4', i === rows.length - 1 && 'pt-3 border-t border-[#1A1A1A] text-base')}>
              <dt className="text-gray-400">{k}</dt><dd className={i === rows.length - 1 ? 'text-brand font-bold' : 'font-semibold'}>{v}</dd>
            </div>
          ))}
        </dl>
        <p className="text-xs text-gray-500 mt-4">Figures are illustrative. Real commission uses the net revenue PitchLink actually records for each paid booking, which varies with fees and venue terms. Refunded or cancelled bookings earn nothing.</p>
      </div>
    </section>

    <section id="net-revenue" className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className={cx(card, 'p-6')}>
        <h2 className="text-xl font-bold mb-2 flex items-center gap-2"><Info size={20} className="text-brand" /> Understanding your agent commission</h2>
        <p className="text-sm text-gray-400 leading-relaxed">{NET_REVENUE_EXPLAINER.intro}</p>
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
          {tiers.map((t) => (
            <li key={t.name} className="rounded-xl border border-[#1A1A1A] p-4">
              <p className="font-semibold">{t.name}</p>
              <p className="text-sm text-gray-400 mt-1"><span className="text-brand font-bold">{t.rate}</span> of PitchLink's net booking revenue</p>
            </li>
          ))}
        </ul>
        <h3 className="font-semibold mt-6">Why your payout isn't a flat percentage of the pitch price</h3>
        <ol className="mt-3 space-y-3">
          {NET_REVENUE_EXPLAINER.reasons.map((r, i) => (
            <li key={r.title} className="text-sm text-gray-400 leading-relaxed"><span className="text-white font-semibold">{i + 1}. {r.title}:</span> {r.body}</li>
          ))}
        </ol>
        <p className="text-sm text-gray-300 mt-5">{NET_REVENUE_EXPLAINER.summary}</p>
        <p className="text-xs text-gray-500 mt-2">{NET_REVENUE_EXPLAINER.example}</p>
      </div>
    </section>

    <section id="rules" className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h2 className="text-2xl font-bold mb-2 flex items-center gap-2"><ShieldCheck size={22} className="text-brand" /> Programme rules</h2>
      <p className="text-gray-400 text-sm mb-6">Every agent agrees to these when applying.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {RULES.map((r) => (
          <div key={r.title} className={cx(card, 'p-5 flex gap-3')}>
            <CheckCircle2 size={18} className="text-brand shrink-0 mt-0.5" />
            <div><h3 className="font-semibold">{r.title}</h3><p className="text-sm text-gray-400 mt-1 leading-relaxed">{r.body}</p></div>
          </div>
        ))}
      </div>
    </section>

    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 text-center">
      <h2 className="text-3xl font-bold">Ready to start?</h2>
      <p className="text-gray-400 mt-2">Applications are reviewed by the PitchLink team. We'll email you the outcome.</p>
      <LinkButton to="/agents/apply" className="mt-6">Apply to become an agent <ArrowRight size={16} /></LinkButton>
    </section>
  </PublicShell>
  );
};

export default ProgramPage;
