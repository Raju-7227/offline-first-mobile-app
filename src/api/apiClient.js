import axios from 'axios';
import { getToken, removeToken } from '../utils/authHelper';
import { resetToAuth } from '../services/navigationService';

const BASE_URL = 'https://sandbox-job-app.bosselt.com';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// 👉 Request interceptor (attach token)
apiClient.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) {
    config.headers.authorization = token;
  }
  console.log('API REQUEST URL:', config.url);
  console.log('REQUEST DATA:', JSON.stringify(config.data, null, 2));
  return config;
});


let isRedirecting = false;

apiClient.interceptors.response.use(
  (response) => {
    console.log('✅ API Response:', {
      url: response?.config?.url,
      method: response?.config?.method,
      status: response?.status,
      data: response?.data,
    });

    return response;
  },

  async (error) => {
    if (!error.response) {
      console.log('Network error');
      return Promise.reject(error);
    }

    if (error.response.status === 401) {
      if (!isRedirecting) {
        isRedirecting = true;

        await removeToken();

        try {
          resetToAuth();
        } catch (e) {
          console.log('Navigation not ready');
        }
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;