import apiClient from './apiClient';


export const registerUser = async (data) => {
  return apiClient.post('/api/v1/auth/register', data);
};

export const loginUser = async (data) => {
  return apiClient.post('/api/v1/auth/login', data);
};

export const getMyProfile = () =>
  apiClient.get('/api/v1/auth/myProfile');