import React, { useState } from 'react';
import { Settings as SettingsIcon, ShieldCheck, Key } from 'lucide-react';
import { Settings, Plan, User } from '../../types';
import { DEFAULT_PLANS } from '../../constants';

interface SettingsViewProps {
  settings: Settings;
  setSettings: (s: Settings) => void;
  setOrders: (o: any[]) => void;
  setPlans: (p: Plan[]) => void;
  currentUser: User;
  updateUserPassword: (userId: string, newPassword: string) => void;
}

export default function SettingsView({ settings, setSettings, setOrders, setPlans, currentUser, updateUserPassword }: SettingsViewProps) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMessage, setPasswordMessage] = useState({ text: '', type: '' });

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword) {
      setPasswordMessage({ text: 'Password cannot be empty', type: 'error' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordMessage({ text: 'Passwords do not match', type: 'error' });
      return;
    }
    updateUserPassword(currentUser.id, newPassword);
    setPasswordMessage({ text: 'Password updated successfully!', type: 'success' });
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setPasswordMessage({ text: '', type: '' }), 3000);
  };

  return (
    <div className="max-w-3xl space-y-8 pb-20">
      {/* Profile & Security */}
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-teal-brand/10 rounded-2xl flex items-center justify-center text-teal-brand">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-ink tracking-tight">Security & Profile</h3>
            <p className="text-xs text-slate-400 font-medium">Manage your account access</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Account Info</h4>
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="w-12 h-12 bg-ink rounded-xl flex items-center justify-center text-white font-bold text-lg">
                {currentUser.initials}
              </div>
              <div>
                <p className="text-sm font-bold text-ink">{currentUser.name}</p>
                <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{currentUser.role}</p>
              </div>
            </div>
          </div>

          <form onSubmit={handlePasswordChange} className="space-y-6">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Change Password</h4>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">New Password</label>
                <input 
                  type="password" 
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-teal-brand outline-none"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Confirm Password</label>
                <input 
                  type="password" 
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-teal-brand outline-none"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
              {passwordMessage.text && (
                <p className={`text-[10px] font-bold ${passwordMessage.type === 'success' ? 'text-teal-brand' : 'text-rose-500'}`}>
                  {passwordMessage.text}
                </p>
              )}
              <button 
                type="submit"
                className="w-full py-3 bg-ink text-white rounded-xl text-xs font-bold hover:bg-navy-brand transition-all flex items-center justify-center gap-2"
              >
                <Key size={14} /> Update Password
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-ink">
            <SettingsIcon size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-ink tracking-tight">Portal Settings</h3>
            <p className="text-xs text-slate-400 font-medium">Configure your reseller business details</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Business Info</h4>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Business Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-teal-brand outline-none"
                  value={settings.bizName}
                  onChange={(e) => setSettings({ ...settings, bizName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Contact Email</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-teal-brand outline-none"
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Default Margins</h4>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">NBN Margin (%)</label>
                <input 
                  type="number" 
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-teal-brand outline-none"
                  value={settings.nbnMargin}
                  onChange={(e) => setSettings({ ...settings, nbnMargin: parseFloat(e.target.value) })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Mobile Margin (%)</label>
                <input 
                  type="number" 
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-teal-brand outline-none"
                  value={settings.mobMargin}
                  onChange={(e) => setSettings({ ...settings, mobMargin: parseFloat(e.target.value) })}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col gap-4">
          <h4 className="text-xs font-bold text-rose-500 uppercase tracking-widest">Danger Zone</h4>
          <div className="flex gap-3">
            <button 
              onClick={() => {
                if (confirm('Are you sure you want to clear all orders?')) setOrders([]);
              }}
              className="px-4 py-2 bg-rose-50 text-rose-600 text-xs font-bold rounded-xl border border-rose-100 hover:bg-rose-100 transition-all"
            >
              Clear All Orders
            </button>
            <button 
              onClick={() => {
                if (confirm('Reset catalog to defaults?')) setPlans([...DEFAULT_PLANS]);
              }}
              className="px-4 py-2 bg-slate-100 text-slate-600 text-xs font-bold rounded-xl border border-slate-200 hover:bg-slate-200 transition-all"
            >
              Reset Catalog
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
