import { useEffect, useState, type MouseEvent } from 'react';

/**
 * Tiny client-side router for the Agent Network pages, in the same spirit as
 * App.tsx's path switch: history.pushState plus a popstate listener.
 */
const NAV_EVENT = 'pitchlink:navigate';

export const navigate = (to: string, opts: { replace?: boolean } = {}) => {
  if (to === window.location.pathname + window.location.search) return;
  if (opts.replace) window.history.replaceState(null, '', to);
  else window.history.pushState(null, '', to);
  window.dispatchEvent(new Event(NAV_EVENT));
  window.scrollTo({ top: 0 });
};

export const usePath = () => {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener('popstate', update);
    window.addEventListener(NAV_EVENT, update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(NAV_EVENT, update);
    };
  }, []);
  return path.replace(/\/+$/, '') || '/';
};

/** Click handler for <a href> so links work with middle-click and as normal links without JS. */
export const linkTo = (to: string) => (e: MouseEvent) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  navigate(to);
};
