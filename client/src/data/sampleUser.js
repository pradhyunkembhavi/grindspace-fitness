// Clearly identified sample preview data for Phase 4B UI development.
// Will be replaced by live backend API responses in Phases 5-6.

export const SAMPLE_USER = {
  fullName: 'Arjun Mehta',
  initials: 'AM',
  email: 'arjun@grindspace.example',
  phone: '+91 98201 00000',
};

export const SAMPLE_MEMBERSHIPS = {
  ACTIVE: {
    planId: 'half-yearly',
    planName: 'Half Yearly',
    durationLabel: '6 Months',
    formattedPrice: '₹9,000',
    startDate: '01 Nov 2026',
    expiryDate: '30 Apr 2027',
    remainingDays: 126,
    progressPercent: 70,
    status: 'ACTIVE',
    description: 'All-zone floor access, 2 personal training check-ins, and priority locker.',
  },
  SCHEDULED: {
    planId: 'half-yearly',
    planName: 'Half Yearly',
    durationLabel: '6 Months',
    formattedPrice: '₹9,000',
    startDate: '01 May 2027',
    expiryDate: '31 Oct 2027',
    remainingDays: 184,
    progressPercent: 100,
    status: 'SCHEDULED',
    description: 'Scheduled to activate automatically after your current active membership expires.',
  },
  EXPIRED: {
    planId: 'half-yearly',
    planName: 'Half Yearly',
    durationLabel: '6 Months',
    formattedPrice: '₹9,000',
    startDate: '01 May 2026',
    expiryDate: '31 Oct 2026',
    remainingDays: 0,
    progressPercent: 0,
    status: 'EXPIRED',
    description: 'This membership period has ended. Renew to restore floor access.',
  },
};

export const SAMPLE_PAYMENTS = [
  {
    id: 'pay_Rzp94K28mX1',
    plan: 'Half Yearly (6 Months)',
    amount: '₹9,000',
    date: '01 Nov 2026',
    status: 'SUCCESS',
  },
  {
    id: 'pay_Rzp71Q04bK9',
    plan: 'Quarterly (3 Months)',
    amount: '₹5,000',
    date: '01 Aug 2026',
    status: 'SUCCESS',
  },
  {
    id: 'pay_Rzp52M89zP3',
    plan: 'Monthly (1 Month)',
    amount: '₹2,000',
    date: '01 Jul 2026',
    status: 'FAILED',
  },
];
