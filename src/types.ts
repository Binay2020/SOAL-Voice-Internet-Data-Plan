/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PlanType = 'nbn' | 'voice' | 'data';
export type OrderStatus = 'pending' | 'provisioning' | 'active' | 'completed' | 'cancelled';

export interface Plan {
  id: string;
  type: PlanType;
  name: string;
  desc: string;
  price: number;
  wholesale: number;
  setup: number;
  contract: string;
  active: boolean;
  featured: boolean;
  
  // NBN specific
  dl?: string;
  ul?: string;
  dataNbn?: string;
  nbnTech?: string;
  
  // Voice specific
  calls?: string;
  sms?: string;
  dataVoice?: string;
  intl?: string;
  
  // Data specific
  dataOnly?: string;
  network?: string;
  speeds?: string;
  
  // Features
  feat1?: string;
  feat2?: string;
  feat3?: string;
}

export interface Order {
  id: string;
  ref: string;
  planId: string;
  planName: string;
  planType: PlanType;
  price: number;
  setup: number;
  wholesale: number;
  routerAddon?: boolean;
  routerFee?: number;
  
  // Address
  unit?: string;
  streetNo: string;
  street: string;
  suburb: string;
  state: string;
  postcode: string;
  
  // Customer
  fname: string;
  lname: string;
  email: string;
  phone: string;
  dob: string;
  idType: string;
  idNum: string;
  idState: string;
  notes?: string;
  
  status: OrderStatus;
  source: 'admin' | 'customer';
  created: string;
}

export interface User {
  id: string;
  name: string;
  role: string;
  password: string;
  initials: string;
}

export interface CustomerAccount {
  id: string;
  fname: string;
  lname: string;
  email: string;
  password: string;
  created: string;
}

export interface Settings {
  bizName: string;
  email: string;
  phone: string;
  abn: string;
  nbnMargin: number;
  mobMargin: number;
}

export interface CoverageRange {
  from: number;
  to: number;
  techs: string[];
  note: string;
}
