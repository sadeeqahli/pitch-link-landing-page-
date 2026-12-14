import React, { useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { Alert, Badge, Empty, Pager, Paged, Spinner, Stat, card, cx, formatDateTime, inputClass, naira, useApi } from '../ui';
import { PageTitle } from './PortalLayout';

interface Entry { id: number; date: string; ownerId: number; ownerName: string; venueName: string; bookingRef: string; platformCommission: number; rate: number; amount: number; status: string; reversalReason: string | null }
type Earnings = Paged<Entry> & { summary: { eligibleRevenue: number; earned: number; reversed: number } };
interface Month { month: string; earned: number; reversed: number; bookings: number }

const monthLabel = (m: string) => new Date(`${m}-01T12:00:00`).toLocaleDateString('en-NG', { month: 'short', year: 'numeric' });

const EarningsPage: React.FC = () => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const params = new URLSearchParams({ page: String(page), limit: '20', ...(from && { from }), ...(to && { to }), ...(status && { status }) });
  const { data, error, loading } = useApi<Earnings>(`/agent/earnings?${params}`);
  const monthly = useApi<Month[]>('/agent/earnings/monthly');
  const reset = (fn: (v: string) => void) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => { fn(e.target.value); setPage(1); };

  return (
    <>
      <PageTitle title="Earnings" subtitle="You earn your tier's percentage of PitchLink's net revenue (after payment processing fees and other charges) on each paid booking at your pitch owners' venues. It is credited to your wallet as soon as the booking is paid." />

      {monthly.data && monthly.data.length > 0 && (
        <div className={cx(card, 'p-5 mb-4 overflow-x-auto')}>
          <h2 className="font-semibold mb-3">By month</h2>
          <table className="w-full text-sm min-w-[420px]">
            <thead className="text-xs text-gray-500 uppercase tracking-wider"><tr><th className="text-left py-2 font-medium">Month</th><th className="text-right font-medium">Bookings</th><th className="text-right font-medium">Earned</th><th className="text-right font-medium">Reversed</th><th className="text-right font-medium">Net</th></tr></thead>
            <tbody className="divide-y divide-[#1A1A1A]">
              {monthly.data.slice(0, 12).map((m) => (
                <tr key={m.month}>
                  <td className="py-2.5">{monthLabel(m.month)}</td>
                  <td className="text-right text-gray-300">{m.bookings}</td>
                  <td className="text-right">{naira(m.earned)}</td>
                  <td className="text-right text-red-300">{m.reversed ? `−${naira(m.reversed)}` : '—'}</td>
                  <td className="text-right font-semibold text-brand">{naira(m.earned - m.reversed)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex flex-wrap gap-3 mb-4 items-end">
        <label className="text-xs text-gray-500">From<input type="date" className={cx(inputClass, 'mt-1 h-[46px]')} value={from} onChange={reset(setFrom)} /></label>
        <label className="text-xs text-gray-500">To<input type="date" className={cx(inputClass, 'mt-1 h-[46px]')} value={to} onChange={reset(setTo)} /></label>
        <label className="text-xs text-gray-500">Status
          <select className={cx(inputClass, 'mt-1 h-[46px]')} value={status} onChange={reset(setStatus)}>
            <option value="">All</option><option value="CREDITED">Credited</option><option value="REVERSED">Reversed</option>
          </select>
        </label>
        {(from || to || status) && <button className="text-sm text-gray-400 hover:text-white pb-3" onClick={() => { setFrom(''); setTo(''); setStatus(''); setPage(1); }}>Clear</button>}
      </div>

      {error && <Alert tone="error">{error}</Alert>}
      {loading && !data ? <Spinner /> : data && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
            <Stat label="PitchLink net revenue on your owners' bookings" value={naira(data.summary.eligibleRevenue)} />
            <Stat label="You earned" value={naira(data.summary.earned)} accent />
            <Stat label="Reversed (refunds)" value={naira(data.summary.reversed)} />
          </div>
          {data.items.length === 0 ? <Empty icon={<TrendingUp size={28} />} title="No commission yet">Commission appears here when a pitch owner you linked gets a paid booking.</Empty> : (
            <div className={cx(card, 'divide-y divide-[#1A1A1A]')}>
              {data.items.map((e) => (
                <div key={e.id} className="flex items-center gap-4 p-4">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate">{e.venueName} <span className="text-gray-500 font-normal">· {e.ownerName}</span></p>
                    <p className="text-xs text-gray-500">{formatDateTime(e.date)} · Booking {e.bookingRef} · {e.rate}% of {naira(e.platformCommission)} net revenue</p>
                    {e.reversalReason && <p className="text-xs text-red-300 mt-1">{e.reversalReason}</p>}
                  </div>
                  <div className="text-right">
                    <p className={cx('font-semibold', e.status === 'REVERSED' ? 'text-gray-500 line-through' : 'text-brand')}>{naira(e.amount)}</p>
                    <Badge status={e.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
          <Pager page={data.page} totalPages={data.totalPages} onPage={setPage} />
        </>
      )}
    </>
  );
};

export default EarningsPage;
