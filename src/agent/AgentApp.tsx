import React, { useEffect } from 'react';
import { navigate, usePath } from './router';
import { useSession } from './session';
import ApplyPage from './pages/ApplyPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import LoginPage from './pages/LoginPage';
import ProgramPage from './pages/ProgramPage';
import PortalLayout from './portal/PortalLayout';
import OverviewPage from './portal/OverviewPage';
import { LeadsPage, NewLeadPage } from './portal/LeadsPage';
import LeadDetailPage from './portal/LeadDetailPage';
import VenuesPage from './portal/VenuesPage';
import EarningsPage from './portal/EarningsPage';
import WalletPage, { BankPage } from './portal/WalletPage';
import NotificationsPage from './portal/NotificationsPage';
import ProfilePage from './portal/ProfilePage';

/** Keep the signed-in portal out of search results; the public pages stay indexable. */
const useNoIndex = (on: boolean) => {
  useEffect(() => {
    if (!on) return;
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => { meta.remove(); };
  }, [on]);
};

const TITLES: Record<string, string> = {
  '/agents': 'Agent Network',
  '/agents/apply': 'Apply to become an agent',
  '/agents/login': 'Agent sign in',
  '/agents/forgot-password': 'Reset your password',
};

const portalPage = (path: string): React.ReactNode => {
  const sub = path.slice('/agents/portal'.length) || '/';
  const lead = sub.match(/^\/leads\/(\d+)$/);
  if (lead) return <LeadDetailPage key={lead[1]} id={lead[1]} />;
  switch (sub) {
    case '/': return <OverviewPage />;
    case '/leads': return <LeadsPage />;
    case '/leads/new': return <NewLeadPage />;
    case '/venues': return <VenuesPage />;
    case '/earnings': return <EarningsPage />;
    case '/wallet': return <WalletPage />;
    case '/bank': return <BankPage />;
    case '/notifications': return <NotificationsPage />;
    case '/profile': return <ProfilePage />;
    default: return null;
  }
};

/** Everything under /agents: the public programme pages and the signed-in portal. */
const AgentApp: React.FC = () => {
  const path = usePath();
  const signedIn = !!useSession();
  const inPortal = path === '/agents/portal' || path.startsWith('/agents/portal/');
  const page = inPortal ? portalPage(path) : null;
  useNoIndex(inPortal || path === '/agents/login' || path === '/agents/forgot-password');

  useEffect(() => {
    document.title = `${inPortal ? 'Agent portal' : TITLES[path] ?? 'Agent Network'} · PitchLink`;
    window.scrollTo(0, 0);
  }, [path, inPortal]);

  // Redirects: the portal needs a session; sign-in and apply skip ahead when signed in; unknown portal paths go home.
  const redirect = inPortal && !signedIn ? '/agents/login'
    : inPortal && page === null ? '/agents/portal'
    : signedIn && (path === '/agents/login' || path === '/agents/apply') ? '/agents/portal'
    : !inPortal && !TITLES[path] ? '/agents'
    : null;
  useEffect(() => { if (redirect) navigate(redirect, { replace: true }); }, [redirect]);
  if (redirect) return null;

  if (inPortal) return <PortalLayout path={path}>{page}</PortalLayout>;
  if (path === '/agents/apply') return <ApplyPage />;
  if (path === '/agents/login') return <LoginPage />;
  if (path === '/agents/forgot-password') return <ForgotPasswordPage />;
  return <ProgramPage />;
};

export default AgentApp;
