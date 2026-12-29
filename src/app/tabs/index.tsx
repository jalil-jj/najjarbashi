
import React, { useCallback, useEffect, useState } from 'react';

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

import { router } from 'expo-router';

import { getLatestAds } from '../../services/adService';
import styles from './index.styles';
import { useFocusEffect } from 'expo-router';
import { getMyProfile } from '../../services/profileService';

const ARVAN_BASE_URL =
  'https://mdf-market-images.s3.ir-central1.arvanstorage.ir/';

type Category =
  | 'ARTIFICIAL_WOOD'
  | 'NATURAL_WOOD'
  | 'POWER_TOOL'
  | 'HAND_TOOL';

type Ad = {
  _id: string;
  category: Category;
  condition: string;
  material?: string;
  brand?: string;
  color?: {
    code?: string;
    name?: string;
  };
  design?: string;
  woodSpecies?: string;
  toolType?: string;
  model?: string;
  thickness?: number;
  length?: number;
  width?: number;
  quantity?: number;
  price?: number;
  province?: string;
  city?: string;
  images?: string[];
  seller?: {
    firstName?: string;
    lastName?: string;
    province?: string;
    city?: string;
  };
};

const categories: {
  id: Category;
  title: string;
  icon: string;
}[] = [
    {
      id: 'ARTIFICIAL_WOOD',
      title: 'چوب مصنوعی',
      icon: '🪵',
    },
    {
      id: 'NATURAL_WOOD',
      title: 'چوب طبیعی',
      icon: '🌳',
    },
    {
      id: 'POWER_TOOL',
      title: 'ابزار برقی',
      icon: '🔌',
    },
    {
      id: 'HAND_TOOL',
      title: 'ابزار دستی',
      icon: '🔨',
    },
  ];

export default function HomeScreen() {
  const [customerName, setCustomerName] = useState('');

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadProfile = async () => {
        try {
          const customer = await getMyProfile();

          if (isActive && customer) {
            setCustomerName(
              `${customer.firstName} ${customer.lastName}`.trim()
            );
          }
        } catch (error) {
          if (isActive) {
            setCustomerName('');
          }
        }
      };

      loadProfile();

      return () => {
        isActive = false;
      };
    }, [])
  );
  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  // دریافت جدیدترین آگهی‌ها
  const loadLatestAds = useCallback(async () => {
    try {
      setError('');

      const response = await getLatestAds(8);

      if (response.success && Array.isArray(response.ads)) {
        setAds(response.ads);
      } else {
        setAds([]);
        setError('دریافت آگهی‌ها با مشکل مواجه شد.');
      }
    } catch (err: any) {
      console.log(
        'HOME ADS ERROR:',
        err.response?.data || err.message
      );

      setError('ارتباط با سرور برقرار نشد.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadLatestAds();
  }, [loadLatestAds]);

  // تازه‌سازی صفحه
  const onRefresh = () => {
    setRefreshing(true);
    loadLatestAds();
  };

  // رفتن به جست‌وجو
  const openSearch = () => {
    router.push('/tabs/search');
  };

  // رفتن به جست‌وجوی یک دسته مشخص
  const openCategory = (category: Category) => {
    router.push({
      pathname: '/tabs/search',
      params: {
        category,
      },
    });
  };

  // رفتن به صفحه جزئیات آگهی
  const openAdDetails = (adId: string) => {
    router.push({
      pathname: '/ad/[id]',
      params: {
        id: adId,
      },
    });
  };

  // رفتن به ثبت آگهی
  const openAdd = () => {
    router.push('/tabs/add');
  };

  // رفتن به ورود و ثبت‌نام
  const openLogin = () => {
    router.push('/login');
  };

  // پیام بخش طراحی کمد و کابینت
  const showCabinetMessage = () => {
    Alert.alert(
      'خبر خوش!',
      'بخش طراحی کمد و کابینت به‌زودی راه‌اندازی خواهد شد. منتظر خبرهای خوب ما باشید!'
    );
  };

  // عنوان دسته‌بندی
  const getCategoryName = (category: string) => {
    const found = categories.find(
      item => item.id === category
    );

    return found?.title || 'محصول';
  };

  // عنوان آگهی
  const getAdTitle = (ad: Ad) => {
    switch (ad.category) {
      case 'ARTIFICIAL_WOOD':
        return [
          ad.material || 'ورق چوبی',
          ad.color?.name || '',
          ad.design || '',
        ]
          .filter(Boolean)
          .join(' - ');

      case 'NATURAL_WOOD':
        return ad.woodSpecies || 'چوب طبیعی';

      case 'POWER_TOOL':
      case 'HAND_TOOL':
        return [ad.brand, ad.toolType, ad.model]
          .filter(Boolean)
          .join(' - ') || 'ابزار';

      default:
        return 'محصول';
    }
  };

  // آدرس تصویر
  const getImageUri = (image?: string) => {
    if (!image) return null;

    if (
      image.startsWith('http://') ||
      image.startsWith('https://')
    ) {
      return image;
    }

    return `${ARVAN_BASE_URL}${image.replace(/^\/+/, '')}`;
  };

  // فرمت قیمت
  const formatPrice = (price?: number) => {
    if (price === undefined || price === null) {
      return 'توافقی';
    }

    return `${Number(price).toLocaleString('fa-IR')} تومان`;
  };

  // موقعیت فروشنده
  const getAdLocation = (ad: Ad) => {
    const city = ad.city || ad.seller?.city;
    const province = ad.province || ad.seller?.province;

    if (city && province) {
      return `${city}، ${province}`;
    }

    return city || province || 'موقعیت نامشخص';
  };

  // کارت آگهی
  const renderAdCard = (ad: Ad) => {
    const imageUri = getImageUri(ad.images?.[0]);

    return (
      <Pressable
        key={ad._id}
        style={styles.adCard}
        onPress={() => openAdDetails(ad._id)}
      >
        <View style={styles.adImageContainer}>
          {imageUri ? (
            <Image
              source={{ uri: imageUri }}
              style={styles.adImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.placeholderIcon}>🪵</Text>

              <Text style={styles.placeholderText}>
                بدون تصویر
              </Text>
            </View>
          )}

          <View style={styles.conditionBadge}>
            <Text style={styles.conditionText}>
              {ad.condition === 'NEW' ? 'نو' : 'دست‌دوم'}
            </Text>
          </View>
        </View>

        <View style={styles.adInfo}>
          <Text style={styles.adCategory}>
            {getCategoryName(ad.category)}
          </Text>

          <Text
            style={styles.adTitle}
            numberOfLines={2}
          >
            {getAdTitle(ad)}
          </Text>

          {ad.category === 'ARTIFICIAL_WOOD' &&
            ad.thickness !== undefined && (
              <Text style={styles.adDetail}>
                ضخامت: {ad.thickness.toLocaleString('fa-IR')} میلی‌متر
              </Text>
            )}

          <Text style={styles.adPrice}>
            {formatPrice(ad.price)}
          </Text>

          <View style={styles.locationRow}>
            <Text style={styles.locationIcon}>📍</Text>

            <Text style={styles.locationText}>
              {getAdLocation(ad)}
            </Text>
          </View>
        </View>
      </Pressable>
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={['#245B45']}
          tintColor="#245B45"
        />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoSection}>
          <View style={styles.logoBox}>
            <Text style={styles.logoIcon}>▤</Text>
          </View>

          <View>
            <Text style={styles.logo}>نجارباشی</Text>

            <Text style={styles.welcome}>
              بازار مواد اولیه و ابزارآلات
            </Text>
          </View>
        </View>

        {customerName ? (
          <Pressable
            style={styles.authButton}
            onPress={() => router.push('/account' as any)}
          >
            <Text style={styles.authButtonText}>
              {customerName}
            </Text>
          </Pressable>
        ) : (
          <Pressable
            style={styles.authButton}
            onPress={openLogin}
          >
            <Text style={styles.authButtonText}>
              ورود / ثبت‌نام
            </Text>
          </Pressable>
        )}

      </View>

      {/* Search */}
      <Pressable
        style={styles.searchBox}
        onPress={openSearch}
      >
        <Text style={styles.searchText}>
          دنبال چه محصولی هستی؟
        </Text>

        <Text style={styles.searchIcon}>⌕</Text>
      </Pressable>

      {/* Banner */}
      <View style={styles.banner}>
        <View style={styles.bannerContent}>
          <Text style={styles.bannerTitle}>
            هر چیزی برای کارگاهت نیاز داری، اینجا پیدا کن
          </Text>

          <Text style={styles.bannerDescription}>
            خرید و فروش آسان مواد اولیه و ابزارآلات صنعت چوب
          </Text>

          <Pressable
            style={styles.bannerButton}
            onPress={openSearch}
          >
            <Text style={styles.bannerButtonText}>
              مشاهده محصولات
            </Text>
          </Pressable>
        </View>

        <Text style={styles.bannerIcon}>🪵</Text>
      </View>

      {/* Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          دسته‌بندی محصولات
        </Text>

        <View style={styles.categoriesGrid}>
          {categories.map(category => (
            <Pressable
              key={category.id}
              style={styles.categoryCard}
              onPress={() => openCategory(category.id)}
            >
              <Text style={styles.categoryIcon}>
                {category.icon}
              </Text>

              <Text style={styles.categoryTitle}>
                {category.title}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Good News */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          خبرهای خوش
        </Text>

        <View style={styles.categoriesGrid}>
          <Pressable
            style={styles.categoryCard}
            onPress={showCabinetMessage}
          >
            <Text style={styles.categoryIcon}>
              🏠
            </Text>

            <Text style={styles.categoryTitle}>
              طراحی کمد و کابینت
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Latest Ads */}
      {/* <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            جدیدترین آگهی‌ها
          </Text>

          <Pressable onPress={openSearch}>
            <Text style={styles.seeAll}>
              مشاهده همه ←
            </Text>
          </Pressable>
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator
              size="large"
              color="#245B45"
            />

            <Text style={styles.loadingText}>
              در حال دریافت آگهی‌ها...
            </Text>
          </View>
        ) : error ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {error}
            </Text>

            <Pressable
              style={styles.retryButton}
              onPress={loadLatestAds}
            >
              <Text style={styles.retryButtonText}>
                تلاش مجدد
              </Text>
            </Pressable>
          </View>
        ) : ads.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📦</Text>

            <Text style={styles.emptyText}>
              هنوز آگهی فعالی ثبت نشده است.
            </Text>
          </View>
        ) : (
          <View style={styles.adsGrid}>
            {ads.map(renderAdCard)}
          </View>
        )}
      </View> */}

      {/* Add Ad Banner */}
      <View style={styles.addBanner}>
        <Text style={styles.addBannerTitle}>
          محصولی برای فروش داری؟
        </Text>

        <Text style={styles.addBannerDescription}>
          آگهی خودت رو ثبت کن تا خریداران راحت‌تر پیدات کنن.
        </Text>

        <Pressable
          style={styles.addButton}
          onPress={openAdd}
        >
          <Text style={styles.addButtonText}>
            + ثبت آگهی جدید
          </Text>
        </Pressable>
      </View>

      <View style={styles.footerSpace} />
    </ScrollView>
  );
}
