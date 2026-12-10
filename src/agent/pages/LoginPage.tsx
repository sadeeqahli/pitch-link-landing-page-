import React, { useState } from 'react';
import { Ban, Clock, Eye, EyeOff, Search, XCircle } from 'lucide-react';
import { api, ApiError, errorText } from '../api';
import { linkTo, navigate } from '../router';
import { AgentProfile, session } from '../session';
import { Alert, Button, Field, LinkButton, card, cx, inputClass } from '../ui';
import PublicShell from './PublicShell';

type Blocked = { status: string; message: string; reason?: string | null };

/** What an applicant sees when they sign in before approval. */
const BLOCKED_VIEW: Record<string, { icon: React.ReactNode; title: string; tone: string }> = {
  PENDING: { icon: <Clock size={28} />, title: 'Your application is pending approval', tone: 'text-amber-300 border-amber-500/30 bg-amber-500/10' },
  UNDER_REVIEW: { icon: <Search size={28} />, title: 'Your application is being reviewed', tone: 'text-sky-300 border-sky-500/30 bg-sky-500/10' },
  REJECTED: { icon: <XCircle size={28} />, title: 'Your application was not approved', tone: 'text-red-300 border-red-500/30 bg-red-500/10' },
  SUSPENDED: { icon: <Ban size={28} />, title: 'Your agent account is suspended', tone: 'text-red-300 border-red-500/30 bg-red-500/10' },
};

/** /agents/login */
const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [blocked, setBlocked] = useState<Blocked | null>(null);
  const [loading, setLoading] = useState(false);
  const [notice] = useState(() => session.takeNotice());

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password) return setError('Enter your email and password');
    setLoading(true);
    try {
      const res = await api<{ accessToken: string; refreshToken: string; agent: AgentProfile }>(
        'POST', '/agent/auth/login', { email: email.trim(), password }, { auth: false },
      );
      session.set(res);
      navigate('/agents/portal', { replace: true });
    } catch (err) {
      if (err instanceof ApiError && err.status === 403 && err.body?.status) {
        setBlocked({ status: err.body.status, message: err.message, reason: err.body.reason });
      } else {
        setError(errorText(err));
      }
    } finally {
      setLoading(false);
    }
  };

  if (blocked) {
    const view = BLOCKED_VIEW[blocked.status] ?? BLOCKED_VIEW.PENDING;
    return (
      <PublicShell>
        <div className="max-w-md mx-auto px-4 py-20">
          <div className={cx('rounded-2xl border p-8 text-center', view.tone)}>
            <div className="flex justify-center mb-4">{view.icon}</div>
            <h1 className="text-xl font-bold text-white">{view.title}</h1>
            <p className="text-sm text-gray-300 mt-3">{blocked.message}</p>
            {blocked.reason && <p className="text-sm text-gray-200 mt-3 bg-black/30 rounded-lg p-3">Reason: {blocked.reason}</p>}
          </div>
          <div className="flex justify-center gap-3 mt-6">
            <Button variant="secondary" onClick={() => { setBlocked(null); setPassword(''); }}>Back</Button>
            <LinkButton to="/agents" variant="ghost">About the programme</LinkButton>
          </div>
        </div>
      </PublicShell>
    );
  }

  return (
    <PublicShell>
      <div className="max-w-md mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold text-center">Agent sign in</h1>
        <p className="text-gray-400 text-center mt-2 text-sm">For approved PitchLink agents.</p>
        <form onSubmit={submit} className={cx(card, 'p-6 sm:p-8 mt-8 space-y-5')}>
          {notice && <Alert tone="warning">{notice}</Alert>}
          {error && <Alert tone="error">{error}</Alert>}
          <Field label="Email address"><input type="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" autoFocus /></Field>
          <Field label="Password" hint={<a href="/agents/forgot-password" onClick={linkTo('/agents/forgot-password')} className="text-brand">Forgot your password?</a>}>
            <div className="relative">
              <input type={showPw ? 'text' : 'password'} className={cx(inputClass, 'pr-11')} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
              <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white" aria-label={showPw ? 'Hide password' : 'Show password'}>
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </Field>
          <Button type="submit" loading={loading} className="w-full">Sign in</Button>
          <p className="text-center text-sm text-gray-500">Not an agent yet? <a href="/agents/apply" onClick={linkTo('/agents/apply')} className="text-brand">Apply here</a></p>

        </form>
      </div>
    </PublicShell>
  );
};

export default LoginPage;
