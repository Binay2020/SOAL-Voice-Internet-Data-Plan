import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, X, User as UserIcon } from 'lucide-react';
import Hero from './customer/Hero';
import PlansSection from './customer/PlansSection';
import CoverageSection from './customer/CoverageSection';
import OrderModal from './customer/OrderModal';
import Footer from './customer/Footer';
import CustomerLogin from './customer/CustomerLogin';
import CustomerProfile from './customer/CustomerProfile';
import { Plan, Order, CustomerAccount } from '../types';

interface CustomerPortalProps {
  data: any;
  currentUser: CustomerAccount | null;
  onLogin: (customer: CustomerAccount) => void;
  onLogout: () => void;
}

export default function CustomerPortal({ data, currentUser, onLogin, onLogout }: CustomerPortalProps) {
  const { plans, orders, customers, addOrder, addCustomer } = data;
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [showSuccess, setShowSuccess] = useState<Order | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const handleOrderSubmit = (orderWithPassword: any) => {
    const { customerPassword, ...order } = orderWithPassword;
    
    // Create customer account if it doesn't exist
    const newCustomer: CustomerAccount = {
      id: `CUST${Date.now()}`,
      fname: order.fname,
      lname: order.lname,
      email: order.email,
      password: customerPassword || 'SOAL@22', // Fallback password
      created: new Date().toISOString()
    };
    
    addCustomer(newCustomer);
    addOrder(order);
    setSelectedPlan(null);
    setShowSuccess(order);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-sans selection:bg-teal-brand selection:text-ink">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-[100] h-20 flex items-center px-8 bg-ink/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 bg-teal-brand rounded-xl flex items-center justify-center font-display font-bold text-ink shadow-lg shadow-teal-brand/20">S</div>
            <div>
              <span className="text-2xl font-display font-bold text-white tracking-tight">SOAL</span>
              <p className="text-[8px] text-white/30 uppercase tracking-[0.2em] font-bold leading-none mt-0.5">Voice · Data · Internet</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollTo('plans')} className="text-sm font-bold text-white/50 hover:text-white transition-colors">Plans</button>
            <button onClick={() => scrollTo('coverage')} className="text-sm font-bold text-white/50 hover:text-white transition-colors">Coverage</button>
            
            {currentUser ? (
              <button 
                onClick={() => setShowProfile(true)}
                className="flex items-center gap-3 px-5 py-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all group"
              >
                <div className="w-7 h-7 bg-teal-brand rounded-lg flex items-center justify-center text-ink font-bold text-xs group-hover:scale-110 transition-transform">
                  {currentUser.fname[0]}
                </div>
                <span className="text-sm font-bold text-white">{currentUser.fname}</span>
              </button>
            ) : (
              <button 
                onClick={() => setShowLogin(true)}
                className="text-sm font-bold text-white/50 hover:text-white transition-colors flex items-center gap-2"
              >
                <UserIcon size={16} /> Sign In
              </button>
            )}
            
            <button onClick={() => scrollTo('plans')} className="px-6 py-2.5 bg-teal-brand text-ink font-bold rounded-xl hover:bg-teal-dark transition-all active:scale-95">Get Started</button>
          </div>
        </div>
      </nav>

      <Hero 
        onCheckCoverage={() => scrollTo('coverage')} 
        onBrowsePlans={() => scrollTo('plans')} 
      />
      
      <PlansSection 
        plans={plans} 
        onOrder={setSelectedPlan} 
      />
      
      <CoverageSection />
      
      <Footer />

      {/* Modals */}
      <AnimatePresence>
        {selectedPlan && (
          <OrderModal 
            plan={selectedPlan} 
            currentUser={currentUser}
            onClose={() => setSelectedPlan(null)} 
            onSubmit={handleOrderSubmit}
          />
        )}

        {showSuccess && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-ink/90 backdrop-blur-xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white w-full max-w-md rounded-[2.5rem] p-12 text-center relative"
            >
              <button onClick={() => setShowSuccess(null)} className="absolute top-8 right-8 text-slate-300 hover:text-ink transition-colors">
                <X size={24} />
              </button>
              <div className="w-20 h-20 bg-teal-brand rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-teal-brand/30">
                <CheckCircle2 size={40} className="text-ink" />
              </div>
              <h3 className="text-3xl font-display font-bold text-ink tracking-tight mb-4">Order Received!</h3>
              <p className="text-slate-500 leading-relaxed mb-8">
                Thanks for choosing SOAL. We've received your order and our team will be in touch within 1 business day to confirm your activation.
              </p>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-8">
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-1">Order Reference</p>
                <p className="text-lg font-mono font-bold text-ink">{showSuccess.ref}</p>
              </div>
              <button 
                onClick={() => setShowSuccess(null)}
                className="w-full py-4 bg-ink text-white font-bold rounded-2xl hover:bg-navy-brand transition-all active:scale-95"
              >
                Done
              </button>
            </motion.div>
          </div>
        )}

        {showLogin && (
          <CustomerLogin 
            customers={customers} 
            onLogin={(c) => {
              onLogin(c);
              setShowLogin(false);
            }} 
            onSignUp={(c) => {
              addCustomer(c);
              onLogin(c);
              setShowLogin(false);
            }}
            onClose={() => setShowLogin(false)} 
          />
        )}

        {showProfile && currentUser && (
          <CustomerProfile 
            customer={currentUser} 
            orders={orders} 
            onLogout={() => {
              onLogout();
              setShowProfile(false);
            }} 
            onClose={() => setShowProfile(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
