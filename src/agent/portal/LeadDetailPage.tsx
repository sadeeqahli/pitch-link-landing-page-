import React, { useState } from 'react';
import { CheckCircle2, Circle, KeyRound, Mail } from 'lucide-react';
import { api, errorText } from '../api';
import { linkTo } from '../router';
import { Alert, Badge, Button, Field, Spinner, card, cx, formatDate, formatDateTime, inputClass, useApi } from '../ui';
import { Lead, nextStep } from './LeadsPage';
import { PageTitle } from './PortalLayout';

interface OwnerVenue { id: number; name: string; city: string; state: string; area: string | null; pitchCount: number; listedAt: string; eligible: boolean; reason: string | null }

const STEPS = ['Submitted', 'Approved by admin', 'Owner linked', 'Venue chosen', 'Verified — earning'];

const stepIndex = (l: Lead) => {
  if (['VERIFIED', 'ACTIVE', 'EXPIRED'].includes(l.status) && l.attribution) return 5;
  if (l.attribution || l.status === 'AWAITING_VERIFICATION') return 4;
  if (l.ownerLinked || l.status === 'OWNER_ONBOARDING') return 3;
  if (['APPROVED', 'CONTACTED'].includes(l.status)) return 2;
  return 1;
};

/** Step 1 of linking: send a code to the owner's Host app email. Step 2: enter the code they read out. */
const OwnerLinkCard: React.FC<{ lead: Lead; onLinked: () => void }> = ({ lead, onLinked }) => {
  const [email, setEmail] = useState(lead.ownerEmail ?? '');
  const [sent, setSent] = useState<{ sentTo: string; expiresAt: string } | null>(null);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const request = async () => {
    setError(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Enter the email the owner uses for the PitchLink Host app");
    setBusy(true);
    try {
      setSent(await api('POST', `/agent/leads/${lead.id}/owner-link/request`, { ownerEmail: email.trim() }));
      setCode('');
    } catch (e) { setError(errorText(e)); } finally { setBusy(false); }
  };

  const verify = async () => {
    setError(null);
    if (!/^\d{6}$/.test(code.trim())) return setError('Enter the 6-digit code');
    setBusy(true);
    try {
      await api('POST', `/agent/leads/${lead.id}/owner-link/verify`, { code: code.trim() });
      onLinked();
    } catch (e) { setError(errorText(e)); } finally { setBusy(false); }
  };

  return (
    <div className={cx(card, 'p-6 border-brand/30')}>
      <h2 className="font-semibold flex items-center gap-2"><KeyRound size={18} className="text-brand" /> Link the owner</h2>
      <p className="text-sm text-gray-400 mt-1">
        The owner needs a PitchLink Host app account. We'll email them a code; ask them to read it to you, then enter it here.
      </p>
      {error && <div className="mt-4"><Alert tone="error">{error}</Alert></div>}
      {!sent ? (
        <div className="flex flex-col sm:flex-row gap-3 mt-4 sm:items-end">
          <div className="flex-1"><Field label="Owner's Host app email"><input type="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} /></Field></div>
          <Button onClick={request} loading={busy} icon={<Mail size={16} />}>Send code</Button>
        </div>
      ) : (
        <>
          <div className="mt-4"><Alert tone="success">Code sent to {sent.sentTo}. It expires at {formatDateTime(sent.expiresAt)}.</Alert></div>
          <div className="flex flex-col sm:flex-row gap-3 mt-4 sm:items-end">
            <div className="flex-1">
              <Field label="6-digit code">
                <input className={cx(inputClass, 'tracking-[0.5em] font-mono text-lg')} inputMode="numeric" maxLength={6} autoComplete="one-time-code"
                  value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} autoFocus />
              </Field>
            </div>
            <Button onClick={verify} loading={busy}>Link owner</Button>
          </div>
          <button onClick={() => setSent(null)} className="text-xs text-gray-500 hover:text-white mt-3">Wrong email or no code? Send again</button>
        </>
      )}
    </div>
  );
};

const VenuePicker: React.FC<{ lead: Lead; onDone: (msg: string) => void }> = ({ lead, onDone }) => {
  const { data, error, loading } = useApi<OwnerVenue[]>(`/agent/leads/${lead.id}/owner-venues`);
  const [chosen, setChosen] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const submit = async () => {
    if (!chosen) return;
    setBusy(true); setErr(null);
    try {
      const res = await api<{ message: string }>('POST', `/agent/leads/${lead.id}/venue`, { venueId: chosen });
      onDone(res.message);
    } catch (e) { setErr(errorText(e)); } finally { setBusy(false); }
  };

  return (
    <div className={cx(card, 'p-6 border-brand/30')}>
      <h2 className="font-semibold">Choose the venue for this lead</h2>
      <p className="text-sm text-gray-400 mt-1">These are the venues on the owner's PitchLink account. Pick the one you introduced.</p>
      {(error || err) && <div className="mt-4"><Alert tone="error">{error ?? err}</Alert></div>}
      {loading ? <Spinner /> : data && data.length === 0 ? (
        <div className="mt-4"><Alert tone="info">The owner hasn't added a venue in the Host app yet. Once they do, come back here and choose it.</Alert></div>
      ) : (
        <div className="space-y-2 mt-4">
          {data?.map((v) => (
            <label key={v.id} className={cx('flex items-start gap-3 p-4 rounded-xl border cursor-pointer',
              !v.eligible ? 'opacity-50 cursor-not-allowed border-[#1A1A1A]' : chosen === v.id ? 'border-brand bg-brand/5' : 'border-[#222] hover:border-[#333]')}>
              <input type="radio" name="venue" disabled={!v.eligible} checked={chosen === v.id} onChange={() => setChosen(v.id)} className="mt-1 accent-[#0BDA51]" />
              <div className="flex-1">
                <p className="font-semibold">{v.name}</p>
                <p className="text-xs text-gray-500">{[v.area, v.city, v.state].filter(Boolean).join(', ')} · {v.pitchCount} pitch{v.pitchCount === 1 ? '' : 'es'} · Listed {formatDate(v.listedAt)}</p>
                {!v.eligible && <p className="text-xs text-red-300 mt-1">{v.reason}</p>}
              </div>
            </label>
          ))}
          <Button onClick={submit} loading={busy} disabled={!chosen} className="mt-2">Send for verification</Button>
        </div>
      )}
    </div>
  );
};

const LeadDetailPage: React.FC<{ id: string }> = ({ id }) => {
  const { data: lead, error, loading, reload } = useApi<Lead>(`/agent/leads/${id}`);
  const [flash, setFlash] = useState<string | null>(() =>
    new URLSearchParams(window.location.search).has('submitted') ? 'Lead submitted. An admin will review it shortly.' : null);

  if (loading && !lead) return <Spinner />;
  if (error || !lead) return <Alert tone="error">{error ?? 'Lead not found'}</Alert>;

  const step = stepIndex(lead);
  const canLink = ['APPROVED', 'CONTACTED'].includes(lead.status) && !lead.ownerLinked;
  const canPickVenue = lead.ownerLinked && !lead.attribution && lead.status === 'OWNER_ONBOARDING';
  const closed = ['REJECTED', 'EXPIRED', 'SUSPENDED'].includes(lead.status);

  return (
    <>
      <a href="/agents/portal/leads" onClick={linkTo('/agents/portal/leads')} className="text-sm text-gray-400 hover:text-white">← Leads</a>
      <PageTitle title={lead.venueName} subtitle={<>{lead.leadCode} · Submitted {formatDate(lead.submittedAt)}</>} action={<Badge status={lead.status} />} />

      {flash && <div className="mb-4"><Alert tone="success">{flash}</Alert></div>}
      {lead.underDuplicateReview && ['SUBMITTED', 'PENDING_REVIEW'].includes(lead.status) && (
        <div className="mb-4"><Alert tone="warning">This venue or owner matches a record already on PitchLink. An admin will check it before deciding.</Alert></div>
      )}
      {lead.status === 'REJECTED' && <div className="mb-4"><Alert tone="error" title="Lead not approved">{lead.rejectionReason ?? 'No reason given.'}</Alert></div>}
      {lead.status === 'EXPIRED' && <div className="mb-4"><Alert tone="warning">This lead's protection period ended before the venue was verified.</Alert></div>}

      {!closed && (
        <div className={cx(card, 'p-5 mb-4')}>
          <ol className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {STEPS.map((s, i) => {
              const done = i < step;
              const current = i === step;
              return (
                <li key={s} className={cx('flex sm:flex-col items-center sm:items-start gap-2 text-sm', done ? 'text-brand' : current ? 'text-white' : 'text-gray-600')}>
                  {done ? <CheckCircle2 size={18} /> : <Circle size={18} />}<span>{s}</span>
                </li>
              );
            })}
          </ol>
          <p className="text-sm text-gray-400 mt-4">Next: <span className="text-white">{nextStep(lead)}</span>
            {lead.protectedUntil && step < 5 && <> · Protected until {formatDate(lead.protectedUntil)}</>}
          </p>
        </div>
      )}

      <div className="space-y-4">
        {canLink && <OwnerLinkCard lead={lead} onLinked={() => { setFlash("Owner linked. Now choose the owner's venue."); reload(); }} />}
        {canPickVenue && <VenuePicker lead={lead} onDone={(m) => { setFlash(m); reload(); }} />}

        {lead.attribution && (
          <div className={cx(card, 'p-6')}>
            <h2 className="font-semibold mb-3">Attributed venue</h2>
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
              <div><dt className="text-gray-500 text-xs">Venue</dt><dd>{lead.attribution.venueName ?? '—'}</dd></div>
              <div><dt className="text-gray-500 text-xs">Status</dt><dd><Badge status={lead.attribution.status} /></dd></div>
              <div><dt className="text-gray-500 text-xs">Commission from</dt><dd>{formatDate(lead.attribution.startsAt)}</dd></div>
              <div><dt className="text-gray-500 text-xs">Commission until</dt><dd>{formatDate(lead.attribution.endsAt)}</dd></div>
            </dl>
          </div>
        )}

        <div className={cx(card, 'p-6')}>
          <h2 className="font-semibold mb-3">Details you submitted</h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {[
              ['Address', `${lead.address}, ${lead.city}, ${lead.state}`],
              ['Pitches', lead.pitchCount],
              ['Owner', lead.ownerName],
              ['Owner phone', lead.ownerPhone],
              ['Owner email', lead.ownerEmail ?? '—'],
              ['Notes', lead.notes ?? '—'],
            ].map(([k, v]) => <div key={k as string}><dt className="text-gray-500 text-xs">{k}</dt><dd className="break-words">{v}</dd></div>)}
          </dl>
          {lead.photos.length > 0 && (
            <div className="flex flex-wrap gap-3 mt-4">
              {lead.photos.map((p) => <a key={p} href={p} target="_blank" rel="noreferrer"><img src={p} alt="" className="w-24 h-24 rounded-xl object-cover border border-[#222]" /></a>)}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default LeadDetailPage;
