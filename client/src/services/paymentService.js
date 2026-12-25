import api from './api';

export const createOrderRequest = async (planSlug) => {
  const { data } = await api.post('/payments/create-order', { planSlug });
  return data;
};

export const verifyPaymentRequest = async (payload) => {
  const { data } = await api.post('/payments/verify', payload);
  return data;
};

export const getPaymentStatusRequest = async (orderId) => {
  const { data } = await api.get(`/payments/status/${orderId}`);
  return data.payment;
};
