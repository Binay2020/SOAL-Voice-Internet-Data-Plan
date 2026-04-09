import React from 'react';
import { Clock, CheckCircle2, TrendingUp, Users, ChevronRight } from 'lucide-react';
import { Order, OrderStatus } from '../../types';

interface DashboardProps {
  orders: Order[];
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  setActiveTab: (tab: string) => void;
}

export default function Dashboard({ orders, updateOrderStatus, setActiveTab }: DashboardProps) {
  const pending = orders.filter(o => o.status === 'pending');
  const active = orders.filter(o => o.status === 'active');
  const revenue = orders.filter(o => o.status !== 'cancelled').reduce((acc, o) => acc + o.price, 0);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<Clock className="text-amber-500" />} label="Pending Orders" value={pending.length} sub="Needs attention" color="amber" />
        <StatCard icon={<CheckCircle2 className="text-teal-brand" />} label="Active Services" value={active.length} sub="Currently running" color="teal" />
        <StatCard icon={<TrendingUp className="text-blue-500" />} label="Monthly Revenue" value={`$${revenue.toLocaleString()}`} sub="From active orders" color="blue" />
        <StatCard icon={<Users className="text-purple-500" />} label="Total Customers" value={new Set(orders.map(o => o.email)).size} sub="Unique clients" color="purple" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-ink tracking-tight">Recent Orders</h3>
            <button onClick={() => setActiveTab('orders')} className="text-xs font-bold text-teal-brand hover:underline flex items-center gap-1">
              View all <ChevronRight size={14} />
            </button>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Customer</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Plan</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.slice(-6).reverse().map(o => (
                  <tr key={o.id} className="hover:bg-slate-50/50 transition-colors group cursor-pointer">
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-ink">{o.fname} {o.lname}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{o.email}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-ink font-medium">{o.planName}</p>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">{o.planType}</span>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={o.status} />
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-400 font-medium">
                      {new Date(o.created).toLocaleDateString('en-AU', { day: 'numeric', month: 'short' })}
                    </td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-slate-400 text-sm">No orders yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-lg font-bold text-ink tracking-tight">Pending Actions</h3>
          <div className="space-y-3">
            {pending.length > 0 ? pending.map(o => (
              <div key={o.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 group">
                <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-500 shrink-0">
                  <Clock size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-ink truncate">{o.fname} {o.lname}</p>
                  <p className="text-xs text-slate-400 truncate">{o.planName}</p>
                </div>
                <button 
                  onClick={() => updateOrderStatus(o.id, 'provisioning')}
                  className="bg-teal-brand text-ink text-[10px] font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-teal-dark"
                >
                  Provision
                </button>
              </div>
            )) : (
              <div className="bg-slate-100/50 border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center">
                <CheckCircle2 className="mx-auto text-slate-300 mb-3" size={32} />
                <p className="text-sm font-bold text-slate-400">All caught up!</p>
                <p className="text-xs text-slate-400 mt-1">No pending orders</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, sub, color }: any) {
  const colors: any = {
    teal: 'bg-teal-brand/10',
    amber: 'bg-amber-500/10',
    blue: 'bg-blue-500/10',
    purple: 'bg-purple-500/10'
  };
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 ${colors[color]} rounded-xl flex items-center justify-center`}>
          {icon}
        </div>
      </div>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
      <h4 className="text-2xl font-display font-bold text-ink tracking-tight">{value}</h4>
      <p className="text-xs text-slate-400 mt-1 font-medium">{sub}</p>
    </div>
  );
}

export function StatusBadge({ status }: { status: OrderStatus }) {
  const styles: any = {
    pending: 'bg-amber-50 text-amber-600 border-amber-100',
    provisioning: 'bg-blue-50 text-blue-600 border-blue-100',
    active: 'bg-teal-brand/10 text-teal-brand border-teal-brand/20',
    completed: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    cancelled: 'bg-rose-50 text-rose-600 border-rose-100'
  };
  return (
    <span className={`text-[10px] font-bold px-2 py-1 rounded-md border uppercase tracking-wider ${styles[status]}`}>
      {status}
    </span>
  );
}
