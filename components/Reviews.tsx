import React from 'react';
import { Star } from 'lucide-react';
import { Testimonial } from '../types';

interface ReviewsProps {
  testimonials: Testimonial[];
  titleNormal: string;
  titleHighlight: string;
}

const Reviews: React.FC<ReviewsProps> = ({ testimonials, titleNormal, titleHighlight }) => {
  return (
    <section
      id="reviews"
      className="py-20 lg:py-24 bg-[#0A0F0D] border-t border-[#1E2C25] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#22C55E] mb-3">
            Community Proof
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {titleNormal} <span className="text-[#22C55E]">{titleHighlight}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="bg-[#111815] border border-[#1E2C25] rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-5" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} className="fill-[#22C55E] text-[#22C55E]" />
                  ))}
                </div>
                <p className="text-[#E5ECE9] text-base sm:text-lg leading-relaxed mb-7">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-[#1E2C25]">
                <div className="w-10 h-10 rounded-full bg-[#1B4332] border border-[#1F4E3D] flex items-center justify-center text-white font-semibold text-xs shrink-0">
                  {testimonial.avatar}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">{testimonial.name}</h3>
                  <p className="text-xs text-[#889990]">{testimonial.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
