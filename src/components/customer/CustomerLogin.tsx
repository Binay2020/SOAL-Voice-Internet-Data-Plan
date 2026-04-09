import React, { useState } from 'react';
import { User, Lock, ShieldAlert, ArrowRight, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { CustomerAccount } from '../../types';

interface CustomerLoginProps {
  customers: CustomerAccount[];
  onLogin: (customer: CustomerAccount) => void;
  onSignUp: (customer: CustomerAccount) => void;
  onClose: () => void;
}

export default function CustomerLogin({ customers, onLogin, onSignUp, onClose }: CustomerLoginProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fname, setFname] = useState('');
  const [lname, setLname] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'signin') {
      const customer = customers.find(c => c.email.toLowerCase() === email.toLowerCase());
      if (customer && customer.password === password) {
        onLogin(customer);
      } else {
        setError('Invalid email or password. If you haven\'t ordered yet, please sign up or place an order.');
      }
    } else {
      // Signup
      if (customers.find(c => c.email.toLowerCase() === email.toLowerCase())) {
        setError('An account with this email already exists. Please sign in.');
        return;
      }

      if (!fname || !lname || !email || !password) {
        setError('Please fill in all fields.');
        return;
      }

      const newCustomer: CustomerAccount = {
        id: `CUST${Date.now()}`,
        fname,
        lname,
        email,
        password,
        created: new Date().toISOString()
      };
      onSignUp(newCustomer);
    }
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-ink/90 backdrop-blur-xl">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl"
      >
        <div className="bg-ink p-10 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-teal-brand/10 to-transparent opacity-50" />
          <div className="relative z-10">
            <div className="w-16 h-16 bg-teal-brand rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-teal-brand/20">
              <User className="text-ink" size={32} />
            </div>
            <h2 className="text-3xl font-display font-bold tracking-tight mb-2">
              {mode === 'signin' ? 'Customer Login' : 'Create Account'}
            </h2>
            <p className="text-white/40 text-sm font-medium uppercase tracking-widest">
              {mode === 'signin' ? 'Access your orders' : 'Join SOAL Voice & Data'}
            </p>
          </div>
        </div>

        <div className="p-10 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {mode === 'signup' && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">First Name</label>
                  <input 
                    type="text" 
                    className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-teal-brand transition-all text-sm"
                    placeholder="John"
                    value={fname}
                    onChange={(e) => setFname(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Last Name</label>
                  <input 
                    type="text" 
                    className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-teal-brand transition-all text-sm"
                    placeholder="Doe"
                    value={lname}
                    onChange={(e) => setLname(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input 
                  type="email" 
                  className="w-full pl-12 pr-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-teal-brand transition-all text-sm"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input 
                  type="password" 
                  className="w-full pl-12 pr-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-teal-brand transition-all text-sm"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-start gap-2 text-rose-500 text-[10px] font-bold mt-2 ml-1 leading-tight"
                >
                  <ShieldAlert size={14} className="shrink-0" />
                  {error}
                </motion.div>
              )}
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-ink text-white font-bold rounded-2xl hover:bg-navy-brand transition-all flex items-center justify-center gap-2 shadow-xl shadow-ink/10 active:scale-[0.98]"
            >
              {mode === 'signin' ? 'Sign In' : 'Create Account'} <ArrowRight size={18} />
            </button>
          </form>

          <div className="pt-6 border-t border-slate-100 text-center space-y-4">
            <button 
              onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
              className="text-xs font-bold text-teal-brand hover:text-teal-dark transition-colors"
            >
              {mode === 'signin' ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
            </button>
            <br />
            <button 
              onClick={onClose}
              className="text-[10px] text-slate-400 font-bold uppercase tracking-widest hover:text-ink transition-colors"
            >
              Back to site
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
