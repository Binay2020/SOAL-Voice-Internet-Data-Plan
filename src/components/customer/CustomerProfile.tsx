import React from 'react';
import { motion } from 'motion/react';
import { Package, Clock, CheckCircle2, Wifi, Phone, Database, LogOut, ChevronRight, MapPin, Calendar } from 'lucide-react';
import { CustomerAccount, Order, OrderStatus } from '../../types';

interface CustomerProfileProps {
  customer: CustomerAccount;
  orders: Order[];
  onLogout: () => void;
  onClose: () => void;
}

export default function CustomerProfile({ customer, orders, onLogout, onClose }: CustomerProfileProps) {
  const customerOrders = orders.filter(o => o.email.toLowerCase() === customer.email.toLowerCase());

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-ink/90 backdrop-blur-xl">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-50 w-full max-w-4xl rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="bg-ink p-8 md:p-12 text-white relative shrink-0">
          <div className="absolute top-[-100px] right-[-100px] w-64 h-64 bg-teal-brand/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-teal-brand rounded-3xl flex items-center justify-center text-ink font-display font-bold text-3xl shadow-2xl shadow-teal-brand/20">
                {customer.fname[0]}{customer.lname[0]}
              </div>
              <div>
                <h2 className="text-3xl font-display font-bold tracking-tight">{customer.fname} {customer.lname}</h2>
                <p className="text-white/40 font-medium">{customer.email}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button 
                onClick={onLogout}
                className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-sm font-bold hover:bg-white/10 transition-all flex items-center gap-2"
              >
                <LogOut size={16} /> Sign Out
              </button>
              <button 
                onClick={onClose}
                className="px-6 py-3 bg-teal-brand text-ink rounded-2xl text-sm font-bold hover:bg-teal-dark transition-all"
              >
                Back to site
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 md:p-12 custom-scrollbar">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-ink tracking-tight">Your Services</h3>
              <span className="px-3 py-1 bg-slate-200 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                {customerOrders.length} {customerOrders.length === 1 ? 'Order' : 'Orders'}
              </span>
            </div>

            {customerOrders.length > 0 ? (
              <div className="space-y-4">
                {customerOrders.map(order => (
                  <div key={order.id}>
                    <OrderCard order={order} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white p-12 rounded-[2rem] border border-slate-200 text-center space-y-4">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto text-slate-300">
                  <Package size={32} />
                </div>
                <h4 className="text-lg font-bold text-ink">No orders found</h4>
                <p className="text-slate-400 text-sm max-w-xs mx-auto">You haven't placed any orders yet. Browse our plans to get started!</p>
                <button 
                  onClick={onClose}
                  className="px-8 py-3 bg-ink text-white rounded-xl text-sm font-bold hover:bg-navy-brand transition-all"
                >
                  Browse Plans
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function OrderCard({ order }: { order: Order }) {
  const getIcon = () => {
    switch (order.planType) {
      case 'nbn': return <Wifi size={20} />;
      case 'voice': return <Phone size={20} />;
      case 'data': return <Database size={20} />;
      default: return <Package size={20} />;
    }
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-md transition-all group">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-ink group-hover:bg-teal-brand/10 group-hover:text-teal-brand transition-colors shrink-0">
          {getIcon()}
        </div>
        
        <div className="flex-1 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">#{order.ref}</p>
              <h4 className="text-xl font-bold text-ink tracking-tight">{order.planName}</h4>
            </div>
            <StatusBadge status={order.status} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-100">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin size={14} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Address</span>
              </div>
              <p className="text-sm font-medium text-ink truncate">{order.streetNo} {order.street}, {order.suburb}</p>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-slate-400">
                <Calendar size={14} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Ordered</span>
              </div>
              <p className="text-sm font-medium text-ink">{new Date(order.created).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-slate-400">
                <CheckCircle2 size={14} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Monthly</span>
              </div>
              <p className="text-sm font-bold text-teal-brand">${order.price}/mo</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: OrderStatus }) {
  const styles: any = {
    pending: 'bg-amber-50 text-amber-600 border-amber-100',
    provisioning: 'bg-blue-50 text-blue-600 border-blue-100',
    active: 'bg-teal-brand/10 text-teal-brand border-teal-brand/20',
    completed: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    cancelled: 'bg-rose-50 text-rose-600 border-rose-100'
  };
  
  const labels: any = {
    pending: 'Order Received',
    provisioning: 'Connecting Service',
    active: 'Service Active',
    completed: 'Completed',
    cancelled: 'Cancelled'
  };

  return (
    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold ${styles[status]}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
      {labels[status]}
    </div>
  );
}
