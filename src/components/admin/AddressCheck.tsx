import React, { useState } from 'react';
import { MapPin, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { NBN_TECH_BY_POSTCODE } from '../../constants';

export default function AddressCheck() {
  const [postcode, setPostcode] = useState('');
  const [result, setResult] = useState<any>(null);

  const handleCheck = () => {
    const pc = parseInt(postcode);
    if (!pc || postcode.length !== 4) return;
    const range = NBN_TECH_BY_POSTCODE.ranges.find(r => pc >= r.from && pc <= r.to);
    setResult(range || { techs: ['Fixed Wireless', 'Satellite'], note: 'Regional area — coverage varies' });
  };

  return (
    <div className="max-w-2xl space-y-8">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-teal-brand/10 rounded-2xl flex items-center justify-center text-teal-brand">
            <MapPin size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-ink tracking-tight">Coverage Lookup</h3>
            <p className="text-xs text-slate-400 font-medium">Check NBN technology by postcode</p>
          </div>
        </div>

        <div className="flex gap-3">
          <input 
            type="text" 
            placeholder="Enter 4-digit postcode..." 
            className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:border-teal-brand outline-none"
            value={postcode}
            onChange={(e) => setPostcode(e.target.value.replace(/\D/g, '').slice(0, 4))}
            onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
          />
          <button 
            onClick={handleCheck}
            className="bg-ink text-white px-8 py-3 rounded-2xl text-sm font-bold hover:bg-navy-brand transition-all shadow-lg shadow-ink/10"
          >
            Check
          </button>
        </div>

        {result && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-teal-brand rounded-full flex items-center justify-center text-ink">
                <CheckCircle2 size={18} />
              </div>
              <p className="font-bold text-ink">Serviceable Area</p>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">{result.note}</p>
            <div className="flex flex-wrap gap-2">
              {result.techs.map((t: string) => (
                <span key={t} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-ink shadow-sm">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
