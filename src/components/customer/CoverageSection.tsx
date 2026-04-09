import React, { useState } from 'react';
import { MapPin, CheckCircle2, AlertTriangle, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { NBN_TECH_BY_POSTCODE } from '../../constants';

export default function CoverageSection() {
  const [postcode, setPostcode] = useState('');
  const [result, setResult] = useState<any>(null);

  const handleCheck = () => {
    const pc = parseInt(postcode);
    if (!pc || postcode.length !== 4) return;
    const range = NBN_TECH_BY_POSTCODE.ranges.find(r => pc >= r.from && pc <= r.to);
    setResult(range || { techs: ['Fixed Wireless', 'Satellite'], note: 'Regional area — coverage varies' });
  };

  return (
    <section id="coverage" className="py-24 px-6 bg-ink relative overflow-hidden">
      <div className="absolute top-[-200px] right-[-200px] w-[600px] h-[600px] bg-teal-brand/10 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative z-10">
          <p className="text-teal-brand text-xs font-bold uppercase tracking-[0.2em] mb-4">Coverage Check</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight mb-8 leading-tight">
            Is NBN available at your address?
          </h2>
          <p className="text-white/40 text-lg mb-12 max-w-lg leading-relaxed">
            Enter your postcode below for a quick coverage estimate. We'll show you the likely technology available at your location.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md">
            <input 
              type="text" 
              placeholder="Enter 4-digit postcode..." 
              className="flex-1 px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-teal-brand transition-all"
              value={postcode}
              onChange={(e) => setPostcode(e.target.value.replace(/\D/g, '').slice(0, 4))}
              onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
            />
            <button 
              onClick={handleCheck}
              className="px-8 py-4 bg-teal-brand text-ink font-bold rounded-2xl hover:bg-teal-dark transition-all active:scale-95"
            >
              Check coverage
            </button>
          </div>
        </div>

        <div className="relative">
          {result ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`p-10 rounded-[2.5rem] border-2 backdrop-blur-xl ${result.note.includes('Regional') ? 'bg-amber-500/5 border-amber-500/20' : 'bg-teal-brand/5 border-teal-brand/20'}`}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${result.note.includes('Regional') ? 'bg-amber-500/20 text-amber-500' : 'bg-teal-brand/20 text-teal-brand'}`}>
                  {result.note.includes('Regional') ? <AlertTriangle size={24} /> : <CheckCircle2 size={24} />}
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white tracking-tight">
                    {result.note.includes('Regional') ? 'Manual Verification Recommended' : 'Likely Serviceable'}
                  </h4>
                  <p className="text-white/40 text-sm mt-1">Postcode: {postcode}</p>
                </div>
              </div>

              <p className="text-white/60 leading-relaxed mb-8">{result.note}</p>

              <div className="flex flex-wrap gap-3 mb-10">
                {result.techs.map((t: string) => (
                  <span key={t} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-white/80">
                    {t}
                  </span>
                ))}
              </div>

              <div className="pt-8 border-t border-white/5">
                <p className="text-[10px] text-white/20 uppercase tracking-widest font-bold mb-4">Official Verification</p>
                <a 
                  href="https://www.aussiebroadband.com.au/check-address/" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-teal-brand text-sm font-bold hover:underline"
                >
                  Verify on Aussie Broadband <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>
          ) : (
            <div className="aspect-square bg-white/5 border-2 border-dashed border-white/10 rounded-[2.5rem] flex flex-col items-center justify-center text-center p-12">
              <MapPin className="text-white/10 mb-6" size={64} />
              <p className="text-white/30 font-bold tracking-tight">Enter your postcode to see coverage details</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
