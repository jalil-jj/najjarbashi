
import api from './api';

type SearchFilters = Record<string, string>;

export const searchAds = async (filters: SearchFilters) => {
  if (!filters.category) {
    throw new Error('دسته‌بندی محصول مشخص نشده است.');
  }

  const params: Record<string, string> = {};

  Object.entries(filters).forEach(([key, value]) => {
    if (typeof value === 'string' && value.trim() !== '') {
      params[key] = value.trim();
    }
  });

  const response = await api.get('/ads/search', {
    params,
  });

  return response.data;
};
