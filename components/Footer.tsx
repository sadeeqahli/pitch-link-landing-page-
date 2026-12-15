import React from 'react';
import { ASSETS } from '../constants';
import { Instagram, Twitter, Facebook, Mail } from 'lucide-react';
import { linkTo } from '../src/agent/router';

interface FooterProps {
  onOwnerClick: () => void;
  playStoreLink: string;
}

const Footer: React.FC<FooterProps> = ({ onOwnerClick, playStoreLink }) => {
  return (
    <footer className="bg-[#0A0F0D] border-t border-[#1E2C25] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <img
                src={ASSETS.LOGO}
                alt="PitchLink"
                className="w-8 h-8 object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="font-display font-bold text-xl text-white tracking-tight">
                Pitch<span className="text-[#22C55E]">Link</span>
              </span>
            </div>
            <p className="text-[#A3B3AB] text-sm leading-relaxed mb-6">
              Connecting football players with verified pitches and helping facility owners run automated schedules.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/pitchlink.app?jplx=MTEydXhyOGRjaXpiaQ=="
                target="_blank"
                rel="noreferrer"
                aria-label="PitchLink on Instagram"
                className="w-10 h-10 rounded-lg bg-[#111815] border border-[#1E2C25] flex items-center justify-center text-[#A3B3AB] hover:border-[#22C55E]/60 hover:text-[#22C55E] transition-colors"
              >
                <Instagram size={17} />
              </a>
              <a
                href="https://pitchlinkapp.net"
                aria-label="PitchLink on X"
                className="w-10 h-10 rounded-lg bg-[#111815] border border-[#1E2C25] flex items-center justify-center text-[#A3B3AB] hover:border-[#22C55E]/60 hover:text-[#22C55E] transition-colors"
              >
                <Twitter size={17} />
              </a>
              <a
                href="https://pitchlinkapp.net"
                aria-label="PitchLink on Facebook"
                className="w-10 h-10 rounded-lg bg-[#111815] border border-[#1E2C25] flex items-center justify-center text-[#A3B3AB] hover:border-[#22C55E]/60 hover:text-[#22C55E] transition-colors"
              >
                <Facebook size={17} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-5">Product</h4>
            <ul className="space-y-3.5 text-sm text-[#A3B3AB]">
              <li>
                <a href="#features" className="hover:text-[#22C55E] transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#22C55E] transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href={playStoreLink}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#22C55E] transition-colors"
                >
                  Download App
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onOwnerClick();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#22C55E] transition-colors text-left cursor-pointer"
                >
                  For Venue Owners
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-5">Agent Network</h4>
            <ul className="space-y-3.5 text-sm text-[#A3B3AB]">
              <li>
                <a href="/agents" onClick={linkTo('/agents')} className="hover:text-[#22C55E] transition-colors">
                  Become an Agent
                </a>
              </li>
              <li>
                <a
                  href="/agents/apply"
                  onClick={linkTo('/agents/apply')}
                  className="hover:text-[#22C55E] transition-colors"
                >
                  Apply Now
                </a>
              </li>
              <li>
                <a
                  href="/agents/login"
                  onClick={linkTo('/agents/login')}
                  className="hover:text-[#22C55E] transition-colors"
                >
                  Agent Sign In
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-5">Company &amp; Legal</h4>
            <ul className="space-y-3.5 text-sm text-[#A3B3AB]">
              <li>
                <a href="/about-us.html" className="hover:text-[#22C55E] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/careers.html" className="hover:text-[#22C55E] transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="/blog.html" className="hover:text-[#22C55E] transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="/privacy-policy" className="hover:text-[#22C55E] transition-colors">
                  Players Privacy
                </a>
              </li>
              <li>
                <a href="/privacy-policy-host" className="hover:text-[#22C55E] transition-colors">
                  Host Privacy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-5">Contact</h4>
            <div className="space-y-3.5 text-sm text-[#A3B3AB]">
              <a
                href="mailto:pitchlinkapp@gmail.com"
                className="flex items-center gap-2.5 hover:text-[#22C55E] transition-colors break-all"
              >
                <Mail size={15} className="text-[#22C55E] shrink-0" />
                <span>pitchlinkapp@gmail.com</span>
              </a>
              <p className="text-xs text-[#889990]">pitchlinkapp.net</p>
            </div>
          </div>
        </div>

        <div className="border-t border-[#1E2C25] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#889990]">
          <p>&copy; {new Date().getFullYear()} PitchLink. All rights reserved.</p>
          <p>Built for players, pitch owners, and venue agents.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;