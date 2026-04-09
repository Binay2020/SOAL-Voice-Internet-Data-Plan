import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  ClipboardList, 
  Wifi, 
  Phone, 
  Database, 
  MapPin, 
  Settings as SettingsIcon,
  Search,
  ChevronRight,
  LogOut
} from 'lucide-react';
import { Order } from '../types';
import Dashboard from './admin/Dashboard';
import OrdersList from './admin/OrdersList';
import PlansManager from './admin/PlansManager';
import AddressCheck from './admin/AddressCheck';
import SettingsView from './admin/SettingsView';

interface AdminPortalProps {
  data: any;
}

export default function AdminPortal({ data }: AdminPortalProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { plans, orders, settings, updateOrderStatus, deleteOrder, updatePlan, deletePlan, setSettings, setOrders, setPlans, onLogout, currentUser, updateUserPassword } = data;

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard orders={orders} updateOrderStatus={updateOrderStatus} setActiveTab={setActiveTab} />;
      case 'orders': return <OrdersList orders={orders} updateOrderStatus={updateOrderStatus} deleteOrder={deleteOrder} />;
      case 'nbn-plans': return <PlansManager type="nbn" plans={plans} updatePlan={updatePlan} deletePlan={deletePlan} />;
      case 'voice-plans': return <PlansManager type="voice" plans={plans} updatePlan={updatePlan} deletePlan={deletePlan} />;
      case 'data-plans': return <PlansManager type="data" plans={plans} updatePlan={updatePlan} deletePlan={deletePlan} />;
      case 'address-check': return <AddressCheck />;
      case 'settings': return <SettingsView settings={settings} setSettings={setSettings} setOrders={setOrders} setPlans={setPlans} currentUser={currentUser} updateUserPassword={updateUserPassword} />;
      default: return <Dashboard orders={orders} updateOrderStatus={updateOrderStatus} setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-navy-brand text-white flex flex-col shrink-0">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-brand to-teal-dark rounded-xl flex items-center justify-center shadow-lg shadow-teal-brand/20">
              <Wifi className="w-6 h-6 text-ink" />
            </div>
            <div>
              <h1 className="font-display font-bold text-lg leading-none">SOAL</h1>
              <p className="text-[10px] text-white/40 mt-1 uppercase tracking-wider font-semibold">Seller Portal</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-8 overflow-y-auto custom-scrollbar">
          <div>
            <p className="px-4 text-[10px] font-bold text-white/20 uppercase tracking-widest mb-4">Overview</p>
            <div className="space-y-1">
              <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
              <NavItem 
                icon={<ClipboardList size={18} />} 
                label="Orders" 
                active={activeTab === 'orders'} 
                onClick={() => setActiveTab('orders')} 
                badge={orders.filter((o: Order) => o.status === 'pending').length}
              />
            </div>
          </div>

          <div>
            <p className="px-4 text-[10px] font-bold text-white/20 uppercase tracking-widest mb-4">Catalog</p>
            <div className="space-y-1">
              <NavItem icon={<Wifi size={18} />} label="NBN Plans" active={activeTab === 'nbn-plans'} onClick={() => setActiveTab('nbn-plans')} />
              <NavItem icon={<Phone size={18} />} label="Voice Plans" active={activeTab === 'voice-plans'} onClick={() => setActiveTab('voice-plans')} />
              <NavItem icon={<Database size={18} />} label="Data Plans" active={activeTab === 'data-plans'} onClick={() => setActiveTab('data-plans')} />
            </div>
          </div>

          <div>
            <p className="px-4 text-[10px] font-bold text-white/20 uppercase tracking-widest mb-4">Tools</p>
            <div className="space-y-1">
              <NavItem icon={<MapPin size={18} />} label="Address Check" active={activeTab === 'address-check'} onClick={() => setActiveTab('address-check')} />
              <NavItem icon={<SettingsIcon size={18} />} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
            </div>
          </div>
        </nav>

        <div className="p-6 border-t border-white/10 bg-ink/20 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-teal-brand rounded-full animate-pulse" />
            <p className="text-xs text-white/40 font-medium">Connected to Carbon API</p>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-all text-xs font-bold uppercase tracking-widest"
          >
            <LogOut size={14} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div>
            <h2 className="text-lg font-bold text-ink capitalize tracking-tight">{activeTab.replace('-', ' ')}</h2>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-ink transition-colors">
              <Search size={20} />
            </button>
            <div className="h-8 w-px bg-slate-200 mx-2" />
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs font-bold text-ink leading-none">{currentUser?.name}</p>
                <p className="text-[10px] text-slate-400 mt-1">{currentUser?.role}</p>
              </div>
              <div className="w-9 h-9 bg-slate-100 rounded-full border border-slate-200 flex items-center justify-center text-ink font-bold text-xs">
                {currentUser?.initials}
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick, badge }: any) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all group ${active ? 'bg-teal-brand/10 text-teal-brand' : 'text-white/50 hover:text-white hover:bg-white/5'}`}
    >
      <span className={`${active ? 'text-teal-brand' : 'text-white/30 group-hover:text-white/60'}`}>{icon}</span>
      <span className="text-sm font-medium flex-1 text-left">{label}</span>
      {badge > 0 && (
        <span className="bg-coral text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md min-w-[18px] text-center">
          {badge}
        </span>
      )}
    </button>
  );
}
