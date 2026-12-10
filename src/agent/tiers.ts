import { useEffect, useState } from 'react';
import { api } from './api';
import { TIERS } from './content';

export interface TierRow { name: string; owners: string; rate: string; rateValue: number }

const label = (t: string) => t.charAt(0) + t.slice(1).toLowerCase();

/** Turn the backend's tier table into display rows ("5–14 active owners", "7.5%"). */
const toRows = (tiers: { tier: string; minActiveOwners: number; rate: number }[]): TierRow[] =>
  tiers.map((t, i) => {
    const from = Math.max(1, t.minActiveOwners);
    const next = tiers[i + 1];
    return {
      name: label(t.tier),
      owners: next ? `${from}–${next.minActiveOwners - 1}` : `${from}+`,
      rate: `${t.rate}%`,
      rateValue: t.rate,
    };
  });

const FALLBACK: TierRow[] = TIERS.map((t) => ({ ...t, rateValue: parseFloat(t.rate) }));
let cached: TierRow[] | null = null;

/**
 * The commission tiers admins have set, for the public pages. Shows the built-in
 * defaults until the API answers (or if it can't be reached).
 */
export const useTiers = (): TierRow[] => {
  const [rows, setRows] = useState<TierRow[]>(cached ?? FALLBACK);
  useEffect(() => {
    if (cached) return;
    let live = true;
    api<{ tier: string; minActiveOwners: number; rate: number }[]>('GET', '/agent/tiers', undefined, { auth: false })
      .then((t) => { if (t.length) { cached = toRows(t); if (live) setRows(cached); } })
      .catch(() => { /* keep the defaults */ });
    return () => { live = false; };
  }, []);
  return rows;
};
