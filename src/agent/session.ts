import { useSyncExternalStore } from 'react';

/**
 * The signed-in agent's tokens and profile, kept in localStorage so a refresh
 * keeps them signed in. The backend rotates the refresh token on every use and
 * rejects anyone who isn't an approved agent, on every request.
 */
const KEY = 'pitchlink-agent-session';

export interface AgentProfile {
  id: number;
  agentCode: string | null;
  fullName: string;
  email: string;
  phone: string;
  state: string;
  city: string;
  address: string;
  introduction: string | null;
  status: string;
  tier: 'STANDARD' | 'GROWTH' | 'ELITE';
  commissionRate: number;
  approvedAt: string | null;
  createdAt: string;
}

export interface Session {
  accessToken: string;
  refreshToken: string;
  agent: AgentProfile;
}

const read = (): Session | null => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
};

let current: Session | null = read();
/** Shown on the login page after we sign someone out (e.g. account suspended). Kept in
 * sessionStorage so it survives the page reloading on the way to the login page. */
const NOTICE_KEY = 'pitchlink-agent-notice';
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export const session = {
  get: () => current,
  set(next: Session | null) {
    current = next;
    if (next) localStorage.setItem(KEY, JSON.stringify(next));
    else localStorage.removeItem(KEY);
    emit();
  },
  updateTokens(accessToken: string, refreshToken: string) {
    if (current) session.set({ ...current, accessToken, refreshToken });
  },
  updateAgent(agent: AgentProfile) {
    if (current) session.set({ ...current, agent });
  },
  /** Sign out, optionally leaving a message for the login page. */
  end(notice?: string) {
    try {
      if (notice) sessionStorage.setItem(NOTICE_KEY, notice);
      else sessionStorage.removeItem(NOTICE_KEY);
    } catch { /* storage unavailable: the notice is lost, sign-out still happens */ }
    session.set(null);
  },
  takeNotice() {
    try {
      const n = sessionStorage.getItem(NOTICE_KEY);
      sessionStorage.removeItem(NOTICE_KEY);
      return n;
    } catch {
      return null;
    }
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

// Signing out in one tab signs out the others.
window.addEventListener('storage', (e) => {
  if (e.key === KEY) {
    current = read();
    emit();
  }
});

export const useSession = () => useSyncExternalStore(session.subscribe, session.get);
