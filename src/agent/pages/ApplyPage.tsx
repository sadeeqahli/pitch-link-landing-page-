import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Eye, EyeOff, Mail } from 'lucide-react';
import { api, ApiError, errorText } from '../api';
import { NIGERIAN_STATES, RULES } from '../content';
import { linkTo } from '../router';
import { Alert, Button, Field, LinkButton, card, cx, inputClass } from '../ui';
import PublicShell from './PublicShell';

const EMPTY = { fullName: '', email: '', phone: '', state: '', city: '', address: '', introduction: '', password: '', confirm: '' };

/** /agents/apply — the public application form. Approval is required before sign-in. */
const ApplyPage: React.FC = () => {
  const [form, setForm] = useState(EMPTY);
  const [agreed, setAgreed] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  // During the pilot PitchLink may close applications (AGENT_APPLICATIONS_OPEN=false).
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    api<{ applicationsOpen: boolean }>('GET', '/agent/programme', undefined, { auth: false })
      .then((p) => setClosed(!p.applicationsOpen))
      .catch(() => { /* if unsure, show the form; the API still refuses when closed */ });
  }, []);

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (form.fullName.trim().length < 3) e.fullName = 'Enter your full name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Enter a valid email address';
    if (form.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a valid phone number';
    if (!form.state) e.state = 'Choose your state';
    if (!form.city.trim()) e.city = 'Enter your city or operating area';
    if (form.address.trim().length < 5) e.address = 'Enter your address';
    if (form.password.length < 8) e.password = 'Use at least 8 characters';
    if (form.confirm !== form.password) e.confirm = "Passwords don't match";
    if (!agreed) e.agreed = 'You must accept the programme rules to apply';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;
    setSubmitting(true);
    try {
      const { confirm, ...body } = form;
      await api('POST', '/agent/auth/register', { ...body, email: body.email.trim(), agreementAccepted: true }, { auth: false });
      setDone(form.email.trim());
    } catch (err) {
      setServerError(err instanceof ApiError && err.status === 409
        ? 'An application with this email already exists. Sign in to check its status.'
        : errorText(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (closed) {
    return (
      <PublicShell>
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-300 mb-6"><Clock size={30} /></div>
          <h1 className="text-3xl font-bold">Applications are closed for now</h1>
          <p className="text-gray-400 mt-4">
            We're running the Agent Network with a small group of agents first. We'll open applications to more people soon.
          </p>
          <p className="text-gray-400 mt-3">Want to be told when we do? Email <a href="mailto:pitchlinkapp@gmail.com?subject=Agent%20Network%20waiting%20list" className="text-brand">pitchlinkapp@gmail.com</a> with your name, phone number and city.</p>
          <div className="flex justify-center gap-3 mt-8">
            <LinkButton to="/agents" variant="secondary">About the programme</LinkButton>
            <LinkButton to="/agents/login" variant="ghost">Agent sign in</LinkButton>
          </div>
        </div>
      </PublicShell>
    );
  }

  if (done) {
    return (
      <PublicShell>
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-brand/10 border border-brand/30 flex items-center justify-center text-brand mb-6"><CheckCircle2 size={32} /></div>
          <h1 className="text-3xl font-bold">Application received</h1>
          <p className="text-gray-400 mt-4">
            Thanks for applying. Your application is <span className="text-amber-300 font-semibold">pending review</span>. You'll be able to sign in once the PitchLink team approves it.
          </p>
          <p className="text-gray-400 mt-3 flex items-center justify-center gap-2"><Mail size={16} /> We'll email <span className="text-white">{done}</span> with the decision.</p>
          <LinkButton to="/agents" variant="secondary" className="mt-8">Back to the programme</LinkButton>
        </div>
      </PublicShell>
    );
  }

  return (
    <PublicShell>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="text-3xl font-bold">Apply to become a PitchLink agent</h1>
        <p className="text-gray-400 mt-2">Takes about 3 minutes. Bank details are added later, before your first withdrawal.</p>

        <form onSubmit={submit} noValidate className={cx(card, 'p-6 sm:p-8 mt-8 space-y-5')}>
          {serverError && <Alert tone="error">{serverError} {/already exists/.test(serverError) && <a href="/agents/login" onClick={linkTo('/agents/login')} className="underline">Sign in</a>}</Alert>}

          <Field label="Full name" required error={errors.fullName}><input className={inputClass} value={form.fullName} onChange={set('fullName')} autoComplete="name" /></Field>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="Email address" required error={errors.email}><input type="email" className={inputClass} value={form.email} onChange={set('email')} autoComplete="email" /></Field>
            <Field label="Phone number" required error={errors.phone}><input type="tel" className={inputClass} value={form.phone} onChange={set('phone')} autoComplete="tel" placeholder="0803 123 4567" /></Field>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="State" required error={errors.state}>
              <select className={inputClass} value={form.state} onChange={set('state')}>
                <option value="">Choose…</option>
                {NIGERIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>
            <Field label="City or operating area" required error={errors.city}><input className={inputClass} value={form.city} onChange={set('city')} placeholder="e.g. Kano Municipal" /></Field>
          </div>
          <Field label="Residential or business address" required error={errors.address}><input className={inputClass} value={form.address} onChange={set('address')} autoComplete="street-address" /></Field>
          <Field label="Tell us about yourself" hint="Your experience with football venues, sales or your local community. Optional, but it helps.">
            <textarea rows={4} className={inputClass} value={form.introduction} onChange={set('introduction')} maxLength={2000} />
          </Field>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="Create a password" required error={errors.password} hint="At least 8 characters">
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} className={cx(inputClass, 'pr-11')} value={form.password} onChange={set('password')} autoComplete="new-password" />
                <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white" aria-label={showPw ? 'Hide password' : 'Show password'}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </Field>
            <Field label="Confirm password" required error={errors.confirm}><input type={showPw ? 'text' : 'password'} className={inputClass} value={form.confirm} onChange={set('confirm')} autoComplete="new-password" /></Field>
          </div>

          <div className="rounded-xl border border-[#222] p-4">
            <button type="button" onClick={() => setShowRules((s) => !s)} className="text-sm text-brand font-semibold">
              {showRules ? 'Hide' : 'Read'} the programme rules
            </button>
            {showRules && (
              <ul className="mt-3 space-y-2 text-sm text-gray-400 max-h-64 overflow-y-auto pr-2">
                {RULES.map((r) => <li key={r.title}><span className="text-white font-medium">{r.title}.</span> {r.body}</li>)}
              </ul>
            )}
            <label className="flex items-start gap-3 mt-4 text-sm text-gray-300 cursor-pointer">
              <input type="checkbox" className="mt-1 accent-[#0BDA51]" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
              <span>I have read and accept the PitchLink Agent Network programme rules.</span>
            </label>
            {errors.agreed && <p className="text-xs text-red-400 mt-2">{errors.agreed}</p>}
          </div>

          <Button type="submit" loading={submitting} className="w-full">Submit application</Button>
          <p className="text-center text-sm text-gray-500">Already applied? <a href="/agents/login" onClick={linkTo('/agents/login')} className="text-brand">Sign in</a></p>
        </form>
      </div>
    </PublicShell>
  );
};

export default ApplyPage;
