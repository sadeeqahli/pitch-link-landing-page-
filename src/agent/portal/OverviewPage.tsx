import React from 'react';
import { ArrowRight, Plus, Trophy } from 'lucide-react';
import { linkTo } from '../router';
import { Alert, Badge, LinkButton, Spinner, Stat, card, cx, naira, useApi } from '../ui';
import { PageTitle } from './PortalLayout';

interface Dashboard {
  agentCode: string;
  fullName: string;
  venues: { acquired: number; earningNow: number; awaitingVerification: number; activeLast30Days: number };
  leads: { total: number; pending: number; inProgress: number; rejected: number; expired: number };
  tier: { current: string; rate: number; next: { tier: string; rate: number; venuesNeeded: number } | null; tiers: { tier: string; minActiveVenues: number; rate: number }[] };
  earnings: { thisMonth: number; lifetime: number; reversed: number };
  wallet: { availableBalance: number; pendingWithdrawals: number; totalWithdrawn: number };
}

const title = (t: string) => t.charAt(0) + t.slice(1).toLowerCase();

const OverviewPage: React.FC = () => {
  const { data: d, error, loading } = useApi<Dashboard>('/agent/dashboard');
  if (loading && !d) return <Spinner />;
  if (error || !d) return <Alert tone="error">{error ?? 'Could not load your dashboard'}</Alert>;

  const progress = d.tier.next
    ? Math.min(100, Math.round((d.venues.activeLast30Days / (d.venues.activeLast30Days + d.tier.next.venuesNeeded)) * 100))
    : 100;

  return (
    <>
      <PageTitle
        title={`Welcome, ${d.fullName.split(' ')[0]}`}
        subtitle={<>Agent ID <span className="text-white font-mono">{d.agentCode}</span></>}
        action={<LinkButton to="/agents/portal/leads/new"><Plus size={16} /> Submit a venue</LinkButton>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Stat label="Wallet balance" value={naira(d.wallet.availableBalance)} accent hint={d.wallet.pendingWithdrawals > 0 ? `${naira(d.wallet.pendingWithdrawals)} awaiting withdrawal approval` : 'Available to withdraw'} />
        <Stat label="Earned this month" value={naira(d.earnings.thisMonth)} />
        <Stat label="Lifetime earnings" value={naira(d.earnings.lifetime)} hint={d.earnings.reversed > 0 ? `After ${naira(d.earnings.reversed)} reversed` : undefined} />
        <Stat label="Total withdrawn" value={naira(d.wallet.totalWithdrawn)} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
        <div className={cx(card, 'p-6 lg:col-span-2')}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Your venues</h2>
            <a href="/agents/portal/venues" onClick={linkTo('/agents/portal/venues')} className="text-xs text-brand">View all</a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              ['Acquired', d.venues.acquired],
              ['Earning now', d.venues.earningNow],
              ['Awaiting verification', d.venues.awaitingVerification],
              ['Active (30 days)', d.venues.activeLast30Days],
            ].map(([k, v]) => <div key={k as string}><p className="text-3xl font-bold">{v}</p><p className="text-xs text-gray-500 mt-1">{k}</p></div>)}
          </div>
          <div className="border-t border-[#1A1A1A] mt-6 pt-5 flex items-center justify-between">
            <h2 className="font-semibold">Leads</h2>
            <a href="/agents/portal/leads" onClick={linkTo('/agents/portal/leads')} className="text-xs text-brand">View all</a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
            {[
              ['Waiting for review', d.leads.pending],
              ['In progress', d.leads.inProgress],
              ['Rejected', d.leads.rejected],
              ['Expired', d.leads.expired],
            ].map(([k, v]) => <div key={k as string}><p className="text-2xl font-bold">{v}</p><p className="text-xs text-gray-500 mt-1">{k}</p></div>)}
          </div>
        </div>

        <div className={cx(card, 'p-6')}>
          <div className="flex items-center gap-2 mb-1"><Trophy size={18} className="text-brand" /><h2 className="font-semibold">Commission tier</h2></div>
          <div className="flex items-baseline gap-3 mt-3">
            <span className="text-4xl font-bold text-brand">{d.tier.rate}%</span>
            <Badge status={d.tier.current} />
          </div>
          <p className="text-xs text-gray-500 mt-1">of PitchLink's commission on your venues' bookings</p>
          {d.tier.next ? (
            <>
              <div className="h-2 rounded-full bg-[#1A1A1A] mt-5 overflow-hidden"><div className="h-full bg-brand rounded-full" style={{ width: `${progress}%` }} /></div>
              <p className="text-sm text-gray-300 mt-3">
                {d.tier.next.venuesNeeded} more active venue{d.tier.next.venuesNeeded === 1 ? '' : 's'} to reach <strong>{title(d.tier.next.tier)}</strong> ({d.tier.next.rate}%).
              </p>
            </>
          ) : <p className="text-sm text-gray-300 mt-5">You're on the top tier. 🎉</p>}
          <ul className="mt-5 space-y-1.5 text-xs text-gray-500">
            {d.tier.tiers.map((t) => (
              <li key={t.tier} className={cx('flex justify-between', t.tier === d.tier.current && 'text-white')}>
                <span>{title(t.tier)} · {t.minActiveVenues}+ active venues</span><span>{t.rate}%</span>
              </li>
            ))}
          </ul>
          <p className="text-[11px] text-gray-600 mt-3">An active venue had at least one paid booking in the last 30 days. Tiers are recalculated daily.</p>
        </div>
      </div>

      {d.leads.total === 0 && (
        <div className={cx(card, 'p-6 mt-4 flex flex-col sm:flex-row sm:items-center gap-4 justify-between')}>
          <div>
            <h2 className="font-semibold">Submit your first venue</h2>
            <p className="text-sm text-gray-400 mt-1">Tell us about a football venue that isn't on PitchLink yet. Once an admin approves it, you can link the owner and start earning.</p>
          </div>
          <LinkButton to="/agents/portal/leads/new">Get started <ArrowRight size={16} /></LinkButton>
        </div>
      )}
    </>
  );
};

export default OverviewPage;
