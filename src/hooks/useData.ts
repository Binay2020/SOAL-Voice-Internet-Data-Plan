import { useState, useEffect } from 'react';
import { Plan, Order, Settings, User, CustomerAccount } from '../types';
import { DEFAULT_PLANS, DEFAULT_USERS } from '../constants';

export function useData() {
  const [plans, setPlans] = useState<Plan[]>(() => {
    const saved = localStorage.getItem('crm_plans');
    return saved ? JSON.parse(saved) : DEFAULT_PLANS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('crm_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('crm_users');
    return saved ? JSON.parse(saved) : DEFAULT_USERS;
  });

  const [customers, setCustomers] = useState<CustomerAccount[]>(() => {
    const saved = localStorage.getItem('crm_customers');
    return saved ? JSON.parse(saved) : [];
  });

  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('crm_settings');
    return saved ? JSON.parse(saved) : {
      bizName: 'SOAL Voice & Data',
      email: 'support@soal.com.au',
      phone: '1300 000 000',
      abn: '00 000 000 000',
      nbnMargin: 20,
      mobMargin: 20
    };
  });

  useEffect(() => {
    localStorage.setItem('crm_plans', JSON.stringify(plans));
  }, [plans]);

  useEffect(() => {
    localStorage.setItem('crm_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('crm_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('crm_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('crm_settings', JSON.stringify(settings));
  }, [settings]);

  const addOrder = (order: Order) => {
    setOrders(prev => [...prev, order]);
  };

  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  const deleteOrder = (id: string) => {
    setOrders(prev => prev.filter(o => o.id !== id));
  };

  const updatePlan = (plan: Plan) => {
    setPlans(prev => {
      const exists = prev.find(p => p.id === plan.id);
      if (exists) {
        return prev.map(p => p.id === plan.id ? plan : p);
      }
      return [...prev, plan];
    });
  };

  const deletePlan = (id: string) => {
    setPlans(prev => prev.filter(p => p.id !== id));
  };

  const updateUserPassword = (userId: string, newPassword: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, password: newPassword } : u));
  };

  const addCustomer = (customer: CustomerAccount) => {
    setCustomers(prev => {
      const exists = prev.find(c => c.email === customer.email);
      if (exists) return prev;
      return [...prev, customer];
    });
  };

  return {
    plans,
    orders,
    users,
    customers,
    settings,
    setSettings,
    addOrder,
    updateOrderStatus,
    deleteOrder,
    updatePlan,
    deletePlan,
    updateUserPassword,
    addCustomer,
    setPlans,
    setOrders,
    setUsers,
    setCustomers
  };
}
