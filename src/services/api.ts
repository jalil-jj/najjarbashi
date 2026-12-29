
import axios from 'axios';
import { getToken } from './tokenService';

const api = axios.create({
  baseURL: 'https://api.najjarbashi.ir/api/v1',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT automatically
api.interceptors.request.use(async request => {
  const token = await getToken();

  if (token) {
    request.headers.Authorization = `Bearer ${token}`;
  }

  console.log(
    'REQUEST URL:',
    `${request.baseURL ?? ''}${request.url ?? ''}`
  );


  return request;
});

// Response interceptor
api.interceptors.response.use(
  response => {
    console.log('SERVER RESPONSE:', response.data);
    return response;
  },
  error => {
    console.log('AXIOS ERROR:', error.message);
  
    console.log(
      'FAILED URL:',
      `${error.config?.baseURL ?? ''}${error.config?.url ?? ''}`
    );
  
    console.log('STATUS:', error.response?.status);
    console.log('ERROR RESPONSE:', error.response?.data);
  
    return Promise.reject(error);
  }
);

export default api;
