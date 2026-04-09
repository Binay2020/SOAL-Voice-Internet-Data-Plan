import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, CheckCircle2, Wifi, User, CreditCard, ShieldCheck } from 'lucide-react';
import { Plan, Order, CustomerAccount } from '../../types';

interface OrderModalProps {
  plan: Plan;
  currentUser: CustomerAccount | null;
  onClose: () => void;
  onSubmit: (order: Order) => void;
}

export default function OrderModal({ plan, currentUser, onClose, onSubmit }: OrderModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<any>({
    unit: '', streetNo: '', street: '', suburb: '', state: '', postcode: '',
    fname: currentUser?.fname || '', 
    lname: currentUser?.lname || '', 
    email: currentUser?.email || '', 
    phone: '', dob: '', idType: '', idNum: '', idState: '',
    notes: '', routerAddon: false, password: ''
  });

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
      const { password, ...orderData } = formData;
      const order: Order = {
        id: `ORD${Date.now()}`,
        ref: `SOAL-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
        planId: plan.id,
        planName: plan.name,
        planType: plan.type,
        price: plan.price,
        setup: plan.setup,
        wholesale: plan.wholesale,
        ...orderData,
        status: 'pending',
        source: 'customer',
        created: new Date().toISOString()
      };
      onSubmit({ ...order, customerPassword: password } as any);
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-ink/80 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="bg-ink p-8 text-white relative">
          <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-white/10 rounded-xl hover:bg-white/20 transition-all">
            <X size={20} />
          </button>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-brand/10 border border-teal-brand/20 rounded-full text-teal-brand text-[10px] font-bold uppercase tracking-widest mb-4">
            {plan.type === 'nbn' ? 'Internet' : 'Mobile'} Plan
          </div>
          <h3 className="text-3xl font-display font-bold tracking-tight mb-2">{plan.name}</h3>
          <p className="text-white/50 text-sm font-medium">
            From <span className="text-teal-brand font-bold text-xl">${plan.price}</span>/month
          </p>
        </div>

        {/* Progress */}
        <div className="px-8 py-6 border-b border-slate-100 flex justify-center gap-12">
          <StepIndicator current={step} step={1} label="Address" icon={<Wifi size={14} />} />
          <StepIndicator current={step} step={2} label="Details" icon={<User size={14} />} />
          <StepIndicator current={step} step={3} label="Review" icon={<ShieldCheck size={14} />} />
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Unit / Apt</label>
                    <input type="text" className="input-field" placeholder="e.g. Unit 2" value={formData.unit} onChange={e => setFormData({...formData, unit: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Street No. *</label>
                    <input type="text" className="input-field" placeholder="e.g. 42" value={formData.streetNo} onChange={e => setFormData({...formData, streetNo: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Street Name & Type *</label>
                  <input type="text" className="input-field" placeholder="e.g. Martin Place" value={formData.street} onChange={e => setFormData({...formData, street: e.target.value})} />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Suburb *</label>
                    <input type="text" className="input-field" placeholder="Sydney" value={formData.suburb} onChange={e => setFormData({...formData, suburb: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">State *</label>
                    <select className="input-field" value={formData.state} onChange={e => setFormData({...formData, state: e.target.value})}>
                      <option value="">Select...</option>
                      {['NSW', 'VIC', 'QLD', 'SA', 'WA', 'TAS', 'ACT', 'NT'].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Postcode *</label>
                    <input type="text" className="input-field" placeholder="2000" maxLength={4} value={formData.postcode} onChange={e => setFormData({...formData, postcode: e.target.value})} />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">First Name *</label>
                    <input type="text" className="input-field" value={formData.fname} onChange={e => setFormData({...formData, fname: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Last Name *</label>
                    <input type="text" className="input-field" value={formData.lname} onChange={e => setFormData({...formData, lname: e.target.value})} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email *</label>
                    <input type="email" className="input-field" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone *</label>
                    <input type="tel" className="input-field" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">DOB *</label>
                    <input type="date" className="input-field" value={formData.dob} onChange={e => setFormData({...formData, dob: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ID Type *</label>
                    <select className="input-field" value={formData.idType} onChange={e => setFormData({...formData, idType: e.target.value})}>
                      <option value="">Select...</option>
                      <option>Driver's Licence</option>
                      <option>Passport</option>
                      <option>Medicare Card</option>
                    </select>
                  </div>
                </div>
                {!currentUser && (
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Set Account Password *</label>
                    <input 
                      type="password" 
                      className="input-field" 
                      placeholder="Create a password for your customer profile"
                      value={formData.password} 
                      onChange={e => setFormData({...formData, password: e.target.value})} 
                    />
                    <p className="text-[10px] text-slate-400 italic">This will be used to log in and track your order status.</p>
                  </div>
                )}
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div className="bg-slate-50 p-6 rounded-2xl space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                    <span className="text-sm text-slate-400">Monthly total</span>
                    <span className="text-2xl font-display font-bold text-ink">${plan.price}</span>
                  </div>
                  <div className="space-y-2">
                    <ReviewRow label="Plan" value={plan.name} />
                    <ReviewRow label="Address" value={`${formData.streetNo} ${formData.street}, ${formData.suburb}`} />
                    <ReviewRow label="Customer" value={`${formData.fname} ${formData.lname}`} />
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  By clicking "Place Order", you agree to SOAL's Terms of Service and Privacy Policy. Your order will be reviewed and activated within 1-3 business days.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="p-8 border-t border-slate-100 flex justify-between items-center">
          <button 
            onClick={() => step > 1 ? setStep(step - 1) : onClose()}
            className="text-sm font-bold text-slate-400 hover:text-ink transition-colors"
          >
            {step === 1 ? 'Cancel' : 'Back'}
          </button>
          <button 
            onClick={handleNext}
            className="bg-ink text-white px-10 py-4 rounded-2xl font-bold hover:bg-navy-brand transition-all flex items-center gap-2 active:scale-95"
          >
            {step === 3 ? 'Place Order' : 'Continue'} <ChevronRight size={18} />
          </button>
        </div>
      </motion.div>
    </div>
  );
}

function StepIndicator({ current, step, label, icon }: any) {
  const active = current === step;
  const done = current > step;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${done ? 'bg-teal-brand text-ink' : active ? 'bg-ink text-white' : 'bg-slate-100 text-slate-300'}`}>
        {done ? <CheckCircle2 size={16} /> : icon}
      </div>
      <span className={`text-[10px] font-bold uppercase tracking-widest ${active ? 'text-ink' : 'text-slate-300'}`}>{label}</span>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between items-center text-xs">
      <span className="text-slate-400">{label}</span>
      <span className="font-bold text-ink truncate max-w-[200px]">{value}</span>
    </div>
  );
}
