import React, { useState } from 'react';
import { useData } from './hooks/useData';
import AdminPortal from './components/AdminPortal';
import CustomerPortal from './components/CustomerPortal';
import AdminLogin from './components/admin/AdminLogin';
import { User, CustomerAccount } from './types';

export default function App() {
  const [view, setView] = useState<'customer' | 'admin'>('customer');
  const [authenticatedUser, setAuthenticatedUser] = useState<User | null>(null);
  const [authenticatedCustomer, setAuthenticatedCustomer] = useState<CustomerAccount | null>(null);
  const [loginError, setLoginError] = useState('');
  const data = useData();

  const handleAdminLogin = (user: User, password: string) => {
    if (password === user.password) {
      setAuthenticatedUser(user);
      setLoginError('');
    } else {
      setLoginError('Invalid access password. Please try again.');
    }
  };

  const handleAdminLogout = () => {
    setAuthenticatedUser(null);
    setView('customer');
  };

  const handleCustomerLogin = (customer: CustomerAccount) => {
    setAuthenticatedCustomer(customer);
  };

  const handleCustomerLogout = () => {
    setAuthenticatedCustomer(null);
  };

  return (
    <div className="min-h-screen">
      {/* View Switcher (Hidden in production, useful for demo) */}
      <div className="fixed bottom-4 left-4 z-[9999] flex gap-2">
        <button 
          onClick={() => setView('customer')}
          className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${view === 'customer' ? 'bg-teal-brand text-ink shadow-lg' : 'bg-ink text-white/50 hover:text-white'}`}
        >
          Customer View
        </button>
        <button 
          onClick={() => setView('admin')}
          className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${view === 'admin' ? 'bg-teal-brand text-ink shadow-lg' : 'bg-ink text-white/50 hover:text-white'}`}
        >
          Admin Portal
        </button>
      </div>

      {view === 'customer' ? (
        <CustomerPortal 
          data={data} 
          currentUser={authenticatedCustomer}
          onLogin={handleCustomerLogin}
          onLogout={handleCustomerLogout}
        />
      ) : (
        !authenticatedUser ? (
          <AdminLogin users={data.users} onLogin={handleAdminLogin} error={loginError} />
        ) : (
          <AdminPortal data={{ ...data, currentUser: authenticatedUser, onLogout: handleAdminLogout }} />
        )
      )}
    </div>
  );
}
