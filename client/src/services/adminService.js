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

export const getAdminPlansRequest = async () => {
  const { data } = await api.get('/admin/plans');
  return data.plans || [];
};

export const updateAdminPlanRequest = async (planId, payload) => {
  const { data } = await api.patch(`/admin/plans/${planId}`, payload);
  return data;
};

export const getAdminActivityLogsRequest = async (params = {}) => {
  const { data } = await api.get('/admin/activity-logs', { params });
  return data;
};

export const downloadAdminCsvRequest = async (type) => {
  const response = await api.get(`/admin/export/${type}`, {
    responseType: 'blob',
  });
  const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8;' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `grindspace-${type}.csv`);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};
