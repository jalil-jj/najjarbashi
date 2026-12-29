
import api from './api';

// اطلاعات پایه آگهی
export interface CreateAdData {
  category: string;
  condition: string;
  [key: string]: any;
}

// ثبت آگهی جدید
export const createAd = async (formData: FormData) => {
  const response = await api.post('/ads', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

// دریافت جدیدترین آگهی‌ها
export const getLatestAds = async (limit = 8) => {
  const response = await api.get('/ads/latest', {
    params: { limit },
  });

  return response.data;
};

// دریافت جزئیات یک آگهی با شناسه
export const getAdById = async (id: string) => {
  const response = await api.get(`/ads/${id}`);
  return response.data;
};

// دریافت آگهی‌های کاربر واردشده
export const getMyAds = async () => {
  const response = await api.get('/ads/my');
  return response.data;
};

// حذف آگهی
export const deleteAd = async (id: string) => {
  const response = await api.delete(`/ads/${id}`);
  return response.data;
};

// ویرایش آگهی و ارسال مجدد برای تأیید
export const updateAd = async (id: string, data: any) => {
  const response = await api.put(`/ads/${id}`, data);
  return response.data;
};

export const getMyAdById = async (id: string) => {
  const response = await api.get(`/ads/my/${id}`);
  return response.data;
};