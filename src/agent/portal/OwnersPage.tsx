import React, { useState } from 'react';
import { Building2, KeyRound, Mail, Search, UserPlus, Users } from 'lucide-react';
import { api, errorText } from '../api';
import { linkTo, navigate } from '../router';
import { Alert, Badge, Button, Empty, Field, LinkButton, Pager, Paged, Spinner, Stat, card, cx, formatDate, formatDateTime, inputClass, naira, useApi } from '../ui';
import { PageTitle } from './PortalLayout';

export interface OwnerRow {
  id: number;
  ownerId: number;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string | null;
  ownerJoinedAt: string;
  venueCount: number;
  status: 'ACTIVE' | 'EXPIRED' | 'REVOKED';
  method: 'OTP' | 'ADMIN';
  linkedAt: string;
  commissionEndsAt: string;
  statusReason: string | null;
  paidBookings: number;
  lastPaidBookingAt: string | null;
  eligibleRevenue: number;
  earnings: number;
}

interface OwnerDetail extends OwnerRow {
  venues: { id: number; name: string; location: string; pitchCount: number; listedAt: string; paidBookings: number; earnings: number }[];
}

const ownerPath = (id: number) => `/agents/portal/owners/${id}`;
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

// ─── List ────────────────────────────────────────────────────────────────────

export const OwnersPage: React.FC = () => {
  const [status, setStatus] = useState('');
  const [q, setQ] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const params = new URLSearchParams({ page: String(page), limit: '20', ...(status && { status }), ...(search && { q: search }) });
  const { data, error, loading } = useApi<Paged<OwnerRow>>(`/agent/owners?${params}`);
  const filtered = !!(status || search);

  return (
    <>
      <PageTitle
        title="Pitch owners"
        subtitle="Owners you onboarded. You earn on paid bookings at all their venues for 12 months from linking."
        action={<LinkButton to="/agents/portal/owners/link"><UserPlus size={16} /> Link a pitch owner</LinkButton>}
      />
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <form className="relative flex-1" onSubmit={(e) => { e.preventDefault(); setSearch(q.trim()); setPage(1); }}>
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input className={cx(inputClass, 'pl-10')} placeholder="Search by owner name or email" value={q} onChange={(e) => setQ(e.target.value)} />
        </form>
        <select className={cx(inputClass, 'sm:max-w-[220px]')} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All owners</option>
          <option value="ACTIVE">Earning</option>
          <option value="EXPIRED">12 months ended</option>
          <option value="REVOKED">Unlinked</option>
        </select>
      </div>
      {error && <Alert tone="error">{error}</Alert>}
      {loading && !data ? <Spinner /> : data && data.items.length === 0 ? (
        <Empty icon={<Users size={28} />} title={filtered ? 'No owners match' : 'No pitch owners yet'}>
          {!filtered && <>
            <p>Help a pitch owner register in the PitchLink Host app, then link them here with the code we email them.</p>
            <LinkButton to="/agents/portal/owners/link" className="mt-4"><UserPlus size={16} /> Link your first owner</LinkButton>
          </>}
        </Empty>
      ) : data && (
        <>
          <div className="hidden md:block overflow-x-auto">
            <table className={cx(card, 'w-full text-sm')}>
              <thead className="text-xs text-gray-500 uppercase tracking-wider">
                <tr className="border-b border-[#1A1A1A]">
                  {['Owner', 'Venues', 'Status', 'Commission period', 'Paid bookings', 'Your earnings'].map((h, i) => (
                    <th key={h} className={cx('px-4 py-3 font-medium', i >= 4 ? 'text-right' : 'text-left')}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A1A1A]">
                {data.items.map((o) => (
                  <tr key={o.id} className="hover:bg-white/[0.02] cursor-pointer" onClick={() => navigate(ownerPath(o.id))}>
                    <td className="px-4 py-3">
                      <a href={ownerPath(o.id)} onClick={(e) => { e.stopPropagation(); linkTo(ownerPath(o.id))(e); }} className="font-semibold hover:text-brand">{o.ownerName}</a>
                      <p className="text-xs text-gray-500">{o.ownerEmail}</p>
                    </td>
                    <td className="px-4 py-3 text-gray-300">{o.venueCount}</td>
                    <td className="px-4 py-3"><Badge status={o.status} /></td>
                    <td className="px-4 py-3 text-gray-300">{formatDate(o.linkedAt)} – {formatDate(o.commissionEndsAt)}</td>
                    <td className="px-4 py-3 text-right text-gray-300">{o.paidBookings}</td>
                    <td className="px-4 py-3 text-right font-semibold text-brand">{naira(o.earnings)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="md:hidden space-y-3">
            {data.items.map((o) => (
              <a key={o.id} href={ownerPath(o.id)} onClick={linkTo(ownerPath(o.id))} className={cx(card, 'block p-4')}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0"><p className="font-semibold truncate">{o.ownerName}</p><p className="text-xs text-gray-500 truncate">{plural(o.venueCount, 'venue')} · {o.ownerEmail}</p></div>
                  <Badge status={o.status} />
                </div>
                <div className="grid grid-cols-2 gap-3 mt-3 text-sm">
                  <div><p className="text-xs text-gray-500">Your earnings</p><p className="font-semibold text-brand">{naira(o.earnings)}</p></div>
                  <div><p className="text-xs text-gray-500">Commission until</p><p>{formatDate(o.commissionEndsAt)}</p></div>
                </div>
              </a>
            ))}
          </div>
          <Pager page={data.page} totalPages={data.totalPages} onPage={setPage} />
        </>
      )}
    </>
  );
};

// ─── Link an owner ───────────────────────────────────────────────────────────

/**
 * Step 1: the agent enters the email the owner registered with in the Host app,
 * and we email the owner a code. Step 2: the owner reads the code to the agent.
 */
export const LinkOwnerPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState<{ ownerName: string; sentTo: string; expiresAt: string } | null>(null);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const request = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setError(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('Enter the email the owner registered with in the PitchLink Host app');
    setBusy(true);
    try {
      setSent(await api('POST', '/agent/owners/link/request', { ownerEmail: email.trim() }));
      setCode('');
    } catch (err) { setError(errorText(err)); } finally { setBusy(false); }
  };

  const verify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!/^\d{6}$/.test(code.trim())) return setError('Enter the 6-digit code');
    setBusy(true);
    try {
      const linked = await api<OwnerRow>('POST', '/agent/owners/link/verify', { ownerEmail: email.trim(), code: code.trim() });
      navigate(`${ownerPath(linked.id)}?linked=1`);
    } catch (err) { setError(errorText(err)); } finally { setBusy(false); }
  };

  return (
    <>
      <a href="/agents/portal/owners" onClick={linkTo('/agents/portal/owners')} className="text-sm text-gray-400 hover:text-white">← Pitch owners</a>
      <PageTitle title="Link a pitch owner" subtitle="Confirm that you onboarded this owner, so their bookings earn you commission." />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className={cx(card, 'p-6 lg:col-span-2')}>
          {error && <div className="mb-4"><Alert tone="error">{error}</Alert></div>}
          {!sent ? (
            <form onSubmit={request}>
              <h2 className="font-semibold flex items-center gap-2"><Mail size={18} className="text-brand" /> Owner's email</h2>
              <p className="text-sm text-gray-400 mt-1 mb-4">The email the owner used to register in the PitchLink Host app. We'll send them a 6-digit code.</p>
              <Field label="Owner's Host app email" required>
                <input type="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} autoFocus autoComplete="off" placeholder="owner@example.com" />
              </Field>
              <Button type="submit" loading={busy} className="mt-4" icon={<Mail size={16} />}>Send code to owner</Button>
            </form>
          ) : (
            <form onSubmit={verify}>
              <h2 className="font-semibold flex items-center gap-2"><KeyRound size={18} className="text-brand" /> Enter the owner's code</h2>
              <div className="mt-4"><Alert tone="success">Code sent to {sent.ownerName} at {sent.sentTo}. It expires at {formatDateTime(sent.expiresAt)}.</Alert></div>
              <p className="text-sm text-gray-400 mt-4 mb-3">Ask the owner to check their email and read the code to you.</p>
              <Field label="6-digit code" required>
                <input className={cx(inputClass, 'tracking-[0.5em] font-mono text-lg')} inputMode="numeric" maxLength={6} autoComplete="one-time-code"
                  value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} autoFocus />
              </Field>
              <div className="flex flex-wrap items-center gap-3 mt-4">
                <Button type="submit" loading={busy}>Link owner</Button>
                <button type="button" onClick={() => { setSent(null); setError(null); }} className="text-sm text-gray-500 hover:text-white">Wrong email or no code? Start again</button>
              </div>
            </form>
          )}
        </div>

        <div className={cx(card, 'p-6 text-sm text-gray-400 space-y-3')}>
          <h2 className="font-semibold text-white">Before you link</h2>
          <p>1. Help the owner download the <span className="text-white">PitchLink Host</span> app and register with their own email. Never register for them or ask for their password.</p>
          <p>2. The owner adds their venues and pitches in the Host app. You don't add venues; every venue they add counts for you.</p>
          <p>3. Link them here within 30 days of them registering. Owners who were already on PitchLink can't be linked.</p>
          <p>4. From the moment they're linked, you earn on their paid bookings for 12 months.</p>
        </div>
      </div>
    </>
  );
};

// ─── One owner ───────────────────────────────────────────────────────────────

export const OwnerDetailPage: React.FC<{ id: string }> = ({ id }) => {
  const { data: o, error, loading } = useApi<OwnerDetail>(`/agent/owners/${id}`);
  const justLinked = new URLSearchParams(window.location.search).has('linked');

  if (loading && !o) return <Spinner />;
  if (error || !o) return <Alert tone="error">{error ?? 'Pitch owner not found'}</Alert>;

  return (
    <>
      <a href="/agents/portal/owners" onClick={linkTo('/agents/portal/owners')} className="text-sm text-gray-400 hover:text-white">← Pitch owners</a>
      <PageTitle title={o.ownerName} subtitle={<>{o.ownerEmail}{o.ownerPhone && <> · {o.ownerPhone}</>}</>} action={<Badge status={o.status} />} />

      {justLinked && o.status === 'ACTIVE' && (
        <div className="mb-4"><Alert tone="success" title="Owner linked">
          You now earn on paid bookings at all of {o.ownerName}'s venues until {formatDate(o.commissionEndsAt)}, including venues they add later.
        </Alert></div>
      )}
      {o.status === 'REVOKED' && <div className="mb-4"><Alert tone="error" title="Unlinked by PitchLink">{o.statusReason ?? 'This owner no longer earns you commission.'}</Alert></div>}
      {o.status === 'EXPIRED' && <div className="mb-4"><Alert tone="info">Your 12-month commission period for this owner has ended. Their venues stay on PitchLink.</Alert></div>}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Stat label="Your earnings" value={naira(o.earnings)} accent />
        <Stat label="Paid bookings" value={o.paidBookings} hint={o.lastPaidBookingAt ? `Last on ${formatDate(o.lastPaidBookingAt)}` : 'None yet'} />
        <Stat label="Linked on" value={formatDate(o.linkedAt)} hint={o.method === 'ADMIN' ? 'Linked by PitchLink' : 'Confirmed by the owner'} />
        <Stat label="Commission until" value={formatDate(o.commissionEndsAt)} />
      </div>

      <div className={cx(card, 'mt-4')}>
        <div className="px-5 py-4 border-b border-[#1A1A1A]">
          <h2 className="font-semibold">Venues</h2>
          <p className="text-xs text-gray-500 mt-0.5">Added by the owner in the Host app. Bookings at every one of them earn you commission.</p>
        </div>
        {o.venues.length === 0 ? (
          <Empty icon={<Building2 size={28} />} title="No venues yet">
            {o.ownerName} hasn't added a venue in the PitchLink Host app yet. Help them list their venue and pitches so players can book.
          </Empty>
        ) : (
          <div className="divide-y divide-[#1A1A1A]">
            {o.venues.map((v) => (
              <div key={v.id} className="flex items-center gap-4 px-5 py-4">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate">{v.name}</p>
                  <p className="text-xs text-gray-500">{v.location} · {plural(v.pitchCount, 'pitch', 'pitches')} · Listed {formatDate(v.listedAt)}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-brand">{naira(v.earnings)}</p>
                  <p className="text-xs text-gray-500">{plural(v.paidBookings, 'paid booking')}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};
