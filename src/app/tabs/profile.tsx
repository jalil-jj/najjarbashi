
import React, { useCallback, useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  Pressable,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { useFocusEffect, router } from 'expo-router';

import { getMyProfile } from '../../services/profileService';
import { removeToken } from '../../services/tokenService';

import styles from './profile.styles';

const menuItems = [
  { icon: '👤', title: 'اطلاعات حساب کاربری' },
  { icon: '💰', title: 'کیف پول من' },
  { icon: '📦', title: 'آگهی‌های من' },
  { icon: '⚙️', title: 'تنظیمات' },
  { icon: '🎧', title: 'پشتیبانی' },
];

type AuthStatus = 'checking' | 'authenticated' | 'guest';

export default function ProfileScreen() {
  const [customer, setCustomer] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [authStatus, setAuthStatus] =
    useState<AuthStatus>('checking');

  // پیام ورود برای مهمان
  const showLoginAlert = useCallback(() => {
    Alert.alert(
      'ورود به حساب کاربری',
      'برای استفاده از امکانات پروفایل ابتدا باید وارد حساب کاربری شوید.',
      [
        {
          text: 'انصراف',
          style: 'cancel',
          onPress: () => {
            router.replace('/tabs' as any);
          },
        },
        {
          text: 'ورود',
          onPress: () => {
            router.replace('/login' as any);
          },
        },
      ],
      {
        cancelable: false,
      },
    );
  }, []);

  // بررسی ورود و دریافت اطلاعات حساب
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const fetchProfile = async () => {
        try {
          setAuthStatus('checking');
          setLoading(true);

          const data = await getMyProfile();

          if (!isActive) return;

          setCustomer(data);
          setAuthStatus('authenticated');
        } catch (error: any) {
          if (!isActive) return;

          setCustomer(null);
          setAuthStatus('guest');

          showLoginAlert();
        } finally {
          if (isActive) {
            setLoading(false);
          }
        }
      };

      fetchProfile();

      return () => {
        isActive = false;
      };
    }, [showLoginAlert]),
  );

  // خروج از حساب کاربری
  const handleLogout = () => {
    if (authStatus !== 'authenticated') return;

    Alert.alert(
      'خروج از حساب کاربری',
      'آیا مطمئنی می‌خواهی از حساب کاربری خارج شوی؟',
      [
        {
          text: 'انصراف',
          style: 'cancel',
        },
        {
          text: 'خروج',
          style: 'destructive',
          onPress: async () => {
            try {
              await removeToken();

              setCustomer(null);
              setAuthStatus('guest');

              router.replace('/login' as any);
            } catch (error) {
              console.log('LOGOUT ERROR:', error);

              Alert.alert(
                'خطا',
                'خروج از حساب کاربری انجام نشد.',
              );
            }
          },
        },
      ],
    );
  };

  // انتخاب گزینه‌های منو
  const handleMenuPress = (title: string) => {
    if (authStatus !== 'authenticated') return;

    switch (title) {
      case 'اطلاعات حساب کاربری':
        router.push('/account' as any);
        break;

      case 'کیف پول من':
        router.push('/wallet' as any);
        break;

      case 'آگهی‌های من':
        router.push('/tabs/my-ads' as any);
        break;

      case 'پشتیبانی':
        router.push('/support' as any);
        break;

      case 'تنظیمات':
        router.push('/settings' as any);
        break;
    }
  };

  // نمایش حالت بررسی حساب
  if (loading || authStatus === 'checking') {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator
          size="large"
          color="#245B45"
        />

        <Text style={styles.loadingText}>
          در حال بررسی حساب کاربری...
        </Text>
      </View>
    );
  }

  // محتوای پروفایل برای مهمان نمایش داده نمی‌شود
  if (authStatus !== 'authenticated') {
    return null;
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.pageTitle}>
        پروفایل کاربری
      </Text>

      {/* اطلاعات کاربر */}
      <View style={styles.userCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarIcon}>👤</Text>
        </View>

        <Text style={styles.userName}>
          {customer
            ? `${customer.firstName} ${customer.lastName}`
            : 'کاربر نجارباشی'}
        </Text>

        <Text style={styles.userPhone}>
          {customer?.phone || ''}
        </Text>
      </View>

      {/* منوی پروفایل */}
      <View style={styles.menu}>
        {menuItems.map((item, index) => (
          <Pressable
            key={index}
            style={styles.menuItem}
            onPress={() => handleMenuPress(item.title)}
          >
            <View style={styles.menuRight}>
              <Text style={styles.menuIcon}>
                {item.icon}
              </Text>

              <Text style={styles.menuText}>
                {item.title}
              </Text>
            </View>

            <Text style={styles.arrow}>‹</Text>
          </Pressable>
        ))}
      </View>

      {/* دکمه مدیریت برای مدیر */}
      {customer?.role === 'ADMIN' && (
        <Pressable
          style={styles.adminButton}
          onPress={() => router.push('/admin' as any)}
        >
          <Text style={styles.adminIcon}>🛡️</Text>

          <Text style={styles.adminText}>
            ورود به پنل مدیریت
          </Text>

          <Text style={styles.arrow}>‹</Text>
        </Pressable>
      )}

      {/* خروج از حساب */}
      <Pressable
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Text style={styles.logoutText}>
          خروج از حساب کاربری
        </Text>
      </Pressable>
    </ScrollView>
  );
}
