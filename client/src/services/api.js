import axios from 'axios';
import { createMockClient } from './mock.js';

export function api(token) {
  const useMock = typeof window !== 'undefined' && localStorage.getItem('mock') === 'true';
  if (useMock) {
    return createMockClient();
  }
  const instance = axios.create({ baseURL: '/api' });
  if (token) instance.interceptors.request.use((config) => ({ ...config, headers: { ...config.headers, Authorization: `Bearer ${token}` } }));
  return instance;
}


