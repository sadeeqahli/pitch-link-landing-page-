import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import VisualShowcase from './components/VisualShowcase';
import Founders from './components/Founders';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import VideoPlayer from './components/VideoPlayer';
import PaymentVerification from './src/pages/PaymentVerification';
import AgentNetworkSection from './components/AgentNetworkSection';
import AgentApp from './src/agent/AgentApp';
import {
  ASSETS,
  PLAYER_TESTIMONIALS,
  OWNER_TESTIMONIALS,
  STORE_LINKS,
} from './constants';

function App() {
  const [isOwnerView, setIsOwnerView] = useState(false);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('pitchlink:navigate', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('pitchlink:navigate', handleLocationChange);
    };
  }, []);

  // SEO Protection for hidden pages
  useEffect(() => {
    if (currentPath === '/payment-verification') {
      const meta = document.createElement('meta');
      meta.name = 'robots';
      meta.content = 'noindex, nofollow';
      document.head.appendChild(meta);
      return () => {
        document.head.removeChild(meta);
      };
    }
  }, [currentPath]);

  const toggleView = () => {
    setIsOwnerView((prev) => !prev);
  };

  const switchToOwnerView = () => {
    setIsOwnerView(true);
  };

  // Preserved Special Routes
  if (currentPath === '/payment-verification') {
    return <PaymentVerification />;
  }
  if (currentPath === '/agents' || currentPath.startsWith('/agents/')) {
    return <AgentApp />;
  }

  const appStoreLink = isOwnerView ? STORE_LINKS.OWNER_IOS : STORE_LINKS.PLAYER_IOS;
  const playStoreLink = isOwnerView ? STORE_LINKS.OWNER_ANDROID : STORE_LINKS.PLAYER_ANDROID;

  const viewData = isOwnerView
    ? {
        hero: {
          badgeText: 'For Venue Partners',
          titleLine1: 'Run your pitches with',
          titleLine2: 'complete clarity.',
          subtitle:
            'Accept online bookings 24/7, block regular or manual walk-in slots, and track payouts across every pitch you manage.',
        },
        showcase: {
          titleLine1: 'Manage bookings',
          titleLine2: 'and',
          titleHighlight: 'manual holds',
          description:
            'Replace paper logbooks and WhatsApp guesswork. Lock out recurring academy hours or walk-in bookings in seconds while players book open slots online.',
          listItems: [
            'Block Regular & Manual Slots',
            'Automated 24/7 Bookings',
            'Multi-Pitch Revenue Analytics',
            'Direct Bank Payouts',
          ],
          ctaLabel: 'Get PitchLink Host',
        },
        reviews: {
          list: OWNER_TESTIMONIALS,
          titleNormal: 'Partners trust',
          titleHighlight: 'PitchLink',
        },
      }
    : {
        hero: {
          badgeText: 'For Football Players',
          titleLine1: 'Book verified pitches',
          titleLine2: 'in seconds.',
          subtitle:
            'Discover quality 5-a-side, 7-a-side, and 11-a-side football turfs near you, check real-time slot availability, and confirm your match without phone calls.',
        },
        showcase: {
          titleLine1: 'Find your',
          titleLine2: 'next',
          titleHighlight: 'match pitch',
          description:
            'Stop calling venues one by one. View surface details, check evening lighting, compare hourly rates, and secure your slot with instant confirmation.',
          listItems: [
            'Real-Time Availability',
            'Transparent Hourly Pricing',
            'Instant Booking Pass',
            'Verified Venue Ratings',
          ],
          ctaLabel: 'Download PitchLink',
        },
        reviews: {
          list: PLAYER_TESTIMONIALS,
          titleNormal: 'Players trust',
          titleHighlight: 'PitchLink',
        },
      };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0A0F0D] text-[#F3F6F4] font-sans selection:bg-[#22C55E] selection:text-[#0A0F0D]">
      <Navbar isOwnerView={isOwnerView} onToggleView={toggleView} />

      <main>
        <Hero
          badgeText={viewData.hero.badgeText}
          titleLine1={viewData.hero.titleLine1}
          titleLine2={viewData.hero.titleLine2}
          subtitle={viewData.hero.subtitle}
          isOwnerView={isOwnerView}
          onSelectAudience={setIsOwnerView}
          appStoreLink={appStoreLink}
          playStoreLink={playStoreLink}
        />
        <Features isOwnerView={isOwnerView} onSelectAudience={setIsOwnerView} />

        {/* Dedicated Promo Video Showcase */}
        <section
          id="film"
          className="py-20 lg:py-24 bg-[#0A0F0D] border-t border-[#1E2C25] scroll-mt-24"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#22C55E] mb-3">
                  See PitchLink in Action
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Built for matchday speed and{' '}
                  <span className="text-[#22C55E]">venue control</span>
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#B6C4BD] max-w-md leading-relaxed">
                Watch how players reserve verified turfs in seconds while pitch owners manage schedules, manual holds, and payouts in real time.
              </p>
            </div>
            <VideoPlayer videoSrc={ASSETS.PROMO_VIDEO} posterSrc={ASSETS.VIDEO_COVER} />
          </div>
        </section>

        <HowItWorks isOwnerView={isOwnerView} />
        <VisualShowcase
          titleLine1={viewData.showcase.titleLine1}
          titleLine2={viewData.showcase.titleLine2}
          titleHighlight={viewData.showcase.titleHighlight}
          description={viewData.showcase.description}
          listItems={viewData.showcase.listItems}
          ctaHref={playStoreLink}
          ctaLabel={viewData.showcase.ctaLabel}
        />
        <Founders />
        <AgentNetworkSection />
        <Reviews
          testimonials={viewData.reviews.list}
          titleNormal={viewData.reviews.titleNormal}
          titleHighlight={viewData.reviews.titleHighlight}
        />
      </main>

      <Footer onOwnerClick={switchToOwnerView} playStoreLink={playStoreLink} />
    </div>
  );
}

export default App;