import API from './api';

export const requestReset = async (email) => {
  const { data } = await API.post('/auth/forgot-password', { email });
  return data;
};

export const resetPassword = async (token, password) => {
  const { data } = await API.post('/auth/reset-password', { token, password });
  return data;
};
