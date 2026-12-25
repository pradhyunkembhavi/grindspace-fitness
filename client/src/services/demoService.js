import api from './api';

export const simulateDemoPaymentRequest = async ({ planSlug, outcome }) => {
  const { data } = await api.post('/demo/payments/simulate', {
    planSlug,
    outcome,
  });
  return data;
};

export const getDemoPaymentStatusRequest = async (orderId) => {
  const { data } = await api.get(`/demo/payments/status/${orderId}`);
  return data.demoPayment;
};

export const getMyDemoMembershipsRequest = async () => {
  const { data } = await api.get('/demo/memberships/me');
  return data.demoMemberships || [];
};

export const getMyDemoPaymentsRequest = async () => {
  const { data } = await api.get('/demo/payments/me');
  return data.demoPayments || [];
};
