import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import VisualShowcase from './components/VisualShowcase';
import Founders from './components/Founders';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import PaymentVerification from './src/pages/PaymentVerification';
import AgentNetworkSection from './components/AgentNetworkSection';
import AgentApp from './src/agent/AgentApp';
import {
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