import React, { useEffect, useState } from 'react';
import { Bell, Building2, ClipboardList, Home, Landmark, LogOut, TrendingUp, User, Wallet } from 'lucide-react';
import { ASSETS } from '../../../constants';
import { api } from '../api';
import { linkTo, navigate } from '../router';
import { session, useSession } from '../session';
import { Badge, cx } from '../ui';

/** Fired after notifications are marked read, so the unread badge updates at once. */
export const NOTIFICATIONS_CHANGED = 'pitchlink:notifications-changed';

export const NAV = [
  { to: '/agents/portal', label: 'Overview', icon: Home, mobile: true },
  { to: '/agents/portal/leads', label: 'Leads', icon: ClipboardList, mobile: true },
  { to: '/agents/portal/venues', label: 'Venues', icon: Building2, mobile: true },
  { to: '/agents/portal/earnings', label: 'Earnings', icon: TrendingUp, mobile: false },
  { to: '/agents/portal/wallet', label: 'Wallet', icon: Wallet, mobile: true },
  { to: '/agents/portal/bank', label: 'Bank details', icon: Landmark, mobile: false },
  { to: '/agents/portal/notifications', label: 'Notifications', icon: Bell, mobile: false },
  { to: '/agents/portal/profile', label: 'Profile', icon: User, mobile: true },
];

const isActive = (path: string, to: string) => (to === '/agents/portal' ? path === to : path === to || path.startsWith(`${to}/`));

export const signOut = async () => {
  const s = session.get();
  try {
    if (s) await api('POST', '/agent/auth/logout', { refreshToken: s.refreshToken });
  } catch { /* signing out locally is what matters */ }
  session.end();
  navigate('/agents/login', { replace: true });
};

/** Signed-in agent portal: sidebar on desktop, bottom tabs on mobile. */
const PortalLayout: React.FC<{ path: string; children: React.ReactNode }> = ({ path, children }) => {
  const s = useSession();
  const [unread, setUnread] = useState(0);

  // Refresh the profile (tier/rate can change) and the unread count when the section changes.
  useEffect(() => {
    let live = true;
    const loadUnread = () => api<{ total: number }>('GET', '/agent/notifications?unread=true&limit=1').then((n) => live && setUnread(n.total)).catch(() => {});
    api<any>('GET', '/agent/profile').then((p) => live && session.updateAgent(p)).catch(() => {});
    loadUnread();
    window.addEventListener(NOTIFICATIONS_CHANGED, loadUnread);
    return () => { live = false; window.removeEventListener(NOTIFICATIONS_CHANGED, loadUnread); };
  }, [path]);

  if (!s) return null;
  const agent = s.agent;

  return (
    <div className="min-h-screen bg-brand-black text-white font-sans selection:bg-brand selection:text-black">
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col border-r border-brand-border bg-[#050505]">
        <a href="/" className="flex items-center gap-2.5 px-6 h-16 border-b border-brand-border">
          <img src={ASSETS.LOGO} alt="PitchLink" className="w-8 h-8 object-contain" />
          <span className="font-semibold text-lg tracking-tight">Pitch<span className="text-brand">Link</span> <span className="text-gray-500 font-normal text-sm">Agents</span></span>
        </a>
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV.map(({ to, label, icon: Icon }) => (
            <a key={to} href={to} onClick={linkTo(to)}
              className={cx('flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors',
                isActive(path, to) ? 'bg-brand/10 text-brand font-semibold' : 'text-gray-400 hover:text-white hover:bg-white/5')}>
              <Icon size={18} /> <span className="flex-1">{label}</span>
              {to.endsWith('notifications') && unread > 0 && <span className="text-[10px] font-bold bg-brand text-black rounded-full px-1.5 py-0.5">{unread}</span>}
            </a>
          ))}
        </nav>
        <div className="p-4 border-t border-brand-border">
          <p className="text-sm font-semibold truncate">{agent.fullName}</p>
          <p className="text-xs text-gray-500 mb-2">{agent.agentCode}</p>
          <div className="flex items-center justify-between">
            <Badge status={agent.tier} label={`${agent.tier.charAt(0)}${agent.tier.slice(1).toLowerCase()} · ${Number(agent.commissionRate)}%`} />
            <button onClick={signOut} className="text-gray-500 hover:text-red-400 flex items-center gap-1 text-xs"><LogOut size={14} /> Sign out</button>
          </div>
        </div>
      </aside>

      <header className="lg:hidden sticky top-0 z-30 h-14 flex items-center justify-between px-4 border-b border-brand-border bg-[#050505]/95 backdrop-blur">
        <a href="/agents/portal" onClick={linkTo('/agents/portal')} className="flex items-center gap-2">
          <img src={ASSETS.LOGO} alt="PitchLink" className="w-7 h-7 object-contain" />
          <span className="font-semibold">{agent.agentCode}</span>
        </a>
        <div className="flex items-center gap-1">
          <a href="/agents/portal/notifications" onClick={linkTo('/agents/portal/notifications')} className="relative p-2 text-gray-300" aria-label="Notifications">
            <Bell size={20} />{unread > 0 && <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-brand" />}
          </a>
          <a href="/agents/portal/earnings" onClick={linkTo('/agents/portal/earnings')} className="p-2 text-gray-300" aria-label="Earnings"><TrendingUp size={20} /></a>
          <a href="/agents/portal/bank" onClick={linkTo('/agents/portal/bank')} className="p-2 text-gray-300" aria-label="Bank details"><Landmark size={20} /></a>
        </div>
      </header>

      <main className="lg:pl-64 pb-24 lg:pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">{children}</div>
      </main>

      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-brand-border bg-[#050505]/95 backdrop-blur grid grid-cols-5">
        {NAV.filter((n) => n.mobile).map(({ to, label, icon: Icon }) => (
          <a key={to} href={to} onClick={linkTo(to)}
            className={cx('flex flex-col items-center gap-1 py-2.5 text-[11px]', isActive(path, to) ? 'text-brand' : 'text-gray-500')}>
            <Icon size={20} />{label}
          </a>
        ))}
      </nav>
    </div>
  );
};

export const PageTitle: React.FC<{ title: string; subtitle?: React.ReactNode; action?: React.ReactNode }> = ({ title, subtitle, action }) => (
  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h1>
      {subtitle && <p className="text-gray-400 text-sm mt-1">{subtitle}</p>}
    </div>
    {action}
  </div>
);

export default PortalLayout;
