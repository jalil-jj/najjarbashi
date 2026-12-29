
import { useEffect, useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  Image,
  Pressable,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { useLocalSearchParams, router } from 'expo-router';

import { getAdById } from '../../services/adService';
import { getMyProfile } from '../../services/profileService';

import styles from './ad.styles';

const IMAGE_BASE_URL =
  'https://mdf-market-images.s3.ir-central1.arvanstorage.ir/';

type AuthStatus = 'checking' | 'authenticated' | 'guest';

interface Ad {
  _id: string;
  category: string;
  condition: string;

  material?: string;
  brand?: string;

  color?: {
    code?: string;
    name?: string;
  };

  design?: string;
  woodSpecies?: string;
  cutType?: string;

  toolType?: string;
  model?: string;
  power?: string;
  technicalDetails?: string;
  accessories?: string;

  thickness?: number;
  length?: number;
  width?: number;
  quantity?: number;

  description?: string;
  price?: number;

  province?: string;
  city?: string;

  images?: string[];

  seller?: {
    firstName?: string;
    lastName?: string;
    phone?: string;
    province?: string;
    city?: string;
  };
}

export default function AdDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [ad, setAd] = useState<Ad | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  const [authStatus, setAuthStatus] =
    useState<AuthStatus>('checking');

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    loadAd();
  }, [id]);

  // بررسی ورود کاربر
  const checkAuth = async () => {
    try {
      await getMyProfile();
      setAuthStatus('authenticated');
    } catch (error) {
      setAuthStatus('guest');
    }
  };

  // دریافت اطلاعات آگهی
  const loadAd = async () => {
    try {
      setLoading(true);

      if (!id || Array.isArray(id)) {
        setAd(null);
        Alert.alert('خطا', 'شناسه آگهی معتبر نیست');
        return;
      }

      const response = await getAdById(id);

      setAd(response.ad);
      setSelectedImage(0);
    } catch (error: any) {
      console.error('GET AD DETAILS ERROR:', error);

      Alert.alert(
        'خطا',
        error?.response?.data?.message ||
          'دریافت اطلاعات آگهی با مشکل مواجه شد',
      );
    } finally {
      setLoading(false);
    }
  };

  // آدرس تصویر
  const getImageUri = (image: string) => {
    if (image.startsWith('http')) {
      return image;
    }

    return `${IMAGE_BASE_URL}${image}`;
  };

  // نمایش قیمت
  const formatPrice = (price?: number) => {
    if (price === undefined || price === null) {
      return 'توافقی';
    }

    return `${Number(price).toLocaleString('fa-IR')} تومان`;
  };

  // عنوان دسته‌بندی
  const getCategoryTitle = (category?: string) => {
    const categories: Record<string, string> = {
      ARTIFICIAL_WOOD: 'چوب مصنوعی',
      NATURAL_WOOD: 'چوب طبیعی',
      POWER_TOOL: 'ابزار برقی',
      HAND_TOOL: 'ابزار دستی',
    };

    return category ? categories[category] || category : '';
  };

  // وضعیت کالا
  const getConditionTitle = (condition?: string) => {
    return condition === 'NEW' ? 'نو' : 'دست دوم';
  };

  // نمایش ردیف مشخصات
  const renderDetail = (
    title: string,
    value?: string | number,
  ) => {
    if (value === undefined || value === null || value === '') {
      return null;
    }

    return (
      <View style={styles.detailRow} key={title}>
        <Text style={styles.detailValue}>
          {String(value)}
        </Text>

        <Text style={styles.detailTitle}>
          {title}
        </Text>
      </View>
    );
  };

  // مشخصات بر اساس دسته‌بندی
  const renderCategoryDetails = () => {
    if (!ad) return null;

    switch (ad.category) {
      case 'ARTIFICIAL_WOOD':
        return (
          <>
            {renderDetail('نوع ورق', ad.material)}
            {renderDetail('برند', ad.brand)}
            {renderDetail('کد رنگ', ad.color?.code)}
            {renderDetail('نام رنگ', ad.color?.name)}
            {renderDetail('طرح', ad.design)}

            {renderDetail(
              'ضخامت',
              ad.thickness
                ? `${ad.thickness} میلی‌متر`
                : undefined,
            )}

            {renderDetail(
              'طول',
              ad.length
                ? `${ad.length} سانتی‌متر`
                : undefined,
            )}

            {renderDetail(
              'عرض',
              ad.width
                ? `${ad.width} سانتی‌متر`
                : undefined,
            )}
          </>
        );

      case 'NATURAL_WOOD':
        return (
          <>
            {renderDetail('نوع چوب', ad.woodSpecies)}
            {renderDetail('نوع برش', ad.cutType)}
            {renderDetail('برند', ad.brand)}

            {renderDetail(
              'ضخامت',
              ad.thickness
                ? `${ad.thickness} میلی‌متر`
                : undefined,
            )}

            {renderDetail(
              'طول',
              ad.length
                ? `${ad.length} سانتی‌متر`
                : undefined,
            )}

            {renderDetail(
              'عرض',
              ad.width
                ? `${ad.width} سانتی‌متر`
                : undefined,
            )}
          </>
        );

      case 'POWER_TOOL':
      case 'HAND_TOOL':
        return (
          <>
            {renderDetail('نوع ابزار', ad.toolType)}
            {renderDetail('برند', ad.brand)}
            {renderDetail('مدل', ad.model)}
            {renderDetail('توان', ad.power)}
            {renderDetail('مشخصات فنی', ad.technicalDetails)}
            {renderDetail('لوازم همراه', ad.accessories)}
          </>
        );

      default:
        return null;
    }
  };

  // وضعیت بارگذاری
  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator
          size="large"
          color="#245B45"
        />

        <Text style={styles.loadingText}>
          در حال دریافت اطلاعات آگهی...
        </Text>
      </View>
    );
  }

  // آگهی پیدا نشد
  if (!ad) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>
          آگهی پیدا نشد
        </Text>

        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>
            بازگشت
          </Text>
        </Pressable>
      </View>
    );
  }

  const images = ad.images || [];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* سربرگ */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.headerButton}>
              بازگشت ←
            </Text>
          </Pressable>

          <Text style={styles.headerTitle}>
            جزئیات آگهی
          </Text>
        </View>

        {/* تصاویر آگهی */}
        <View style={styles.galleryContainer}>
          {images.length > 0 ? (
            <>
              <Image
                source={{
                  uri: getImageUri(images[selectedImage]),
                }}
                style={styles.mainImage}
                resizeMode="cover"
              />

              {images.length > 1 && (
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.thumbnailList}
                >
                  {images.map((image, index) => (
                    <Pressable
                      key={`${image}-${index}`}
                      onPress={() => setSelectedImage(index)}
                    >
                      <Image
                        source={{ uri: getImageUri(image) }}
                        style={[
                          styles.thumbnail,
                          selectedImage === index &&
                            styles.selectedThumbnail,
                        ]}
                      />
                    </Pressable>
                  ))}
                </ScrollView>
              )}
            </>
          ) : (
            <View style={styles.noImage}>
              <Text style={styles.noImageText}>
                تصویری ثبت نشده است
              </Text>
            </View>
          )}
        </View>

        {/* عنوان و قیمت */}
        <View style={styles.section}>
          <View style={styles.badgesRow}>
            <Text style={styles.categoryBadge}>
              {getCategoryTitle(ad.category)}
            </Text>

            <Text style={styles.conditionBadge}>
              {getConditionTitle(ad.condition)}
            </Text>
          </View>

          <Text style={styles.price}>
            {formatPrice(ad.price)}
          </Text>

          <Text style={styles.location}>
            {ad.province} - {ad.city}
          </Text>
        </View>

        {/* مشخصات محصول */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            مشخصات محصول
          </Text>

          {renderCategoryDetails()}

          {renderDetail('تعداد', ad.quantity)}
        </View>

        {/* توضیحات فروشنده */}
        {ad.description ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              توضیحات فروشنده
            </Text>

            <Text style={styles.description}>
              {ad.description}
            </Text>
          </View>
        ) : null}

        {/* اطلاعات فروشنده */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            اطلاعات فروشنده
          </Text>

          <Text style={styles.sellerName}>
            {ad.seller?.firstName} {ad.seller?.lastName}
          </Text>

          <Text style={styles.sellerLocation}>
            {ad.seller?.province} - {ad.seller?.city}
          </Text>

          <Text style={styles.sellerPhone}>
            {authStatus === 'checking'
              ? 'در حال بررسی وضعیت ورود...'
              : authStatus === 'authenticated'
                ? ad.seller?.phone ||
                  'شماره تماس ثبت نشده است'
                : 'لطفاً اول وارد شوید'}
          </Text>
        </View>

      </ScrollView>
    </View>
  );
}
