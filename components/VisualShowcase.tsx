import React, { useState } from 'react';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import { ASSETS } from '../constants';

interface VisualShowcaseProps {
  titleLine1: string;
  titleLine2: string;
  titleHighlight: string;
  description: string;
  listItems: string[];
  ctaHref: string;
  ctaLabel: string;
}

const VisualShowcase: React.FC<VisualShowcaseProps> = ({
  titleLine1,
  titleLine2,
  titleHighlight,
  description,
  listItems,
  ctaHref,
  ctaLabel,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="showcase"
      className="py-20 lg:py-24 bg-[#0A0F0D] border-t border-[#1E2C25] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Venue Image Card (Clean aspect-video, zero text/card overlap over photo) */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#1E2C25] bg-[#111815]">
              <div className="aspect-video w-full overflow-hidden bg-gradient-to-br from-[#1B4332]/40 to-[#0A0F0D]">
                {!imgFailed ? (
                  <img
                    src={ASSETS.SHOWCASE_VENUE}
                    alt="Modern floodlit synthetic 7-a-side football arena at twilight"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center">
                    <p className="text-sm text-[#B6C4BD]">Verified Football Arena Showcase</p>
                  </div>
                )}
              </div>

              {/* Structured Card Footer Below Image (No Overlap) */}
              <div className="p-5 sm:p-6 border-t border-[#1E2C25] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#889990]">
                    Verified Arena · 7-a-Side Floodlit Turf
                  </p>
                  <p className="text-white font-semibold text-base sm:text-lg mt-0.5">
                    Greenfield Sports Arena
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-white text-base sm:text-lg font-bold font-mono tabular-nums">
                    ₦12,500
                  </p>
                  <p className="text-xs text-[#889990]">per hour</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#22C55E] mb-3">
              Venue Experience
            </p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.12] tracking-tight mb-5"
              style={{ textWrap: 'balance' }}
            >
              {titleLine1} {titleLine2}{' '}
              <span className="text-[#22C55E]">{titleHighlight}</span>
            </h2>
            <p className="text-[#B6C4BD] text-base sm:text-lg mb-8 leading-relaxed">
              {description}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
              {listItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-[#E5ECE9] text-sm font-medium bg-[#111815] border border-[#1E2C25] rounded-xl px-4 py-3"
                >
                  <CheckCircle2 size={16} className="text-[#22C55E] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a
              href={ctaHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-[#0A0F0D] px-6 py-3.5 rounded-xl font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisualShowcase;
