import axios from 'axios';
import { retrieveLaunchParams } from '@tma.js/sdk';

const api = axios.create({
  baseURL: '/backend',
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  try {
    const { initDataRaw } = retrieveLaunchParams();
    if (initDataRaw) {
      config.headers.Authorization = `tma ${initDataRaw}`;
    }
  } catch (e) {
    console.warn('No init data found');
  }
  return config;
});

export default api;
