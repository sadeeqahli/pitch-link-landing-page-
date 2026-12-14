import React, { useState } from 'react';
import { LogOut } from 'lucide-react';
import { api, errorText } from '../api';
import { NIGERIAN_STATES, RULES } from '../content';
import { navigate } from '../router';
import { session, useSession } from '../session';
import { Alert, Badge, Button, Field, card, cx, formatDate, inputClass } from '../ui';
import { PageTitle, signOut } from './PortalLayout';

const ProfileForm: React.FC = () => {
  const agent = useSession()!.agent;
  const [form, setForm] = useState({ phone: agent.phone, state: agent.state, city: agent.city, address: agent.address, introduction: agent.introduction ?? '' });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ tone: 'success' | 'error'; text: string } | null>(null);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setMsg(null);
    try {
      session.updateAgent(await api('PATCH', '/agent/profile', form));
      setMsg({ tone: 'success', text: 'Profile saved' });
    } catch (err) { setMsg({ tone: 'error', text: errorText(err) }); } finally { setBusy(false); }
  };

  return (
    <form onSubmit={save} className={cx(card, 'p-6 space-y-5')}>
      <h2 className="font-semibold">Contact details</h2>
      {msg && <Alert tone={msg.tone}>{msg.text}</Alert>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Full name" hint="Contact support to change"><input className={inputClass} value={agent.fullName} disabled /></Field>
        <Field label="Email" hint="Contact support to change"><input className={inputClass} value={agent.email} disabled /></Field>
        <Field label="Phone"><input type="tel" className={inputClass} value={form.phone} onChange={set('phone')} /></Field>
        <Field label="State">
          <select className={inputClass} value={form.state} onChange={set('state')}>
            {NIGERIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="City or operating area"><input className={inputClass} value={form.city} onChange={set('city')} /></Field>
        <Field label="Address"><input className={inputClass} value={form.address} onChange={set('address')} /></Field>
      </div>
      <Field label="About you"><textarea rows={3} className={inputClass} value={form.introduction} onChange={set('introduction')} maxLength={2000} /></Field>
      <Button type="submit" loading={busy}>Save changes</Button>
    </form>
  );
};

const PasswordForm: React.FC = () => {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ tone: 'success' | 'error'; text: string } | null>(null);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    if (next.length < 8) return setMsg({ tone: 'error', text: 'New password must be at least 8 characters' });
    if (next !== confirm) return setMsg({ tone: 'error', text: "New passwords don't match" });
    setBusy(true);
    try {
      await api('PUT', '/agent/auth/password', { currentPassword: current, newPassword: next });
      // The backend signs out every session after a password change.
      session.end('Password changed. Please sign in with your new password.');
      navigate('/agents/login', { replace: true });
    } catch (err) { setMsg({ tone: 'error', text: errorText(err) }); } finally { setBusy(false); }
  };

  return (
    <form onSubmit={save} className={cx(card, 'p-6 space-y-5')}>
      <h2 className="font-semibold">Change password</h2>
      {msg && <Alert tone={msg.tone}>{msg.text}</Alert>}
      <Field label="Current password"><input type="password" className={inputClass} value={current} onChange={(e) => setCurrent(e.target.value)} autoComplete="current-password" /></Field>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="New password"><input type="password" className={inputClass} value={next} onChange={(e) => setNext(e.target.value)} autoComplete="new-password" /></Field>
        <Field label="Confirm new password"><input type="password" className={inputClass} value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" /></Field>
      </div>
      <Button type="submit" loading={busy}>Change password</Button>
    </form>
  );
};

const ProfilePage: React.FC = () => {
  const agent = useSession()!.agent;
  return (
    <>
      <PageTitle title="Profile" action={<Button variant="ghost" onClick={signOut} icon={<LogOut size={16} />}>Sign out</Button>} />
      <div className={cx(card, 'p-6 mb-4 flex flex-wrap gap-x-10 gap-y-4 text-sm')}>
        <div><p className="text-xs text-gray-500">Agent ID</p><p className="font-mono text-lg">{agent.agentCode}</p></div>
        <div><p className="text-xs text-gray-500">Tier</p><div className="mt-1"><Badge status={agent.tier} /> <span className="ml-1">{Number(agent.commissionRate)}% of PitchLink's net revenue</span></div></div>
        <div><p className="text-xs text-gray-500">Agent since</p><p className="mt-1">{formatDate(agent.approvedAt ?? agent.createdAt)}</p></div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ProfileForm />
        <div className="space-y-4">
          <PasswordForm />
          <details className={cx(card, 'p-6')}>
            <summary className="font-semibold cursor-pointer">Programme rules you agreed to</summary>
            <ul className="mt-4 space-y-3 text-sm text-gray-400">
              {RULES.map((r) => <li key={r.title}><span className="text-white font-medium">{r.title}.</span> {r.body}</li>)}
            </ul>
          </details>
        </div>
      </div>
    </>
  );
};

export default ProfilePage;
