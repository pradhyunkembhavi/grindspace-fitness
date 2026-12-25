// Clearly identified sample preview data for Phase 4C Admin Dashboard UI.
// Will be replaced by live MongoDB aggregations & admin APIs in Phase 5.

export const SAMPLE_ADMIN_KPIS = [
  {
    label: 'Total Registered Users',
    value: '1,284',
    subtext: '+6.4% sample trend',
    valueClass: 'text-on-surface',
    subtextClass: 'text-primary',
    highlight: false,
  },
  {
    label: 'Active Memberships',
    value: '842',
    subtext: '65.6% of users',
    valueClass: 'text-success',
    subtextClass: 'text-on-surface-variant',
    highlight: false,
  },
  {
    label: 'Scheduled Memberships',
    value: '94',
    subtext: 'Upcoming renewals',
    valueClass: 'text-warning',
    subtextClass: 'text-on-surface-variant',
    highlight: false,
  },
  {
    label: 'Expired Memberships',
    value: '178',
    subtext: 'Eligible for renewal',
    valueClass: 'text-on-error-container',
    subtextClass: 'text-on-surface-variant',
    highlight: false,
  },
  {
    label: 'Successful Payments',
    value: '1,492',
    subtext: '98.2% Razorpay rate',
    valueClass: 'text-on-surface',
    subtextClass: 'text-on-surface-variant',
    highlight: true,
  },
];

export const SAMPLE_MONTHLY_REVENUE = [
  { month: 'JUN', height: 85, y: 95, fill: '#292929', active: false },
  { month: 'JUL', height: 100, y: 80, fill: '#292929', active: false },
  { month: 'AUG', height: 115, y: 65, fill: '#404040', active: false },
  { month: 'SEP', height: 108, y: 72, fill: '#404040', active: false },
  { month: 'OCT', height: 135, y: 45, fill: '#A6D700', active: false },
  { month: 'NOV', height: 144, y: 36, fill: '#BEF500', active: false },
  { month: 'DEC', height: 158, y: 22, fill: '#C6FF00', active: true },
];

export const SAMPLE_PLAN_DISTRIBUTION = [
  { label: 'Half Yearly (₹9,000)', percent: 38, barClass: 'bg-primary', textClass: 'text-primary' },
  { label: 'Yearly (₹12,000)', percent: 29, barClass: 'bg-success', textClass: 'text-on-surface' },
  { label: 'Quarterly (₹5,000)', percent: 21, barClass: 'bg-warning', textClass: 'text-on-surface' },
  { label: 'Monthly (₹2,000)', percent: 12, barClass: 'bg-on-surface-variant', textClass: 'text-on-surface' },
];

export const SAMPLE_ADMIN_USERS = [
  {
    id: 'usr_01',
    fullName: 'Arjun Mehta',
    email: 'arjun@grindspace.example',
    phone: '+91 98201 00001',
    registeredAt: '01 Nov 2026',
    membershipStatus: 'ACTIVE',
    accountStatus: 'ACTIVE',
    plan: 'Half Yearly (6 Months)',
  },
  {
    id: 'usr_02',
    fullName: 'Neha Sharma',
    email: 'neha.s@grindspace.example',
    phone: '+91 98201 00002',
    registeredAt: '14 Oct 2026',
    membershipStatus: 'ACTIVE',
    accountStatus: 'ACTIVE',
    plan: 'Yearly (12 Months)',
  },
  {
    id: 'usr_03',
    fullName: 'Rohan Deshmukh',
    email: 'rohan.d@grindspace.example',
    phone: '+91 98201 00003',
    registeredAt: '22 Dec 2026',
    membershipStatus: 'SCHEDULED',
    accountStatus: 'ACTIVE',
    plan: 'Quarterly (3 Months)',
  },
  {
    id: 'usr_04',
    fullName: 'Kavya Nair',
    email: 'kavya.n@grindspace.example',
    phone: '+91 98201 00004',
    registeredAt: '05 Jun 2026',
    membershipStatus: 'EXPIRED',
    accountStatus: 'SUSPENDED',
    plan: 'Monthly (1 Month)',
  },
];

export const SAMPLE_ADMIN_MEMBERSHIPS = [
  {
    id: 'mem_01',
    customer: 'Arjun Mehta',
    planName: 'Half Yearly',
    duration: '6 Months',
    price: '₹9,000',
    startDate: '01 Nov 2026',
    expiryDate: '30 Apr 2027',
    status: 'ACTIVE',
  },
  {
    id: 'mem_02',
    customer: 'Neha Sharma',
    planName: 'Yearly',
    duration: '12 Months',
    price: '₹12,000',
    startDate: '14 Oct 2026',
    expiryDate: '13 Oct 2027',
    status: 'ACTIVE',
  },
  {
    id: 'mem_03',
    customer: 'Rohan Deshmukh',
    planName: 'Quarterly',
    duration: '3 Months',
    price: '₹5,000',
    startDate: '01 Jan 2027',
    expiryDate: '31 Mar 2027',
    status: 'SCHEDULED',
  },
  {
    id: 'mem_04',
    customer: 'Kavya Nair',
    planName: 'Monthly',
    duration: '1 Month',
    price: '₹2,000',
    startDate: '05 Jun 2026',
    expiryDate: '04 Jul 2026',
    status: 'EXPIRED',
  },
];

export const SAMPLE_ADMIN_PAYMENTS = [
  {
    id: 'pay_Rzp94K28mX1',
    customer: 'Arjun Mehta',
    plan: 'Half Yearly (6 Months)',
    amount: '₹9,000',
    date: '01 Nov 2026',
    status: 'SUCCESS',
  },
  {
    id: 'pay_Rzp88L12aT4',
    customer: 'Neha Sharma',
    plan: 'Yearly (12 Months)',
    amount: '₹12,000',
    date: '14 Oct 2026',
    status: 'SUCCESS',
  },
  {
    id: 'pay_Rzp63N41cW8',
    customer: 'Rohan Deshmukh',
    plan: 'Quarterly (3 Months)',
    amount: '₹5,000',
    date: '22 Dec 2026',
    status: 'SUCCESS',
  },
  {
    id: 'pay_Rzp52M89zP3',
    customer: 'Kavya Nair',
    plan: 'Monthly (1 Month)',
    amount: '₹2,000',
    date: '05 Jun 2026',
    status: 'FAILED',
  },
];
