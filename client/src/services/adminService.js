import api from './api';

export const getAdminDashboardRequest = async () => {
  const { data } = await api.get('/admin/dashboard');
  return data;
};

export const getAdminUsersRequest = async (params = {}) => {
  const { data } = await api.get('/admin/users', { params });
  return data;
};

export const getAdminMembershipsRequest = async (params = {}) => {
  const { data } = await api.get('/admin/memberships', { params });
  return data;
};

export const getAdminPaymentsRequest = async (params = {}) => {
  const { data } = await api.get('/admin/payments', { params });
  return data;
};

export const updateAdminUserStatusRequest = async (userId, accountStatus) => {
  const { data } = await api.patch(`/admin/users/${userId}/status`, {
    accountStatus,
  });
  return data;
};
