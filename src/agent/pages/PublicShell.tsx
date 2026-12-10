import React from 'react';
import { ASSETS } from '../../../constants';
import { linkTo } from '../router';
import { useSession } from '../session';

/** Header and footer for the public Agent Network pages (programme, apply, sign in). */
const PublicShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const signedIn = !!useSession();
  return (
    <div className="min-h-screen bg-brand-black text-white font-sans selection:bg-brand selection:text-black flex flex-col">
      <header className="border-b border-brand-border bg-[#050505]/90 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-2.5">
            <img src={ASSETS.LOGO} alt="PitchLink" className="w-8 h-8 object-contain" />
            <span className="font-semibold text-lg tracking-tight">Pitch<span className="text-brand">Link</span> <span className="text-gray-500 font-normal text-sm">Agents</span></span>
          </a>
          <nav className="flex items-center gap-1 sm:gap-3 text-sm">
            <a href="/agents" onClick={linkTo('/agents')} className="hidden sm:inline px-3 py-2 text-gray-300 hover:text-brand">Programme</a>
            {signedIn ? (
              <a href="/agents/portal" onClick={linkTo('/agents/portal')} className="px-4 py-2 rounded-full bg-brand text-black font-semibold">My dashboard</a>
            ) : (
              <>
                <a href="/agents/login" onClick={linkTo('/agents/login')} className="px-3 py-2 text-gray-300 hover:text-brand">Sign in</a>
                <a href="/agents/apply" onClick={linkTo('/agents/apply')} className="px-4 py-2 rounded-full bg-brand text-black font-semibold">Apply</a>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-brand-border py-8 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} PitchLink · <a href="/privacy-policy" className="hover:text-brand">Privacy</a> · <a href="/" className="hover:text-brand">pitchlinkapp.net</a>
      </footer>
    </div>
  );
};

export default PublicShell;
