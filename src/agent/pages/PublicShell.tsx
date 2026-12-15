import React from 'react';
import { ASSETS } from '../../../constants';
import { linkTo } from '../router';
import { useSession } from '../session';

/** Header and footer for the public Agent Network pages (programme, apply, sign in). */
const PublicShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const signedIn = !!useSession();
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0A0F0D] text-[#F3F6F4] font-sans selection:bg-[#22C55E] selection:text-[#0A0F0D] flex flex-col">
      <header className="border-b border-[#1E2C25] bg-[#0A0F0D]/95 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <img src={ASSETS.LOGO} alt="PitchLink" className="w-8 h-8 object-contain" referrerPolicy="no-referrer" />
            <span className="font-display font-bold text-lg tracking-tight text-white">
              Pitch<span className="text-[#22C55E]">Link</span>
            </span>
          </a>
          <nav className="flex items-center gap-2 sm:gap-5 text-sm">
            <a
              href="/agents"
              onClick={linkTo('/agents')}
              className="hidden sm:inline px-2 py-2 text-[#B6C4BD] hover:text-[#22C55E] transition-colors whitespace-nowrap shrink-0"
            >
              Programme
            </a>
            {signedIn ? (
              <a
                href="/agents/portal"
                onClick={linkTo('/agents/portal')}
                className="px-4 py-2 rounded-lg bg-[#22C55E] text-[#0A0F0D] font-semibold hover:bg-[#16A34A] transition-colors whitespace-nowrap shrink-0"
              >
                My dashboard
              </a>
            ) : (
              <>
                <a
                  href="/agents/login"
                  onClick={linkTo('/agents/login')}
                  className="px-3 py-2 text-[#B6C4BD] hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  Agent sign in
                </a>
                <a
                  href="/agents/apply"
                  onClick={linkTo('/agents/apply')}
                  className="px-4 py-2 rounded-lg bg-[#22C55E] text-[#0A0F0D] font-semibold hover:bg-[#16A34A] transition-colors whitespace-nowrap shrink-0"
                >
                  Apply now
                </a>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-[#1E2C25] py-8 text-center text-xs text-[#889990]">
        © {new Date().getFullYear()} PitchLink ·{' '}
        <a href="/privacy-policy" className="hover:text-[#22C55E] transition-colors">Privacy</a> ·{' '}
        <a href="/" className="hover:text-[#22C55E] transition-colors">pitchlinkapp.net</a>
      </footer>
    </div>
  );
};

export default PublicShell;
