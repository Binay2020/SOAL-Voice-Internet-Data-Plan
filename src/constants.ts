import { Plan, CoverageRange, User } from './types';

export const DEFAULT_USERS: User[] = [
  { id: 'u1', name: 'Alexander Pegios', role: 'Head of Sales', password: 'Alexander@22', initials: 'AP' },
  { id: 'u2', name: 'Binay Mandal', role: 'Head of IT', password: 'Binay@22', initials: 'BM' },
  { id: 'u3', name: 'Fernando Aguero', role: 'CTO', password: 'Fernando@22', initials: 'FA' },
  { id: 'u4', name: 'George Pegios', role: 'Customer Relationship Manager', password: 'George@22', initials: 'GP' },
  { id: 'u5', name: 'Arsin Ibrahim', role: 'Founder/Director', password: 'Arsin@22', initials: 'AI' },
];

export const DEFAULT_PLANS: Plan[] = [
  // NBN
  { id: 'nbn1', type: 'nbn', name: 'NBN 25 Basic', desc: 'Ideal for light browsing and email', dl: '25 Mbps', ul: '5 Mbps', dataNbn: 'Unlimited', nbnTech: '', wholesale: 49, price: 69, setup: 0, contract: 'None', feat1: 'No data shaping', feat2: '24/7 support', feat3: '', featured: false, active: true },
  { id: 'nbn2', type: 'nbn', name: 'NBN 50 Standard', desc: 'Great for small families and streaming', dl: '50 Mbps', ul: '20 Mbps', dataNbn: 'Unlimited', nbnTech: '', wholesale: 59, price: 85, setup: 0, contract: 'None', feat1: 'Unlimited data', feat2: 'No lock-in contract', feat3: 'Free installation', featured: true, active: true },
  { id: 'nbn3', type: 'nbn', name: 'NBN 100 Fast', desc: 'For power users and large households', dl: '100 Mbps', ul: '20 Mbps', dataNbn: 'Unlimited', nbnTech: '', wholesale: 69, price: 99, setup: 0, contract: 'None', feat1: '100/20 Mbps speeds', feat2: 'No data shaping', feat3: '24/7 Aussie support', featured: false, active: true },
  { id: 'nbn4', type: 'nbn', name: 'NBN 250 Superfast', desc: 'Lightning fast for heavy users & remote work', dl: '250 Mbps', ul: '25 Mbps', dataNbn: 'Unlimited', nbnTech: 'FTTP', wholesale: 85, price: 120, setup: 0, contract: 'None', feat1: 'FTTP only', feat2: 'Ultra-fast speeds', feat3: 'Priority support', featured: false, active: true },
  // Voice
  { id: 'v1', type: 'voice', name: 'Basic Mobile', desc: 'Essential calling and texting', calls: 'Standard local & national', sms: '200 SMS/mo', dataVoice: '2GB', intl: 'None', wholesale: 15, price: 25, setup: 0, contract: 'None', feat1: '2GB data', feat2: 'Local & national calls', feat3: '', featured: false, active: true },
  { id: 'v2', type: 'voice', name: 'Everyday Mobile', desc: 'Unlimited talk, text + data', calls: 'Unlimited local & national', sms: 'Unlimited SMS', dataVoice: '15GB', intl: 'None', wholesale: 22, price: 39, setup: 0, contract: 'None', feat1: '15GB data', feat2: 'Unlimited calls & SMS', feat3: '4G network', featured: true, active: true },
  { id: 'v3', type: 'voice', name: 'Premium Mobile', desc: 'Maximum data for heavy users', calls: 'Unlimited local & national', sms: 'Unlimited SMS', dataVoice: '60GB', intl: '100 mins to 10 countries', wholesale: 30, price: 59, setup: 0, contract: 'None', feat1: '60GB data', feat2: 'International calls included', feat3: '5G ready', featured: false, active: true },
  // Data
  { id: 'd1', type: 'data', name: '10GB Data SIM', desc: 'Casual data users and backup SIMs', dataOnly: '10GB', network: 'Optus', speeds: '4G, up to 50Mbps', wholesale: 12, price: 20, setup: 0, contract: 'None', feat1: '4G speeds', feat2: 'No lock-in', feat3: '', featured: false, active: true },
  { id: 'd2', type: 'data', name: '50GB Data SIM', desc: 'Tablets, hotspots and laptops', dataOnly: '50GB', network: 'Telstra', speeds: '4G/5G, up to 100Mbps', wholesale: 25, price: 45, setup: 0, contract: 'None', feat1: 'Telstra network', feat2: '5G capable', feat3: 'Data rollover', featured: true, active: true },
  { id: 'd3', type: 'data', name: 'Unlimited Data SIM', desc: 'Heavy data users, always connected', dataOnly: 'Unlimited', network: 'Telstra', speeds: '4G/5G', wholesale: 40, price: 69, setup: 0, contract: 'None', feat1: 'Unlimited data', feat2: 'Telstra 5G network', feat3: 'Speed boost available', featured: false, active: true },
];

export const NBN_TECH_BY_POSTCODE: { ranges: CoverageRange[] } = {
  ranges: [
    { from: 2000, to: 2999, techs: ['FTTP', 'HFC', 'FTTC'], note: 'Sydney metro — most areas serviceable' },
    { from: 3000, to: 3999, techs: ['FTTP', 'HFC', 'FTTN'], note: 'Melbourne metro — most areas serviceable' },
    { from: 4000, to: 4999, techs: ['FTTP', 'FTTN', 'Fixed Wireless'], note: 'Brisbane metro + QLD regions' },
    { from: 5000, to: 5999, techs: ['FTTP', 'FTTN', 'HFC'], note: 'Adelaide metro' },
    { from: 6000, to: 6999, techs: ['FTTP', 'HFC', 'FTTN'], note: 'Perth metro' },
    { from: 7000, to: 7999, techs: ['FTTN', 'FTTB', 'Fixed Wireless'], note: 'Hobart and Tasmania' },
    { from: 800, to: 899, techs: ['FTTN', 'Fixed Wireless', 'Satellite'], note: 'Darwin and NT — limited coverage in regional areas' },
    { from: 200, to: 299, techs: ['FTTP', 'FTTN'], note: 'ACT — most areas well served' },
  ]
};
