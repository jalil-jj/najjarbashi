
import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';

import {
  getWalletBalance,
  getWalletTransactions,
} from '../services/walletService';

import styles from './wallet.styles';

type Transaction = {
  _id: string;
  type: 'CHARGE' | 'AD_FEE' | 'REFUND';
  amount: number;
  description?: string;
  status: 'SUCCESS' | 'FAILED';
  createdAt: string;
};

export default function WalletScreen() {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [freeAdsRemaining, setFreeAdsRemaining] = useState(3);
  const [freeAdsLimit, setFreeAdsLimit] = useState(3);

  const loadWallet = async () => {
    try {
      const [balanceData, transactionData] = await Promise.all([
        getWalletBalance(),
        getWalletTransactions(),
      ]);

      setBalance(balanceData.balance ?? 0);
      setFreeAdsRemaining(balanceData.freeAdsRemaining ?? 3);
      setFreeAdsLimit(balanceData.freeAdsLimit ?? 3);
      setTransactions(transactionData.transactions ?? []);
    } catch (error) {
      console.log('WALLET ERROR:', error);
      Alert.alert('خطا', 'دریافت اطلاعات کیف پول انجام نشد.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadWallet();
    }, [])
  );

  const handleRefresh = () => {
    setRefreshing(true);
    loadWallet();
  };

  const formatPrice = (amount: number) =>
    new Intl.NumberFormat('fa-IR').format(amount) + ' تومان';

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('fa-IR');

  const getTransactionTitle = (type: string) => {
    switch (type) {
      case 'CHARGE':
        return 'شارژ کیف پول';
      case 'AD_FEE':
        return 'هزینه ثبت آگهی';
      case 'REFUND':
        return 'بازگشت وجه';
      default:
        return 'تراکنش';
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'CHARGE':
        return '⬇️';
      case 'AD_FEE':
        return '📤';
      case 'REFUND':
        return '↩️';
      default:
        return '💳';
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#245B45" />
        <Text style={styles.loadingText}>در حال دریافت اطلاعات کیف پول...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
        />
      }
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backButton}>→</Text>
        </Pressable>
        <Text style={styles.pageTitle}>کیف پول من</Text>
        <View style={styles.headerSpace} />
      </View>

      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>موجودی کیف پول</Text>

        <Text style={styles.balanceAmount}>
          {formatPrice(balance)}
        </Text>

        <Pressable
          style={styles.chargeButton}
          onPress={() =>
            Alert.alert(
              'شارژ کیف پول',
              'اتصال به درگاه پرداخت در مرحله بعدی فعال می‌شود.'
            )
          }
        >
          <Text style={styles.chargeButtonText}>＋ شارژ کیف پول</Text>
        </Pressable>
      </View>


<View style={styles.freeAdsCard}>
  <Text style={styles.freeAdsTitle}>
    آگهی‌های رایگان شما
  </Text>

  <Text style={styles.freeAdsCount}>
    {freeAdsRemaining} از {freeAdsLimit}
  </Text>

  <Text style={styles.freeAdsDescription}>
    {freeAdsRemaining > 0
      ? `شما هنوز ${freeAdsRemaining} آگهی رایگان دارید.`
      : 'سهمیه آگهی رایگان شما به پایان رسیده است.'}
  </Text>
</View>


      <View style={styles.historyHeader}>
        <Text style={styles.historyTitle}>تاریخچه تراکنش‌ها</Text>
        <Text style={styles.historyCount}>
          {transactions.length} تراکنش
        </Text>
      </View>

      {transactions.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>💳</Text>
          <Text style={styles.emptyTitle}>هنوز تراکنشی ندارید</Text>
          <Text style={styles.emptyDescription}>
            تراکنش‌های کیف پول شما در این قسمت نمایش داده می‌شوند.
          </Text>
        </View>
      ) : (
        transactions.map(item => (
          <View key={item._id} style={styles.transactionCard}>
            <View style={styles.transactionRight}>
              <View style={styles.transactionIcon}>
                <Text>{getTransactionIcon(item.type)}</Text>
              </View>

              <View style={styles.transactionInfo}>
                <Text style={styles.transactionTitle}>
                  {getTransactionTitle(item.type)}
                </Text>

                <Text style={styles.transactionDescription}>
                  {item.description || formatDate(item.createdAt)}
                </Text>
              </View>
            </View>

            <View style={styles.transactionLeft}>
              <Text
                style={[
                  styles.transactionAmount,
                  item.type === 'CHARGE' || item.type === 'REFUND'
                    ? styles.incomeAmount
                    : styles.expenseAmount,
                ]}
              >
                {item.type === 'CHARGE' || item.type === 'REFUND'
                  ? '+'
                  : '-'}
                {formatPrice(item.amount)}
              </Text>

              <Text style={styles.transactionDate}>
                {formatDate(item.createdAt)}
              </Text>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}
