import api from './api';

export const testConnection = async () => {
  console.log('TEST CONNECTION FUNCTION STARTED');

  try {
    const response = await api.get('/health');

    console.log('Backend Connected:', response.data);
    return true;
  } catch (error) {
    console.log('Backend Connection Failed:', error);
    return false;
  }
};