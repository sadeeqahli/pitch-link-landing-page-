import React, { useState } from 'react';
import { ASSETS, OWNER_STEPS, PLAYER_STEPS } from '../constants';

interface HowItWorksProps {
  isOwnerView: boolean;
}

const HowItWorks: React.FC<HowItWorksProps> = ({ isOwnerView }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const steps = isOwnerView ? OWNER_STEPS : PLAYER_STEPS;

  return (
    <section
      id="how-it-works"
      className="py-20 lg:py-24 bg-[#0A0F0D] border-t border-[#1E2C25] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial Match Image Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="rounded-2xl overflow-hidden border border-[#1E2C25] bg-[#111815] h-full flex flex-col">
              <div className="aspect-[4/3] lg:flex-1 w-full overflow-hidden bg-gradient-to-br from-[#1B4332]/40 to-[#0A0F0D]">
                {!imgFailed ? (
                  <img
                    src={ASSETS.ACTION_IMG}
                    alt="Football players competing under stadium floodlights"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center">
                    <p className="text-sm text-[#B6C4BD]">PitchLink Matchday Operations</p>
                  </div>
                )}
              </div>
              <div className="px-5 py-4 border-t border-[#1E2C25] flex items-center justify-between gap-4 text-xs text-[#A3B3AB]">
                <span>{isOwnerView ? 'PitchLink Host Operations' : 'Matchday Booking Flow'}</span>
                <span className="font-mono text-[#22C55E]">01 – 04</span>
              </div>
            </div>
          </div>

          {/* Numbered Steps Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#22C55E] mb-3">
              How It Works
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-8"
              style={{ textWrap: 'balance' }}
            >
              {isOwnerView
                ? 'From manual logbooks to automated venue schedules'
                : 'From searching open turf to stepping onto the pitch'}
            </h2>

            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="bg-[#111815] border border-[#1E2C25] rounded-2xl p-6"
                >
                  <span className="font-mono text-xs font-semibold text-[#22C55E] tabular-nums">
                    0{index + 1}.
                  </span>
                  <h3 className="text-base font-semibold text-white mt-2">{step.title}</h3>
                  <p className="text-sm text-[#A3B3AB] mt-2 leading-relaxed">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
