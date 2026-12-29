
import api from './api';

export const getMyProfile = async () => {
  const response = await api.get('/customers/profile');
  return response.data.customer;
};

export const updateMyProfile = async (data: {
  firstName: string;
  lastName: string;
  province: string;
  city: string;
}) => {
  const response = await api.put('/customers/profile', data);
  return response.data;
};

export const changePassword = async (
  currentPassword: string,
  newPassword: string
) => {
  const response = await api.put('/customers/change-password', {
    currentPassword,
    newPassword,
  });

  return response.data;
};
