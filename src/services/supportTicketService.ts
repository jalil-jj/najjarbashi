
import api from './api';

// ثبت تیکت جدید
export const createSupportTicket = async (data: {
  title: string;
  category: string;
  description: string;
}) => {
  const response = await api.post('/support-tickets', data);
  return response.data;
};

// دریافت تیکت‌های کاربر
export const getMyTickets = async () => {
  const response = await api.get('/support-tickets/my');
  return response.data;
};

// دریافت جزئیات تیکت
export const getSupportTicketById = async (id: string) => {
  const response = await api.get(`/support-tickets/${id}`);
  return response.data;
};

// ارسال پیام در تیکت
export const sendSupportTicketMessage = async (
  id: string,
  message: string
) => {
  const response = await api.post(
    `/support-tickets/${id}/messages`,
    { message }
  );

  return response.data;
};

// دریافت تمام تیکت‌ها برای ادمین
export const getAllSupportTickets = async () => {
    const response = await api.get('/support-tickets/admin/all');
    return response.data;
  };
