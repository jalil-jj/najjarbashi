
import api from './api';

// دریافت آگهی‌های در انتظار تأیید
export const getPendingAds = async () => {
  const response = await api.get('/admin/ads/pending');
  return response.data;
};

// تأیید آگهی
export const approveAd = async (id: string) => {
  const response = await api.patch(`/admin/ads/${id}/approve`);
  return response.data;
};

// رد آگهی
export const rejectAd = async (
  id: string,
  rejectionReason: string
) => {
  const response = await api.patch(`/admin/ads/${id}/reject`, {
    rejectionReason,
  });

  return response.data;
};

// دریافت تمام آگهی‌ها با فیلتر وضعیت
export const getAllAds = async (status?: string) => {
  const response = await api.get('/admin/ads', {
    params: status ? { status } : {},
  });

  return response.data;
};

// حذف آگهی توسط ادمین
export const deleteAdByAdmin = async (id: string) => {
  const response = await api.delete(`/admin/ads/${id}`);
  return response.data;
};

export const changeAdStatus = async (
  id: string,
  status: 'ACTIVE' | 'INACTIVE'
) => {
  const response = await api.patch(`/admin/ads/${id}/status`, {
    status,
  });

  return response.data;
};

// دریافت تمام کاربران
export const getAllCustomers = async () => {
  const response = await api.get('/admin/customers');
  return response.data;
};

// دریافت جزئیات یک کاربر
export const getCustomerDetails = async (id: string) => {
  const response = await api.get(`/admin/customers/${id}`);
  return response.data;
};

// دریافت آگهی‌های یک کاربر
export const getCustomerAds = async (id: string) => {
  const response = await api.get(`/admin/customers/${id}/ads`);
  return response.data;
};