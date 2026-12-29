
import React, { useCallback, useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  Pressable,
  Image,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from 'react-native';

import { useFocusEffect, router } from 'expo-router';

import { getMyAds, deleteAd } from '../../services/adService';
import { getMyProfile } from '../../services/profileService';

import styles from './my-ads.styles';

const ARVAN_BASE_URL =
  'https://mdf-market-images.s3.ir-central1.arvanstorage.ir/';

type Ad = {
  _id: string;
  category: string;
  condition: string;
  brand?: string;
  color?: {
    code?: string;
    name?: string;
  };
  material?: string;
  design?: string;
  thickness?: number | string;
  length?: number | string;
  width?: number | string;
  quantity?: number | string;
  price?: number | string;
  city?: string;
  province?: string;
  images?: string[];
  status: string;
  rejectionReason?: string | null;
  createdAt?: string;
};

type AuthStatus = 'checking' | 'authenticated' | 'guest';

const STATUS_LABELS: Record<string, string> = {
  PENDING: 'در انتظار تأیید',
  ACTIVE: 'فعال',
  REJECTED: 'رد شده',
  SOLD: 'فروخته شده',
  INACTIVE: 'غیرفعال',
};

const CATEGORY_LABELS: Record<string, string> = {
  ARTIFICIAL_WOOD: 'چوب مصنوعی',
  NATURAL_WOOD: 'چوب طبیعی',
  POWER_TOOL: 'ابزار برقی',
  HAND_TOOL: 'ابزار دستی',
};

const CONDITION_LABELS: Record<string, string> = {
  NEW: 'نو',
  USED: 'دست‌دوم',
};

export default function MyAdsScreen() {
  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [authStatus, setAuthStatus] =
    useState<AuthStatus>('checking');

  // نمایش پیام ورود به مهمان
  const showLoginAlert = useCallback(() => {
    Alert.alert(
      'ورود به حساب کاربری',
      'برای مشاهده آگهی‌های خود ابتدا باید وارد حساب کاربری شوید.',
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

  // دریافت آگهی‌های کاربر
  const loadAds = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const response = await getMyAds();

      setAds(response.ads ?? []);
    } catch (error: any) {
      const status = error.response?.status;

      if (status === 401 || status === 403) {
        setAuthStatus('guest');
        setAds([]);
        showLoginAlert();
        return;
      }

      Alert.alert(
        'خطا',
        error.response?.data?.message ||
          'دریافت آگهی‌ها با مشکل مواجه شد.',
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [showLoginAlert]);

  // بررسی ورود کاربر هنگام باز شدن تب
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const checkAccess = async () => {
        try {
          setAuthStatus('checking');
          setLoading(true);

          await getMyProfile();

          if (!isActive) return;

          setAuthStatus('authenticated');

          await loadAds();
        } catch (error: any) {
          if (!isActive) return;

          setAuthStatus('guest');
          setAds([]);
          setLoading(false);

          showLoginAlert();
        }
      };

      checkAccess();

      return () => {
        isActive = false;
      };
    }, [loadAds, showLoginAlert]),
  );

  // ویرایش آگهی ردشده
  const handleEdit = (ad: Ad) => {
    if (authStatus !== 'authenticated') return;

    router.push({
      pathname: '/tabs/add',
      params: {
        editId: ad._id,
      },
    });
  };

  // حذف آگهی
  const handleDelete = (id: string) => {
    if (authStatus !== 'authenticated') return;

    Alert.alert(
      'حذف آگهی',
      'آیا از حذف این آگهی مطمئن هستید؟ هزینه یا سهمیه مصرف‌شده بازگردانده نمی‌شود.',
      [
        {
          text: 'انصراف',
          style: 'cancel',
        },
        {
          text: 'حذف آگهی',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteAd(id);

              setAds(previous =>
                previous.filter(ad => ad._id !== id),
              );

              Alert.alert(
                'موفق',
                'آگهی با موفقیت حذف شد.',
              );
            } catch (error: any) {
              const status = error.response?.status;

              if (status === 401 || status === 403) {
                setAuthStatus('guest');
                setAds([]);
                showLoginAlert();
                return;
              }

              Alert.alert(
                'خطا',
                error.response?.data?.message ||
                  'حذف آگهی انجام نشد.',
              );
            }
          },
        },
      ],
    );
  };

  // ساخت آدرس تصویر
  const getImageUrl = (path?: string) => {
    if (!path) return null;

    return `${ARVAN_BASE_URL}${path.replace(/^\/+/, '')}`;
  };

  // استایل وضعیت آگهی
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return styles.activeStatus;

      case 'PENDING':
        return styles.pendingStatus;

      case 'REJECTED':
        return styles.rejectedStatus;

      case 'SOLD':
        return styles.soldStatus;

      default:
        return styles.inactiveStatus;
    }
  };

  const activeCount = ads.filter(
    ad => ad.status === 'ACTIVE',
  ).length;

  const pendingCount = ads.filter(
    ad => ad.status === 'PENDING',
  ).length;

  // نمایش وضعیت بررسی ورود
  if (authStatus === 'checking' || loading) {
    return (
      <View style={styles.centerContainer}>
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

  // محتوای تب برای مهمان نمایش داده نمی‌شود
  if (authStatus !== 'authenticated') {
    return null;
  }

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadAds(true)}
            colors={['#245B45']}
          />
        }
      >
        <Text style={styles.pageTitle}>
          آگهی‌های من
        </Text>

        {/* خلاصه آگهی‌ها */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>
              {ads.length}
            </Text>

            <Text style={styles.summaryLabel}>
              همه آگهی‌ها
            </Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>
              {activeCount}
            </Text>

            <Text style={styles.summaryLabel}>
              فعال
            </Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>
              {pendingCount}
            </Text>

            <Text style={styles.summaryLabel}>
              در انتظار
            </Text>
          </View>
        </View>

        {/* حالت بدون آگهی */}
        {ads.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>
              هنوز آگهی ثبت نکرده‌اید
            </Text>

            <Text style={styles.emptyText}>
              آگهی‌های ثبت‌شده شما در این قسمت نمایش داده می‌شوند.
            </Text>
          </View>
        ) : (
          ads.map(ad => {
            const imageUrl = getImageUrl(ad.images?.[0]);

            return (
              <View
                key={ad._id}
                style={styles.adCard}
              >
                <View style={styles.adHeader}>
                  <Text style={styles.categoryText}>
                    {CATEGORY_LABELS[ad.category] || ad.category}
                  </Text>

                  <View
                    style={[
                      styles.statusBadge,
                      getStatusStyle(ad.status),
                    ]}
                  >
                    <Text style={styles.statusText}>
                      {STATUS_LABELS[ad.status] || ad.status}
                    </Text>
                  </View>
                </View>

                <View style={styles.adContent}>
                  {imageUrl ? (
                    <Image
                      source={{ uri: imageUrl }}
                      style={styles.adImage}
                      resizeMode="cover"
                    />
                  ) : (
                    <View style={styles.imagePlaceholder}>
                      <Text style={styles.placeholderText}>
                        بدون تصویر
                      </Text>
                    </View>
                  )}

                  <View style={styles.adInfo}>
                    <Text style={styles.adTitle}>
                      {ad.material || 'محصول'} {ad.brand || ''}
                    </Text>

                    <Text style={styles.detailText}>
                      کد رنگ: {ad.color?.code || '—'}
                    </Text>

                    <Text style={styles.detailText}>
                      طرح: {ad.design || '—'}
                    </Text>

                    <Text style={styles.detailText}>
                      ضخامت: {ad.thickness ?? '—'} میلی‌متر
                    </Text>

                    <Text style={styles.detailText}>
                      وضعیت کالا:{' '}
                      {CONDITION_LABELS[ad.condition] || ad.condition}
                    </Text>
                  </View>
                </View>

                <View style={styles.extraInfo}>
                  <Text style={styles.detailText}>
                    ابعاد: {ad.length ?? '—'} × {ad.width ?? '—'}
                  </Text>

                  <Text style={styles.detailText}>
                    تعداد: {ad.quantity ?? '—'}
                  </Text>

                  <Text style={styles.detailText}>
                    محل: {ad.province || '—'}، {ad.city || '—'}
                  </Text>
                </View>

                <View style={styles.priceContainer}>
                  <Text style={styles.priceLabel}>
                    قیمت
                  </Text>

                  <Text style={styles.priceText}>
                    {Number(ad.price || 0).toLocaleString('fa-IR')} تومان
                  </Text>
                </View>

                {/* دلیل رد آگهی و ویرایش */}
                {ad.status === 'REJECTED' && (
                  <>
                    <View style={styles.rejectionBox}>
                      <Text style={styles.rejectionTitle}>
                        دلیل رد آگهی:
                      </Text>

                      <Text style={styles.rejectionText}>
                        {ad.rejectionReason || 'دلیلی ثبت نشده است.'}
                      </Text>
                    </View>

                    <Pressable
                      style={styles.editButton}
                      onPress={() => handleEdit(ad)}
                    >
                      <Text style={styles.editButtonText}>
                        ویرایش و ارسال مجدد
                      </Text>
                    </Pressable>
                  </>
                )}

                {/* حذف آگهی */}
                <Pressable
                  style={styles.deleteButton}
                  onPress={() => handleDelete(ad._id)}
                >
                  <Text style={styles.deleteButtonText}>
                    حذف آگهی
                  </Text>
                </Pressable>
              </View>
            );
          })
        )}
      </ScrollView>
    </View>
  );
}
