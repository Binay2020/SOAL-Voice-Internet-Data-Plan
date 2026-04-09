import React, { useState } from 'react';
import { Lock, ShieldAlert, ArrowRight, User as UserIcon, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { User } from '../../types';

interface AdminLoginProps {
  users: User[];
  onLogin: (user: User, password: string) => void;
  error?: string;
}

export default function AdminLogin({ users, onLogin, error }: AdminLoginProps) {
  const [selectedUserId, setSelectedUserId] = useState(users[0]?.id || '');
  const [password, setPassword] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const selectedUser = users.find(u => u.id === selectedUserId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedUser) {
      onLogin(selectedUser, password);
    }
  };

  return (
    <div className="min-h-screen bg-navy-brand flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-teal-brand/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden">
          <div className="bg-ink p-10 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-brand/10 to-transparent opacity-50" />
            <div className="relative z-10">
              <div className="w-16 h-16 bg-teal-brand rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-teal-brand/20">
                <Lock className="text-ink" size={32} />
              </div>
              <h2 className="text-3xl font-display font-bold tracking-tight mb-2">SOAL Seller Portal</h2>
              <p className="text-white/40 text-sm font-medium uppercase tracking-widest">Restricted Access</p>
            </div>
          </div>

          <div className="p-10 space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* User Selection */}
              <div className="space-y-2 relative">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Select User</label>
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full flex items-center justify-between px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl hover:border-teal-brand/30 transition-all text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-ink rounded-lg flex items-center justify-center text-white font-bold text-xs">
                      {selectedUser?.initials}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-ink leading-none">{selectedUser?.name}</p>
                      <p className="text-[10px] text-slate-400 mt-1">{selectedUser?.role}</p>
                    </div>
                  </div>
                  <ChevronDown size={18} className={`text-slate-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-100 rounded-2xl shadow-xl z-50 overflow-hidden"
                    >
                      {users.map(user => (
                        <button
                          key={user.id}
                          type="button"
                          onClick={() => {
                            setSelectedUserId(user.id);
                            setIsDropdownOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-5 py-3 hover:bg-slate-50 transition-colors text-left border-b border-slate-50 last:border-0"
                        >
                          <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-ink font-bold text-xs">
                            {user.initials}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-ink leading-none">{user.name}</p>
                            <p className="text-[10px] text-slate-400 mt-1">{user.role}</p>
                          </div>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Access Password</label>
                <div className="relative">
                  <input 
                    type="password" 
                    className={`w-full px-5 py-4 bg-slate-50 border-2 rounded-2xl outline-none transition-all font-mono tracking-widest ${error ? 'border-rose-100 focus:border-rose-500' : 'border-slate-100 focus:border-teal-brand'}`}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2 text-rose-500 text-xs font-bold mt-2 ml-1"
                  >
                    <ShieldAlert size={14} />
                    {error}
                  </motion.div>
                )}
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-ink text-white font-bold rounded-2xl hover:bg-navy-brand transition-all flex items-center justify-center gap-2 shadow-xl shadow-ink/10 active:scale-[0.98]"
              >
                Unlock Portal <ArrowRight size={18} />
              </button>
            </form>

            <div className="pt-6 border-t border-slate-100 text-center">
              <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">
                Authorized Personnel Only
              </p>
            </div>
          </div>
        </div>
        
        <p className="text-center mt-8 text-white/20 text-[10px] font-bold uppercase tracking-widest">
          SOAL Seller Portal · Security Layer v2.0
        </p>
      </motion.div>
    </div>
  );
}
