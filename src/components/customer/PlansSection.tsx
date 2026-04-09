import React, { useState } from 'react';
import { Check, Wifi, Phone, Database } from 'lucide-react';
import { motion } from 'motion/react';
import { Plan, PlanType } from '../../types';

interface PlansSectionProps {
  plans: Plan[];
  onOrder: (plan: Plan) => void;
}

export default function PlansSection({ plans, onOrder }: PlansSectionProps) {
  const [activeTab, setActiveTab] = useState<PlanType>('nbn');

  const filtered = plans.filter(p => p.type === activeTab && p.active);

  return (
    <section id="plans" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-teal-brand text-xs font-bold uppercase tracking-[0.2em] mb-4">Our Plans</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-ink tracking-tight mb-6">Simple, transparent pricing</h2>
          <p className="text-muted max-w-xl mx-auto">No contracts, no surprises. Pick the plan that suits your home or business.</p>
        </div>

        <div className="flex justify-center mb-16">
          <div className="inline-flex p-1.5 bg-slate-100 rounded-2xl border border-slate-200 shadow-inner">
            <TabButton active={activeTab === 'nbn'} onClick={() => setActiveTab('nbn')} icon={<Wifi size={16} />} label="NBN Internet" />
            <TabButton active={activeTab === 'voice'} onClick={() => setActiveTab('voice')} icon={<Phone size={16} />} label="Mobile Voice" />
            <TabButton active={activeTab === 'data'} onClick={() => setActiveTab('data')} icon={<Database size={16} />} label="Data SIM" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filtered.map(p => (
            <PlanCard key={p.id} plan={p} onOrder={() => onOrder(p)} />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full py-20 text-center text-slate-400">
              No plans available in this category yet.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function TabButton({ active, onClick, icon, label }: any) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${active ? 'bg-ink text-white shadow-lg' : 'text-slate-500 hover:text-ink'}`}
    >
      {icon} {label}
    </button>
  );
}

interface PlanCardProps {
  plan: Plan;
  onOrder: () => void;
  key?: string | number;
}

function PlanCard({ plan, onOrder }: PlanCardProps) {
  const features = [
    plan.dl ? `${plan.dl} Download` : null,
    plan.ul ? `${plan.ul} Upload` : null,
    plan.dataNbn,
    plan.calls,
    plan.sms,
    plan.dataVoice,
    plan.dataOnly,
    plan.feat1,
    plan.feat2,
    plan.feat3
  ].filter(Boolean).slice(0, 5);

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className={`relative flex flex-col p-8 rounded-[2rem] border-2 transition-all ${plan.featured ? 'border-teal-brand shadow-xl shadow-teal-brand/10' : 'border-slate-100 hover:border-teal-brand/30'}`}
    >
      {plan.featured && (
        <div className="absolute top-6 right-6 px-3 py-1 bg-teal-brand text-ink text-[10px] font-bold rounded-full uppercase tracking-wider">
          Popular
        </div>
      )}
      
      <p className="text-[10px] font-bold text-teal-brand uppercase tracking-widest mb-2">
        {plan.type === 'nbn' ? 'Internet' : 'Mobile'}
      </p>
      <h3 className="text-2xl font-display font-bold text-ink mb-2 leading-tight">{plan.name}</h3>
      <p className="text-xs text-slate-400 mb-8 line-clamp-2 leading-relaxed">{plan.desc}</p>
      
      <div className="flex items-baseline gap-1 mb-2">
        <span className="text-lg font-display font-bold text-slate-400">$</span>
        <span className="text-5xl font-display font-bold text-ink tracking-tighter">{Math.floor(plan.price)}</span>
        <span className="text-sm text-slate-400 font-medium">/mo</span>
      </div>
      <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest mb-8">
        {plan.setup > 0 ? `+ $${plan.setup} setup` : 'No setup fee'}
      </p>

      <div className="h-px bg-slate-100 mb-8" />

      <ul className="space-y-4 flex-1 mb-10">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-slate-500 leading-tight">
            <div className="w-5 h-5 bg-teal-brand/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
              <Check size={12} className="text-teal-brand" />
            </div>
            {f}
          </li>
        ))}
      </ul>

      <button 
        onClick={onOrder}
        className={`w-full py-4 rounded-2xl font-bold transition-all active:scale-95 ${plan.featured ? 'bg-teal-brand text-ink hover:bg-teal-dark shadow-lg shadow-teal-brand/20' : 'bg-ink text-white hover:bg-navy-brand'}`}
      >
        Order now
      </button>
    </motion.div>
  );
}
