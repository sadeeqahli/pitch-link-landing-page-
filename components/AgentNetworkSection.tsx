import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Handshake } from 'lucide-react';
import { HOW_IT_WORKS } from '../src/agent/content';
import { useTiers } from '../src/agent/tiers';
import { linkTo } from '../src/agent/router';

/** Home page section introducing the PitchLink Agent Network. */
const AgentNetworkSection: React.FC = () => {
  const tiers = useTiers();
  return (
  <section id="agents" className="py-24 bg-[#050505] relative overflow-hidden border-t border-brand-border">
    <div className="absolute top-10 right-0 w-96 h-96 bg-brand/5 blur-[120px] rounded-full pointer-events-none" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111] border border-brand/30 text-brand text-xs font-semibold uppercase tracking-widest mb-6">
          <Handshake size={14} /> PitchLink Agent Network
        </div>
        <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
          Know a pitch owner? <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-teal-400">Get paid for it.</span>
        </h3>
        <p className="mt-5 text-gray-400 text-lg font-light max-w-2xl mx-auto">
          Onboard pitch owners to PitchLink and earn a share of our commission on every paid booking at their venues, for 12 months.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-12">
        {HOW_IT_WORKS.map((step, i) => (
          <motion.div key={step.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-6 hover:border-brand/30 transition-colors">
            <div className="w-8 h-8 rounded-full bg-brand/10 border border-brand/30 text-brand text-sm font-bold flex items-center justify-center mb-4">{i + 1}</div>
            <h4 className="text-white font-semibold mb-2">{step.title}</h4>
            <p className="text-sm text-gray-400 font-light leading-relaxed">{step.body}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        {tiers.map((t) => (
          <div key={t.name} className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-6 text-center">
            <p className="text-gray-400 text-sm">{t.name}</p>
            <p className="text-4xl font-bold text-white my-2">{t.rate}</p>
            <p className="text-xs text-gray-500">of PitchLink's commission · {t.owners} active owners</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a href="/agents/apply" onClick={linkTo('/agents/apply')} className="inline-flex items-center gap-2 bg-brand text-black px-7 py-3.5 rounded-full font-semibold hover:shadow-[0_5px_20px_-5px_rgba(11,218,81,0.5)] transition-all">
          Apply to become an agent <ArrowRight size={18} />
        </a>
        <a href="/agents" onClick={linkTo('/agents')} className="text-gray-300 hover:text-brand text-sm font-medium">How it works & programme rules</a>
        <a href="/agents/login" onClick={linkTo('/agents/login')} className="text-gray-300 hover:text-brand text-sm font-medium">Agent sign in</a>
      </div>
    </div>
  </section>
  );
};

export default AgentNetworkSection;
