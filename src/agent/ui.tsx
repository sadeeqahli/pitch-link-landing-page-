import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, ChevronLeft, ChevronRight, Info, Loader2, X } from 'lucide-react';
import { api, errorText } from './api';
import { linkTo } from './router';

// Shared pieces for the Agent Network pages, in the landing page's dark style.

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

export const naira = (v: number | string | null | undefined) =>
  `₦${Number(v ?? 0).toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const nairaShort = (v: number) => `₦${v.toLocaleString('en-NG')}`;

export const formatDate = (v: string | null | undefined) =>
  v ? new Date(v).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
export const formatDateTime = (v: string | null | undefined) =>
  v ? new Date(v).toLocaleString('en-NG', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : '—';

export const card = 'bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl';
export const inputClass =
  'w-full px-4 py-3 rounded-xl bg-[#111] border border-[#222] text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/40 disabled:opacity-60';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
const VARIANTS: Record<Variant, string> = {
  primary: 'bg-brand text-black hover:shadow-[0_5px_20px_-5px_rgba(11,218,81,0.5)]',
  secondary: 'bg-[#111] border border-[#222] text-white hover:border-brand/50',
  ghost: 'text-gray-300 hover:text-white hover:bg-white/5',
  danger: 'bg-red-600 text-white hover:bg-red-500',
};

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; loading?: boolean; icon?: React.ReactNode }> = ({
  variant = 'primary', loading, icon, children, className, disabled, ...rest
}) => (
  <button
    {...rest}
    disabled={disabled || loading}
    className={cx('inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed', VARIANTS[variant], className)}
  >
    {loading ? <Loader2 size={16} className="animate-spin" /> : icon}
    {children}
  </button>
);

export const LinkButton: React.FC<{ to: string; variant?: Variant; className?: string; children: React.ReactNode }> = ({ to, variant = 'primary', className, children }) => (
  <a href={to} onClick={linkTo(to)} className={cx('inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all', VARIANTS[variant], className)}>
    {children}
  </a>
);

export const Field: React.FC<{ label: string; required?: boolean; hint?: React.ReactNode; error?: string | null; children: React.ReactNode }> = ({ label, required, hint, error, children }) => (
  <label className="block">
    <span className="block text-xs font-semibold text-gray-400 mb-1.5">{label}{required && <span className="text-brand"> *</span>}</span>
    {children}
    {error ? <span className="block text-xs text-red-400 mt-1">{error}</span> : hint && <span className="block text-xs text-gray-500 mt-1">{hint}</span>}
  </label>
);

export const Alert: React.FC<{ tone?: 'error' | 'success' | 'info' | 'warning'; title?: string; children: React.ReactNode }> = ({ tone = 'info', title, children }) => {
  const styles = {
    error: 'border-red-500/30 bg-red-500/10 text-red-200',
    success: 'border-brand/30 bg-brand/10 text-green-100',
    info: 'border-sky-500/30 bg-sky-500/10 text-sky-100',
    warning: 'border-amber-500/30 bg-amber-500/10 text-amber-100',
  }[tone];
  const Icon = tone === 'success' ? CheckCircle2 : tone === 'info' ? Info : AlertCircle;
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={cx('flex gap-3 rounded-xl border p-4 text-sm', styles)}>
      <Icon size={18} className="shrink-0 mt-0.5" />
      <div className="min-w-0">{title && <p className="font-semibold mb-0.5">{title}</p>}<div className="opacity-90">{children}</div></div>
    </div>
  );
};

const TONES: Record<string, string> = {
  green: 'bg-brand/10 text-brand border-brand/30',
  amber: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
  red: 'bg-red-500/10 text-red-300 border-red-500/30',
  blue: 'bg-sky-500/10 text-sky-300 border-sky-500/30',
  purple: 'bg-purple-500/10 text-purple-300 border-purple-500/30',
  gray: 'bg-white/5 text-gray-400 border-white/10',
};

/** Agent-facing names for every status the API returns. */
const STATUS: Record<string, [string, keyof typeof TONES]> = {
  SUBMITTED: ['Submitted', 'amber'], PENDING_REVIEW: ['Under review', 'amber'], APPROVED: ['Approved', 'green'],
  REJECTED: ['Rejected', 'red'], CONTACTED: ['Contacted', 'blue'], OWNER_ONBOARDING: ['Owner linked', 'blue'],
  AWAITING_VERIFICATION: ['Awaiting verification', 'purple'], VERIFIED: ['Verified', 'green'], ACTIVE: ['Active', 'green'],
  EXPIRED: ['Expired', 'gray'], SUSPENDED: ['Suspended', 'red'],
  PENDING_VERIFICATION: ['Awaiting verification', 'purple'], REVOKED: ['Removed', 'red'],
  CREDITED: ['Credited', 'green'], REVERSED: ['Reversed', 'red'],
  PENDING: ['Pending', 'amber'], FAILED: ['Not verified', 'red'],
  STANDARD: ['Standard', 'gray'], GROWTH: ['Growth', 'blue'], ELITE: ['Elite', 'purple'],
  COMMISSION: ['Commission', 'green'], COMMISSION_REVERSAL: ['Reversal', 'red'], WITHDRAWAL: ['Withdrawal', 'blue'],
  WITHDRAWAL_REVERSAL: ['Withdrawal returned', 'amber'], ADJUSTMENT: ['Adjustment', 'gray'],
};

export const Badge: React.FC<{ status: string; label?: string }> = ({ status, label }) => {
  const [text, tone] = STATUS[status] ?? [status.toLowerCase().replace(/_/g, ' '), 'gray'];
  return <span className={cx('inline-flex items-center px-2.5 py-0.5 rounded-full border text-[11px] font-semibold whitespace-nowrap', TONES[tone])}>{label ?? text}</span>;
};

export const Spinner: React.FC<{ label?: string }> = ({ label = 'Loading…' }) => (
  <div className="flex items-center justify-center gap-2 py-16 text-sm text-gray-500"><Loader2 size={18} className="animate-spin" /> {label}</div>
);

export const Empty: React.FC<{ icon: React.ReactNode; title: string; children?: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="flex flex-col items-center text-center px-6 py-14">
    <div className="text-gray-600 mb-3">{icon}</div>
    <p className="text-sm font-semibold text-white">{title}</p>
    {children && <div className="mt-1 text-sm text-gray-500 max-w-sm">{children}</div>}
  </div>
);

export const Stat: React.FC<{ label: string; value: React.ReactNode; hint?: React.ReactNode; accent?: boolean }> = ({ label, value, hint, accent }) => (
  <div className={cx(card, 'p-4 min-w-0')}>
    <p className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold">{label}</p>
    <p className={cx('text-xl font-bold mt-1 truncate', accent ? 'text-brand' : 'text-white')}>{value}</p>
    {hint && <p className="text-xs text-gray-500 mt-0.5">{hint}</p>}
  </div>
);

export const Pager: React.FC<{ page: number; totalPages: number; onPage: (p: number) => void }> = ({ page, totalPages, onPage }) =>
  totalPages <= 1 ? null : (
    <div className="flex items-center justify-center gap-2 py-4 text-sm text-gray-400">
      <button aria-label="Previous page" disabled={page <= 1} onClick={() => onPage(page - 1)} className="p-2 rounded-lg hover:bg-white/5 disabled:opacity-30"><ChevronLeft size={16} /></button>
      <span>Page {page} of {totalPages}</span>
      <button aria-label="Next page" disabled={page >= totalPages} onClick={() => onPage(page + 1)} className="p-2 rounded-lg hover:bg-white/5 disabled:opacity-30"><ChevronRight size={16} /></button>
    </div>
  );

export const Modal: React.FC<{ open: boolean; title: string; onClose: () => void; children: React.ReactNode; footer?: React.ReactNode }> = ({ open, title, onClose, children, footer }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    ref.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-4" onMouseDown={onClose}>
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} onMouseDown={(e) => e.stopPropagation()}
        className="w-full sm:max-w-md max-h-[90vh] overflow-y-auto bg-[#0A0A0A] border border-[#222] rounded-t-2xl sm:rounded-2xl outline-none">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#1A1A1A]">
          <h2 className="font-semibold text-white">{title}</h2>
          <button onClick={onClose} aria-label="Close" className="p-1 text-gray-500 hover:text-white"><X size={18} /></button>
        </div>
        <div className="p-5">{children}</div>
        {footer && <div className="flex gap-2 justify-end px-5 py-4 border-t border-[#1A1A1A]">{footer}</div>}
      </div>
    </div>
  );
};

/** Load data from the API; `reload` refetches. Errors are kept as text for display. */
export const useApi = <T,>(path: string | null) => {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(!!path);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!path) return;
    let live = true;
    setLoading(true);
    api<T>('GET', path)
      .then((d) => { if (live) { setData(d); setError(null); } })
      .catch((e) => { if (live) setError(errorText(e)); })
      .finally(() => { if (live) setLoading(false); });
    return () => { live = false; };
  }, [path, tick]);
  const reload = useCallback(() => setTick((t) => t + 1), []);
  return { data, error, loading, reload };
};

export interface Paged<T> { items: T[]; total: number; page: number; limit: number; totalPages: number }
