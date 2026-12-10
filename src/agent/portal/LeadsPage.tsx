import React, { useState } from 'react';
import { ChevronRight, ClipboardList, ImagePlus, Plus, X } from 'lucide-react';
import { api, errorText } from '../api';
import { NIGERIAN_STATES } from '../content';
import { linkTo, navigate } from '../router';
import { Alert, Badge, Button, Empty, Field, LinkButton, Pager, Paged, Spinner, card, cx, formatDate, inputClass, useApi } from '../ui';
import { PageTitle } from './PortalLayout';

export interface Lead {
  id: number;
  leadCode: string;
  venueName: string;
  address: string;
  state: string;
  city: string;
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string | null;
  pitchCount: number;
  notes: string | null;
  photos: string[];
  status: string;
  underDuplicateReview: boolean;
  rejectionReason: string | null;
  protectedUntil: string | null;
  ownerLinked: boolean;
  attribution: { status: string; startsAt: string | null; endsAt: string | null; venueName?: string } | null;
  submittedAt: string;
}

const FILTERS = [
  ['', 'All'], ['SUBMITTED', 'Submitted'], ['PENDING_REVIEW', 'Under review'], ['APPROVED', 'Approved'],
  ['OWNER_ONBOARDING', 'Owner linked'], ['AWAITING_VERIFICATION', 'Awaiting verification'], ['ACTIVE', 'Active'],
  ['REJECTED', 'Rejected'], ['EXPIRED', 'Expired'],
];

/** What the agent should do next for a lead, shown in the list. */
export const nextStep = (l: Lead) => {
  switch (l.status) {
    case 'SUBMITTED':
    case 'PENDING_REVIEW': return 'Waiting for admin review';
    case 'APPROVED':
    case 'CONTACTED': return 'Link the owner by OTP';
    case 'OWNER_ONBOARDING': return l.attribution ? 'Waiting for admin verification' : "Choose the owner's venue";
    case 'AWAITING_VERIFICATION': return 'Waiting for admin verification';
    case 'VERIFIED':
    case 'ACTIVE': return 'Earning commission';
    case 'REJECTED': return l.rejectionReason ?? 'Not approved';
    default: return '';
  }
};

export const LeadsPage: React.FC = () => {
  const [status, setStatus] = useState('');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const params = new URLSearchParams({ page: String(page), limit: '20', ...(status && { status }), ...(q.trim() && { q: q.trim() }) });
  const { data, error, loading } = useApi<Paged<Lead>>(`/agent/leads?${params}`);

  return (
    <>
      <PageTitle title="Leads" subtitle="Venues you've submitted, and what happens next." action={<LinkButton to="/agents/portal/leads/new"><Plus size={16} /> Submit a venue</LinkButton>} />
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <input className={cx(inputClass, 'sm:max-w-xs')} placeholder="Search venue or owner" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
        <select className={cx(inputClass, 'sm:max-w-[220px]')} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          {FILTERS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </div>
      {error && <Alert tone="error">{error}</Alert>}
      {loading && !data ? <Spinner /> : data && data.items.length === 0 ? (
        <Empty icon={<ClipboardList size={28} />} title={status || q ? 'No leads match' : 'No leads yet'}>
          {!status && !q && <LinkButton to="/agents/portal/leads/new" className="mt-4">Submit your first venue</LinkButton>}
        </Empty>
      ) : data && (
        <div className={cx(card, 'divide-y divide-[#1A1A1A] overflow-hidden')}>
          {data.items.map((l) => (
            <a key={l.id} href={`/agents/portal/leads/${l.id}`} onClick={linkTo(`/agents/portal/leads/${l.id}`)} className="flex items-center gap-4 p-4 hover:bg-white/[0.03]">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold truncate">{l.venueName}</span>
                  <Badge status={l.status} />
                </div>
                <p className="text-xs text-gray-500 mt-1">{l.leadCode} · {l.city}, {l.state} · Submitted {formatDate(l.submittedAt)}</p>
                <p className="text-xs text-gray-300 mt-1">{nextStep(l)}</p>
              </div>
              <ChevronRight size={18} className="text-gray-600 shrink-0" />
            </a>
          ))}
        </div>
      )}
      {data && <Pager page={data.page} totalPages={data.totalPages} onPage={setPage} />}
    </>
  );
};

const EMPTY = { venueName: '', address: '', state: '', city: '', ownerName: '', ownerPhone: '', ownerEmail: '', pitchCount: '1', latitude: '', longitude: '', notes: '' };

export const NewLeadPage: React.FC = () => {
  const [form, setForm] = useState(EMPTY);
  const [photos, setPhotos] = useState<File[]>([]);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [locating, setLocating] = useState(false);

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const addPhotos = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = (e.target.files ? Array.from(e.target.files as ArrayLike<File>) : []).filter((f: File) => f.type.startsWith('image/'));
    setPhotos((p) => [...p, ...files].slice(0, 5));
    e.target.value = '';
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => { setForm((f) => ({ ...f, latitude: pos.coords.latitude.toFixed(6), longitude: pos.coords.longitude.toFixed(6) })); setLocating(false); },
      () => setLocating(false),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.venueName.trim()) e.venueName = 'Enter the venue name';
    if (form.address.trim().length < 5) e.address = 'Enter the venue address';
    if (!form.state) e.state = 'Choose the state';
    if (!form.city.trim()) e.city = 'Enter the city or area';
    if (!form.ownerName.trim()) e.ownerName = "Enter the owner's name";
    if (form.ownerPhone.replace(/\D/g, '').length < 10) e.ownerPhone = 'Enter a valid phone number';
    if (form.ownerEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.ownerEmail.trim())) e.ownerEmail = 'Enter a valid email';
    const n = Number(form.pitchCount);
    if (!Number.isInteger(n) || n < 1 || n > 100) e.pitchCount = 'Between 1 and 100';
    if (photos.some((p) => p.size > 5 * 1024 * 1024)) e.photos = 'Each photo must be under 5 MB';
    if (!consent) e.consent = "You must confirm you have the owner's permission";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;
    setSubmitting(true);
    try {
      const fd = new FormData();
      (Object.keys(form) as Array<keyof typeof EMPTY & string>).forEach((k) => { const v = form[k].trim(); if (v) fd.append(k, v); });
      fd.append('consentConfirmed', 'true');
      photos.forEach((p) => fd.append('photos', p));
      const lead = await api<Lead>('POST', '/agent/leads', fd);
      navigate(`/agents/portal/leads/${lead.id}?submitted=1`, { replace: true });
    } catch (err) {
      setServerError(errorText(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <a href="/agents/portal/leads" onClick={linkTo('/agents/portal/leads')} className="text-sm text-gray-400 hover:text-white">← Leads</a>
      <PageTitle title="Submit a venue" subtitle="Only submit venues that aren't on PitchLink yet. Your lead is protected for 30 days once approved." />
      <form onSubmit={submit} noValidate className={cx(card, 'p-6 sm:p-8 space-y-6 max-w-3xl')}>
        {serverError && <Alert tone="error">{serverError}</Alert>}
        <fieldset className="space-y-5">
          <legend className="text-sm font-semibold text-brand mb-1">Venue</legend>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="sm:col-span-2"><Field label="Venue name" required error={errors.venueName}><input className={inputClass} value={form.venueName} onChange={set('venueName')} /></Field></div>
            <Field label="Number of pitches" required error={errors.pitchCount}><input type="number" min={1} max={100} className={inputClass} value={form.pitchCount} onChange={set('pitchCount')} /></Field>
          </div>
          <Field label="Address" required error={errors.address}><input className={inputClass} value={form.address} onChange={set('address')} /></Field>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="State" required error={errors.state}>
              <select className={inputClass} value={form.state} onChange={set('state')}>
                <option value="">Choose…</option>
                {NIGERIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>
            <Field label="City or area" required error={errors.city}><input className={inputClass} value={form.city} onChange={set('city')} /></Field>
          </div>
          <Field label="Map location" hint={<>Optional. <button type="button" onClick={useMyLocation} className="text-brand">{locating ? 'Finding you…' : "Use my current location (if you're at the venue)"}</button></>}>
            <div className="grid grid-cols-2 gap-3">
              <input className={inputClass} placeholder="Latitude" value={form.latitude} onChange={set('latitude')} inputMode="decimal" />
              <input className={inputClass} placeholder="Longitude" value={form.longitude} onChange={set('longitude')} inputMode="decimal" />
            </div>
          </Field>
        </fieldset>

        <fieldset className="space-y-5">
          <legend className="text-sm font-semibold text-brand mb-1">Owner or manager</legend>
          <Field label="Full name" required error={errors.ownerName}><input className={inputClass} value={form.ownerName} onChange={set('ownerName')} /></Field>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="Phone number" required error={errors.ownerPhone}><input type="tel" className={inputClass} value={form.ownerPhone} onChange={set('ownerPhone')} /></Field>
            <Field label="Email" error={errors.ownerEmail} hint="Optional"><input type="email" className={inputClass} value={form.ownerEmail} onChange={set('ownerEmail')} /></Field>
          </div>
        </fieldset>

        <fieldset className="space-y-5">
          <legend className="text-sm font-semibold text-brand mb-1">Extra details</legend>
          <Field label="Photos" hint="Up to 5 photos of the venue. Optional." error={errors.photos}>
            <div className="flex flex-wrap gap-3">
              {photos.map((p, i) => (
                <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden border border-[#222]">
                  <img src={URL.createObjectURL(p)} alt="" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => setPhotos((ps) => ps.filter((_, j) => j !== i))} className="absolute top-1 right-1 bg-black/70 rounded-full p-0.5" aria-label="Remove photo"><X size={14} /></button>
                </div>
              ))}
              {photos.length < 5 && (
                <label className="w-20 h-20 rounded-xl border border-dashed border-[#333] flex items-center justify-center text-gray-500 hover:text-brand hover:border-brand cursor-pointer">
                  <ImagePlus size={22} /><input type="file" accept="image/*" multiple className="hidden" onChange={addPhotos} />
                </label>
              )}
            </div>
          </Field>
          <Field label="Notes" hint="Anything that helps the PitchLink team: opening hours, best time to call, how you know the owner."><textarea rows={3} className={inputClass} value={form.notes} onChange={set('notes')} maxLength={2000} /></Field>
        </fieldset>

        <div>
          <label className="flex items-start gap-3 text-sm text-gray-300 cursor-pointer">
            <input type="checkbox" className="mt-1 accent-[#0BDA51]" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <span>The owner knows about PitchLink and gave me permission to share their contact details.</span>
          </label>
          {errors.consent && <p className="text-xs text-red-400 mt-2">{errors.consent}</p>}
        </div>
        <Button type="submit" loading={submitting} className="w-full sm:w-auto">Submit lead</Button>
      </form>
    </>
  );
};
