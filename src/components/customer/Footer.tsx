import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-ink py-20 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-teal-brand rounded-xl flex items-center justify-center font-display font-bold text-ink">S</div>
            <span className="text-2xl font-display font-bold text-white tracking-tight">SOAL</span>
          </div>
          <p className="text-white/30 text-sm max-w-sm leading-relaxed">
            Voice, Data & Internet plans for Australians. Powered by the Aussie Broadband wholesale network. Experience the difference of local support.
          </p>
        </div>

        <div>
          <h4 className="text-white/20 text-[10px] font-bold uppercase tracking-widest mb-6">Plans</h4>
          <ul className="space-y-4">
            <li><a href="#plans" className="text-white/50 hover:text-teal-brand text-sm transition-colors">NBN Internet</a></li>
            <li><a href="#plans" className="text-white/50 hover:text-teal-brand text-sm transition-colors">Mobile Voice</a></li>
            <li><a href="#plans" className="text-white/50 hover:text-teal-brand text-sm transition-colors">Data SIM</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white/20 text-[10px] font-bold uppercase tracking-widest mb-6">Support</h4>
          <ul className="space-y-4">
            <li><a href="#coverage" className="text-white/50 hover:text-teal-brand text-sm transition-colors">Coverage Check</a></li>
            <li><a href="mailto:support@soal.com.au" className="text-white/50 hover:text-teal-brand text-sm transition-colors">support@soal.com.au</a></li>
            <li><a href="tel:1300000000" className="text-white/50 hover:text-teal-brand text-sm transition-colors">1300 000 000</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-20 mt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-bold text-white/20 uppercase tracking-widest">
        <p>© 2026 SOAL Voice & Data. ABN 00 000 000 000.</p>
        <p>Powered by Aussie Broadband Wholesale</p>
      </div>
    </footer>
  );
}
