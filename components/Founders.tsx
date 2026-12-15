import React from 'react';

const FOUNDERS = [
  {
    name: 'Abubakar Hamisu Nasir Ahli',
    role: 'Co-Founder, PitchLink',
    alias: 'SadeeqAhli',
    paragraphs: [
      'Abubakar Hamisu Nasir Ahli, widely known as SadeeqAhli, is a Nigerian entrepreneur, technology builder, and systems-oriented founder focused on creating scalable digital platforms that solve real-world problems.',
      'As Co-Founder of PitchLink, he builds digital infrastructure for football and grassroots sports—modernizing how players discover pitches and how venue owners operate their facilities.',
      'His work centers on product vision, core engineering, business strategy, and long-term infrastructure across Africa and beyond.',
    ],
  },
  {
    name: 'Aiman Samir',
    role: 'Co-Founder, PitchLink',
    alias: null,
    paragraphs: [
      'Aiman Samir is a Co-Founder of PitchLink, working alongside Abubakar Hamisu Nasir Ahli to build dependable grassroots football infrastructure.',
      'He focuses on strategic development, operational execution, and partner growth—helping transition football facilities from manual logbooks to automated digital operations.',
      'Together, both founders lead PitchLink with a shared commitment to making football more accessible, organized, and connected for players and venue partners.',
    ],
  },
];

const Founders: React.FC = () => {
  return (
    <section
      id="founders"
      className="py-20 lg:py-24 bg-[#0A0F0D] border-t border-[#1E2C25] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#22C55E] mb-3">
            Leadership
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            The Founders Behind PitchLink
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {FOUNDERS.map((founder) => (
            <article
              key={founder.name}
              className="bg-[#111815] border border-[#1E2C25] rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {founder.name}
                </h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 mb-6 text-sm">
                  <span className="text-[#22C55E] font-semibold">{founder.role}</span>
                  {founder.alias && (
                    <>
                      <span className="text-[#31443A]" aria-hidden="true">·</span>
                      <span className="text-[#A3B3AB]">
                        Known publicly as <strong className="text-white font-medium">{founder.alias}</strong>
                      </span>
                    </>
                  )}
                </div>
                <div className="space-y-4 text-[#B6C4BD] text-sm sm:text-base leading-relaxed">
                  {founder.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Structured Data (JSON-LD) for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'PitchLink',
            url: 'https://pitchlinkapp.net',
            founder: [
              {
                '@type': 'Person',
                name: 'Abubakar Hamisu Nasir Ahli',
                alternateName: 'SadeeqAhli',
                jobTitle: 'Co-Founder',
              },
              {
                '@type': 'Person',
                name: 'Aiman Samir',
                jobTitle: 'Co-Founder',
              },
            ],
          }),
        }}
      />
    </section>
  );
};

export default Founders;
