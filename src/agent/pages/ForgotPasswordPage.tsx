import React, { useState } from 'react';
import { CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { api, errorText } from '../api';
import { linkTo } from '../router';
import { Alert, Button, Field, LinkButton, card, cx, inputClass } from '../ui';
import PublicShell from './PublicShell';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** /agents/forgot-password — email a 6-digit code, then set a new password with it. */
const ForgotPasswordPage: React.FC = () => {
  const [step, setStep] = useState<'email' | 'reset' | 'done'>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [info, setInfo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const sendCode = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setError(null);
    if (!EMAIL.test(email.trim())) return setError('Enter the email you applied with');
    setBusy(true);
    try {
      await api('POST', '/agent/auth/password/forgot', { email: email.trim() }, { auth: false });
      setInfo(`If ${email.trim()} belongs to an agent account, a 6-digit code is on its way. It expires in 15 minutes.`);
      setStep('reset');
    } catch (err) { setError(errorText(err)); } finally { setBusy(false); }
  };

  const reset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!/^\d{6}$/.test(code)) return setError('Enter the 6-digit code from the email');
    if (password.length < 8) return setError('Use at least 8 characters for your new password');
    if (password !== confirm) return setError("Passwords don't match");
    setBusy(true);
    try {
      await api('POST', '/agent/auth/password/reset', { email: email.trim(), code, newPassword: password }, { auth: false });
      setStep('done');
    } catch (err) { setError(errorText(err)); } finally { setBusy(false); }
  };

  if (step === 'done') {
    return (
      <PublicShell>
        <div className="max-w-md mx-auto px-4 py-20 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-brand/10 border border-brand/30 flex items-center justify-center text-brand mb-6"><CheckCircle2 size={32} /></div>
          <h1 className="text-2xl font-bold">Password reset</h1>
          <p className="text-gray-400 mt-3">You've been signed out on every device. Sign in with your new password.</p>
          <LinkButton to="/agents/login" className="mt-8">Sign in</LinkButton>
        </div>
      </PublicShell>
    );
  }

  return (
    <PublicShell>
      <div className="max-w-md mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold text-center">Reset your password</h1>
        <p className="text-gray-400 text-center mt-2 text-sm">
          {step === 'email' ? "Enter the email you applied with and we'll send you a code." : 'Enter the code from the email and choose a new password.'}
        </p>

        {step === 'email' ? (
          <form onSubmit={sendCode} className={cx(card, 'p-6 sm:p-8 mt-8 space-y-5')}>
            {error && <Alert tone="error">{error}</Alert>}
            <Field label="Email address"><input type="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" autoFocus /></Field>
            <Button type="submit" loading={busy} className="w-full">Send reset code</Button>
          </form>
        ) : (
          <form onSubmit={reset} className={cx(card, 'p-6 sm:p-8 mt-8 space-y-5')}>
            {info && <Alert tone="info">{info}</Alert>}
            {error && <Alert tone="error">{error}</Alert>}
            <Field label="6-digit code">
              <input className={cx(inputClass, 'tracking-[0.5em] font-mono text-lg')} inputMode="numeric" maxLength={6} autoComplete="one-time-code"
                value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} autoFocus />
            </Field>
            <Field label="New password" hint="At least 8 characters">
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} className={cx(inputClass, 'pr-11')} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
                <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white" aria-label={showPw ? 'Hide password' : 'Show password'}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </Field>
            <Field label="Confirm new password"><input type={showPw ? 'text' : 'password'} className={inputClass} value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" /></Field>
            <Button type="submit" loading={busy} className="w-full">Set new password</Button>
            <div className="flex justify-between text-xs text-gray-500">
              <button type="button" onClick={() => { setStep('email'); setError(null); setInfo(null); }} className="hover:text-white">Use a different email</button>
              <button type="button" onClick={() => sendCode()} disabled={busy} className="hover:text-white">Send a new code</button>
            </div>
          </form>
        )}
        <p className="text-center text-sm text-gray-500 mt-6">Remembered it? <a href="/agents/login" onClick={linkTo('/agents/login')} className="text-brand">Sign in</a></p>
      </div>
    </PublicShell>
  );
};

export default ForgotPasswordPage;
