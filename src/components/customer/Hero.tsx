import React from 'react';
import { Wifi } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero({ onCheckCoverage, onBrowsePlans }: any) {
  return (
    <section className="relative min-h-screen bg-ink flex flex-col justify-center items-center text-center px-6 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-teal-brand/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 max-w-4xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-brand/10 border border-teal-brand/20 rounded-full text-teal-brand text-xs font-bold mb-8">
          <span className="w-2 h-2 bg-teal-brand rounded-full animate-pulse" />
          Aussie-owned · No lock-in · 24/7 Support
        </div>
        
        <h1 className="text-5xl md:text-8xl font-display font-bold text-white leading-[0.9] tracking-tighter mb-8">
          Connect faster.<br />
          <span className="text-teal-brand">Pay less.</span><br />
          Live better.
        </h1>
        
        <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
          SOAL delivers premium NBN internet, mobile voice and data plans with honest pricing, no hidden fees, and real people to help when you need it.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={onBrowsePlans}
            className="px-10 py-5 bg-teal-brand text-ink font-bold rounded-2xl hover:bg-teal-dark transition-all shadow-xl shadow-teal-brand/20 active:scale-95"
          >
            View our plans
          </button>
          <button 
            onClick={onCheckCoverage}
            className="px-10 py-5 bg-white/5 text-white border border-white/10 font-bold rounded-2xl hover:bg-white/10 transition-all active:scale-95"
          >
            Check my address
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-12 border-t border-white/5">
          <Stat num="99.9%" label="Network uptime" />
          <Stat num="No" label="Lock-in contract" />
          <Stat num="24/7" label="Aussie support" />
          <Stat num="$0" label="Setup fee" />
        </div>
      </motion.div>
    </section>
  );
}

function Stat({ num, label }: { num: string, label: string }) {
  return (
    <div>
      <span className="block text-3xl font-display font-bold text-white tracking-tight">{num}</span>
      <span className="text-[10px] text-white/30 uppercase tracking-widest font-bold mt-1 block">{label}</span>
    </div>
  );
}
