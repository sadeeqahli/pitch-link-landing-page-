import React, { useState } from 'react';
import { Building2 } from 'lucide-react';
import { Alert, Badge, Empty, LinkButton, Pager, Paged, Spinner, card, cx, formatDate, inputClass, naira, useApi } from '../ui';
import { PageTitle } from './PortalLayout';

interface VenueRow {
  attributionId: number;
  venueId: number;
  venueRef: string;
  venueName: string;
  location: string;
  pitchCount: number;
  leadId: number;
  submittedAt: string;
  verifiedAt: string | null;
  status: string;
  commissionStartsAt: string | null;
  commissionEndsAt: string | null;
  eligibleRevenue: number;
  earnings: number;
}

const VenuesPage: React.FC = () => {
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const { data, error, loading } = useApi<Paged<VenueRow>>(`/agent/venues?page=${page}&limit=20${status ? `&status=${status}` : ''}`);

  return (
    <>
      <PageTitle title="Venues" subtitle="Venues attributed to you, and how much each has earned you." />
      <select className={cx(inputClass, 'sm:max-w-[240px] mb-4')} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
        <option value="">All venues</option>
        <option value="PENDING_VERIFICATION">Awaiting verification</option>
        <option value="ACTIVE">Earning</option>
        <option value="EXPIRED">Commission period ended</option>
        <option value="REVOKED">Removed</option>
      </select>
      {error && <Alert tone="error">{error}</Alert>}
      {loading && !data ? <Spinner /> : data && data.items.length === 0 ? (
        <Empty icon={<Building2 size={28} />} title="No venues yet">
          <p>Venues appear here after you link an owner and choose their venue.</p>
          <LinkButton to="/agents/portal/leads" variant="secondary" className="mt-4">Go to leads</LinkButton>
        </Empty>
      ) : data && (
        <>
          <div className="hidden md:block overflow-x-auto">
            <table className={cx(card, 'w-full text-sm')}>
              <thead className="text-xs text-gray-500 uppercase tracking-wider">
                <tr className="border-b border-[#1A1A1A]">
                  {['Venue', 'Status', 'Verified', 'Commission period', 'PitchLink commission', 'Your earnings'].map((h, i) => (
                    <th key={h} className={cx('px-4 py-3 font-medium', i >= 4 ? 'text-right' : 'text-left')}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A1A1A]">
                {data.items.map((v) => (
                  <tr key={v.attributionId}>
                    <td className="px-4 py-3"><p className="font-semibold">{v.venueName}</p><p className="text-xs text-gray-500">{v.venueRef} · {v.location} · {v.pitchCount} pitch{v.pitchCount === 1 ? '' : 'es'}</p></td>
                    <td className="px-4 py-3"><Badge status={v.status} /></td>
                    <td className="px-4 py-3 text-gray-300">{formatDate(v.verifiedAt)}</td>
                    <td className="px-4 py-3 text-gray-300">{v.commissionStartsAt ? `${formatDate(v.commissionStartsAt)} – ${formatDate(v.commissionEndsAt)}` : '—'}</td>
                    <td className="px-4 py-3 text-right text-gray-300">{naira(v.eligibleRevenue)}</td>
                    <td className="px-4 py-3 text-right font-semibold text-brand">{naira(v.earnings)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="md:hidden space-y-3">
            {data.items.map((v) => (
              <div key={v.attributionId} className={cx(card, 'p-4')}>
                <div className="flex items-start justify-between gap-3">
                  <div><p className="font-semibold">{v.venueName}</p><p className="text-xs text-gray-500">{v.venueRef} · {v.location}</p></div>
                  <Badge status={v.status} />
                </div>
                <div className="grid grid-cols-2 gap-3 mt-3 text-sm">
                  <div><p className="text-xs text-gray-500">Your earnings</p><p className="font-semibold text-brand">{naira(v.earnings)}</p></div>
                  <div><p className="text-xs text-gray-500">Commission until</p><p>{formatDate(v.commissionEndsAt)}</p></div>
                </div>
              </div>
            ))}
          </div>
          <Pager page={data.page} totalPages={data.totalPages} onPage={setPage} />
        </>
      )}
    </>
  );
};

export default VenuesPage;
