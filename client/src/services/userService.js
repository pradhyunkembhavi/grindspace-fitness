import api from './api';

export const getMyMembershipsRequest = async () => {
  const { data } = await api.get('/memberships/me');
  return data.memberships || [];
};

export const getMyPaymentsRequest = async () => {
  const { data } = await api.get('/payments/me');
  return data.payments || [];
};

export const updateProfileRequest = async (payload) => {
  const { data } = await api.put('/users/me', payload);
  return data;
};

export const changePasswordRequest = async (payload) => {
  const { data } = await api.put('/users/change-password', payload);
  return data;
};
