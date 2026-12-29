
import api from './api';

// دریافت موجودی کیف پول
export const getWalletBalance = async () => {
  const response = await api.get('/customers/wallet/balance');
  return response.data;
};

// دریافت تاریخچه تراکنش‌ها
export const getWalletTransactions = async () => {
  const response = await api.get('/customers/wallet/transactions');
  return response.data;
};
