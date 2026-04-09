import React, { useState } from 'react';
import { Wifi, Phone, Database, PlusCircle, Edit2, Trash2, XCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Plan, PlanType } from '../../types';

interface PlansManagerProps {
  type: PlanType;
  plans: Plan[];
  updatePlan: (plan: Plan) => void;
  deletePlan: (id: string) => void;
}

export default function PlansManager({ type, plans, updatePlan, deletePlan }: PlansManagerProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null);

  const filtered = plans.filter(p => p.type === type);

  const handleEdit = (plan: Plan) => {
    setEditingPlan(plan);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingPlan(null);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-2xl border border-slate-200 flex items-center justify-center text-ink shadow-sm">
            {type === 'nbn' ? <Wifi size={24} /> : type === 'voice' ? <Phone size={24} /> : <Database size={24} />}
          </div>
          <div>
            <h3 className="text-xl font-bold text-ink tracking-tight capitalize">{type} Plans</h3>
            <p className="text-xs text-slate-400 font-medium">Manage your {type} catalog</p>
          </div>
        </div>
        <button 
          onClick={handleAdd}
          className="bg-ink text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-navy-brand transition-all shadow-lg shadow-ink/10"
        >
          <PlusCircle size={18} /> Add Plan
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map(p => (
          <div key={p.id} className={`bg-white p-6 rounded-2xl border transition-all group relative overflow-hidden ${p.active ? 'border-slate-200 shadow-sm hover:shadow-md' : 'border-slate-100 opacity-60'}`}>
            {!p.active && <div className="absolute top-0 left-0 w-full h-1 bg-slate-300" />}
            {p.featured && <div className="absolute top-0 left-0 w-full h-1 bg-teal-brand" />}
            
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="font-bold text-ink tracking-tight">{p.name}</h4>
                <p className="text-xs text-slate-400 mt-1 line-clamp-1">{p.desc}</p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => handleEdit(p)} className="p-1.5 text-slate-300 hover:text-ink transition-colors"><Edit2 size={14} /></button>
                <button onClick={() => deletePlan(p.id)} className="p-1.5 text-slate-300 hover:text-rose-500 transition-colors"><Trash2 size={14} /></button>
              </div>
            </div>

            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-2xl font-display font-bold text-ink">${p.price}</span>
              <span className="text-xs text-slate-400 font-medium">/mo</span>
              <span className="ml-auto text-[10px] font-bold text-teal-brand bg-teal-brand/10 px-1.5 py-0.5 rounded">
                Margin: ${p.price - p.wholesale}
              </span>
            </div>

            <div className="space-y-2 mb-6">
              {p.dl && <PlanFeature label="Speed" value={`${p.dl}/${p.ul}`} />}
              {p.dataNbn && <PlanFeature label="Data" value={p.dataNbn} />}
              {p.calls && <PlanFeature label="Calls" value={p.calls} />}
              {p.dataVoice && <PlanFeature label="Mobile Data" value={p.dataVoice} />}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <span className={`text-[10px] font-bold uppercase tracking-widest ${p.active ? 'text-teal-brand' : 'text-slate-300'}`}>
                {p.active ? 'Active' : 'Hidden'}
              </span>
              {p.featured && <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">Featured</span>}
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <PlanModal 
          type={type} 
          plan={editingPlan} 
          onClose={() => setIsModalOpen(false)} 
          onSave={(plan: Plan) => {
            updatePlan(plan);
            setIsModalOpen(false);
          }} 
        />
      )}
    </div>
  );
}

function PlanFeature({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between items-center text-xs">
      <span className="text-slate-400">{label}</span>
      <span className="font-bold text-ink truncate max-w-[120px]">{value}</span>
    </div>
  );
}

function PlanModal({ type, plan, onClose, onSave }: any) {
  const [formData, setFormData] = useState<Partial<Plan>>(plan || {
    id: `p${Date.now()}`,
    type,
    name: '',
    desc: '',
    price: 0,
    wholesale: 0,
    setup: 0,
    contract: 'None',
    active: true,
    featured: false
  });

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-ink/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="p-8 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xl font-bold text-ink tracking-tight">{plan ? 'Edit Plan' : 'Add New Plan'}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-ink transition-colors"><XCircle size={24} /></button>
        </div>
        <div className="p-8 max-h-[70vh] overflow-y-auto custom-scrollbar space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Plan Name</label>
              <input 
                type="text" 
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-teal-brand outline-none"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Short Description</label>
              <input 
                type="text" 
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-teal-brand outline-none"
                value={formData.desc}
                onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Wholesale Cost ($)</label>
              <input 
                type="number" 
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-teal-brand outline-none"
                value={formData.wholesale}
                onChange={(e) => setFormData({ ...formData, wholesale: parseFloat(e.target.value) })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Selling Price ($)</label>
              <input 
                type="number" 
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-teal-brand outline-none"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Setup Fee ($)</label>
              <input 
                type="number" 
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-teal-brand outline-none"
                value={formData.setup}
                onChange={(e) => setFormData({ ...formData, setup: parseFloat(e.target.value) })}
              />
            </div>
          </div>

          {type === 'nbn' && (
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Download Speed</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-teal-brand outline-none"
                  value={formData.dl}
                  onChange={(e) => setFormData({ ...formData, dl: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Upload Speed</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-teal-brand outline-none"
                  value={formData.ul}
                  onChange={(e) => setFormData({ ...formData, ul: e.target.value })}
                />
              </div>
            </div>
          )}

          <div className="flex items-center gap-8 pt-4">
            <label className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                className="w-5 h-5 rounded-lg border-slate-300 text-teal-brand focus:ring-teal-brand"
                checked={formData.active}
                onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
              />
              <span className="text-sm font-bold text-ink group-hover:text-teal-brand transition-colors">Plan is Active</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                className="w-5 h-5 rounded-lg border-slate-300 text-teal-brand focus:ring-teal-brand"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
              />
              <span className="text-sm font-bold text-ink group-hover:text-teal-brand transition-colors">Featured / Popular</span>
            </label>
          </div>
        </div>
        <div className="p-8 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
          <button onClick={onClose} className="px-6 py-2.5 text-sm font-bold text-slate-400 hover:text-ink transition-colors">Cancel</button>
          <button 
            onClick={() => onSave(formData as Plan)}
            className="bg-ink text-white px-8 py-2.5 rounded-xl text-sm font-bold hover:bg-navy-brand transition-all shadow-lg shadow-ink/10"
          >
            Save Changes
          </button>
        </div>
      </motion.div>
    </div>
  );
}
