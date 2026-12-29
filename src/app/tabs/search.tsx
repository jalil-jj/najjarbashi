
import { useEffect, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
  ActivityIndicator,
  Image,
  Modal,
  FlatList,
  useWindowDimensions,
} from 'react-native';

import { iranLocations, provinceList } from '../../data/iranLocations';
import { searchAds } from '../../services/searchService';
import { getMyProfile } from '../../services/profileService';

import styles from './search.styles';

const IMAGE_BASE_URL =
  'https://mdf-market-images.s3.ir-central1.arvanstorage.ir/';

type Category =
  | 'ARTIFICIAL_WOOD'
  | 'NATURAL_WOOD'
  | 'POWER_TOOL'
  | 'HAND_TOOL';

type AuthStatus = 'checking' | 'authenticated' | 'guest';

type Ad = {
  _id: string;
  category?: Category;
  woodType?: string;
  condition?: string;
  material?: string;
  brand?: string;

  color?: {
    code?: string;
    name?: string;
  };

  design?: string;
  woodSpecies?: string;
  cutType?: string;

  thickness?: number;
  length?: number;
  width?: number;

  toolType?: string;
  model?: string;
  power?: string;
  technicalDetails?: string;
  accessories?: string;

  quantity?: number;
  price?: number;
  description?: string;

  province?: string;
  city?: string;

  images?: string[];

  seller?: {
    firstName?: string;
    lastName?: string;
    phone?: string;
  };
};

const categoryOptions: {
  value: Category;
  title: string;
}[] = [
  { value: 'ARTIFICIAL_WOOD', title: 'چوب مصنوعی' },
  { value: 'NATURAL_WOOD', title: 'چوب طبیعی' },
  { value: 'POWER_TOOL', title: 'ابزار برقی' },
  { value: 'HAND_TOOL', title: 'ابزار دستی' },
];

const brandOptions: Record<Category, string[]> = {
  ARTIFICIAL_WOOD: [
    'پاک‌چوب',
    'آرتا',
    'ایزوفام',
    'پویا',
    'فرامید',
    'نوین چوب',
    'سایر',
  ],

  NATURAL_WOOD: ['سایر'],

  POWER_TOOL: [
    'بوش',
    'ماکیتا',
    'دیوالت',
    'متابو',
    'رونیکس',
    'توسن',
    'آروا',
    'محک',
    'هیوندای',
    'سایر',
  ],

  HAND_TOOL: [
    'بوش',
    'رونیکس',
    'توسن',
    'آروا',
    'نووا',
    'ایران پتک',
    'سایر',
  ],
};

const initialFilters = {
  colorCode: '',
  design: '',
  material: '',
  thickness: '',
  woodSpecies: '',
  cutType: '',
  toolType: '',
  model: '',
  brand: '',
  customBrand: '',
  province: '',
  city: '',
  condition: 'ALL',
};

type FilterKey = keyof typeof initialFilters;

const toEnglishDigits = (value: string) => {
  return value
    .replace(/[۰-۹]/g, digit =>
      String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit))
    )
    .replace(/[٠-٩]/g, digit =>
      String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit))
    );
};

export default function SearchScreen() {
  const { width, height } = useWindowDimensions();

  const params = useLocalSearchParams<{
    category?: string;
  }>();

  const routeCategory = Array.isArray(params.category)
    ? params.category[0]
    : params.category;

  const initialCategory =
    categoryOptions.find(item => item.value === routeCategory)
      ?.value ?? 'ARTIFICIAL_WOOD';

  const [category, setCategory] =
    useState<Category>(initialCategory);

  const [filters, setFilters] =
    useState({ ...initialFilters });

  const [loading, setLoading] = useState(false);

  const [ads, setAds] = useState<Ad[]>([]);

  const [searched, setSearched] = useState(false);

  const [authStatus, setAuthStatus] =
    useState<AuthStatus>('checking');

  const [brandModalVisible, setBrandModalVisible] =
    useState(false);

  const [provinceModalVisible, setProvinceModalVisible] =
    useState(false);

  const [cityModalVisible, setCityModalVisible] =
    useState(false);

  const [brandSearch, setBrandSearch] = useState('');

  const [galleryVisible, setGalleryVisible] =
    useState(false);

  const [selectedImages, setSelectedImages] =
    useState<string[]>([]);

  const [galleryIndex, setGalleryIndex] = useState(0);

  // بررسی وضعیت ورود کاربر
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      await getMyProfile();
      setAuthStatus('authenticated');
    } catch (error) {
      setAuthStatus('guest');
    }
  };

  // تغییر مقدار فیلتر
  const updateFilter = (
    field: FilterKey,
    value: string
  ) => {
    setFilters(previous => ({
      ...previous,
      [field]: value,
    }));
  };

  // تغییر دسته‌بندی
  const changeCategory = (value: Category) => {
    if (value === category) return;

    setCategory(value);
    setFilters({ ...initialFilters });
    setAds([]);
    setSearched(false);
    setBrandSearch('');
  };

  // دریافت دسته‌بندی ارسالی از صفحه دیگر
  useEffect(() => {
    const selectedCategory = categoryOptions.find(
      item => item.value === routeCategory
    );

    if (
      selectedCategory &&
      selectedCategory.value !== category
    ) {
      setCategory(selectedCategory.value);
      setFilters({ ...initialFilters });
      setAds([]);
      setSearched(false);
      setBrandSearch('');
    }
  }, [routeCategory]);

  const selectedBrand =
    filters.brand === 'سایر'
      ? filters.customBrand.trim()
      : filters.brand;

  const cities = filters.province
    ? iranLocations[filters.province] || []
    : [];

  // ساخت آدرس تصویر
  const getImageUrl = (imagePath: string) => {
    if (!imagePath) return '';

    if (
      imagePath.startsWith('http://') ||
      imagePath.startsWith('https://')
    ) {
      return imagePath;
    }

    return `${IMAGE_BASE_URL}${imagePath.replace(/^\/+/, '')}`;
  };

  // باز کردن گالری تصاویر
  const openGallery = (images: string[]) => {
    if (!images.length) return;

    setSelectedImages(images);
    setGalleryIndex(0);
    setGalleryVisible(true);
  };

  // بستن گالری
  const closeGallery = () => {
    setGalleryVisible(false);
    setSelectedImages([]);
    setGalleryIndex(0);
  };

  // انتخاب برند
  const selectBrand = (brand: string) => {
    setFilters(previous => ({
      ...previous,
      brand,
      customBrand: '',
    }));

    setBrandModalVisible(false);
    setBrandSearch('');
  };

  // انتخاب استان
  const selectProvince = (province: string) => {
    setFilters(previous => ({
      ...previous,
      province,
      city: '',
    }));

    setProvinceModalVisible(false);
  };

  // انتخاب شهر
  const selectCity = (city: string) => {
    updateFilter('city', city);
    setCityModalVisible(false);
  };

  // اعتبارسنجی فیلترها
  const validateSearch = () => {
    if (category === 'ARTIFICIAL_WOOD') {
      if (
        !filters.colorCode.trim() ||
        !filters.design.trim() ||
        !filters.thickness.trim()
      ) {
        Alert.alert(
          'اطلاعات ناقص',
          'کد رنگ، طرح و ضخامت برای جست‌وجوی چوب مصنوعی الزامی هستند.'
        );

        return false;
      }

      const colorCode = toEnglishDigits(
        filters.colorCode.trim()
      );

      const thickness = toEnglishDigits(
        filters.thickness.trim()
      );

      if (
        !/^\d+$/.test(colorCode) ||
        !/^\d+$/.test(thickness) ||
        Number(thickness) <= 0
      ) {
        Alert.alert(
          'اطلاعات نامعتبر',
          'کد رنگ باید عددی و ضخامت باید عددی بزرگ‌تر از صفر باشد.'
        );

        return false;
      }
    }

    if (category === 'NATURAL_WOOD') {
      if (!filters.woodSpecies.trim()) {
        Alert.alert(
          'اطلاعات ناقص',
          'لطفاً نوع چوب طبیعی را وارد کن.'
        );

        return false;
      }

      if (filters.thickness.trim()) {
        const thickness = toEnglishDigits(
          filters.thickness.trim()
        );

        if (
          !/^\d+$/.test(thickness) ||
          Number(thickness) <= 0
        ) {
          Alert.alert(
            'اطلاعات نامعتبر',
            'ضخامت باید عددی بزرگ‌تر از صفر باشد.'
          );

          return false;
        }
      }
    }

    if (
      category === 'POWER_TOOL' ||
      category === 'HAND_TOOL'
    ) {
      if (!filters.toolType.trim()) {
        Alert.alert(
          'اطلاعات ناقص',
          'لطفاً نوع ابزار را وارد کن.'
        );

        return false;
      }
    }

    if (
      filters.brand === 'سایر' &&
      !filters.customBrand.trim()
    ) {
      Alert.alert(
        'نام برند',
        'لطفاً نام برند را وارد کن.'
      );

      return false;
    }

    if (filters.province && !filters.city) {
      Alert.alert(
        'موقعیت مکانی',
        'لطفاً شهر موردنظر را هم انتخاب کن.'
      );

      return false;
    }

    return true;
  };

  // اجرای جست‌وجو
  const handleSearch = async () => {
    if (loading) return;

    if (!validateSearch()) return;

    try {
      setLoading(true);
      setSearched(false);
      setAds([]);

      const searchParams: Record<string, string> = {
        category,
      };

      const addParam = (
        key: string,
        value: string
      ) => {
        const cleanedValue = value.trim();

        if (cleanedValue) {
          searchParams[key] = cleanedValue;
        }
      };

      // فیلترهای مشترک
      if (filters.condition !== 'ALL') {
        addParam('condition', filters.condition);
      }

      addParam('province', filters.province);
      addParam('city', filters.city);
      addParam('brand', selectedBrand);

      // چوب مصنوعی
      if (category === 'ARTIFICIAL_WOOD') {
        addParam(
          'color',
          toEnglishDigits(filters.colorCode)
        );

        addParam('design', filters.design);
        addParam('material', filters.material);

        addParam(
          'thickness',
          toEnglishDigits(filters.thickness)
        );
      }

      // چوب طبیعی
      if (category === 'NATURAL_WOOD') {
        addParam('woodSpecies', filters.woodSpecies);
        addParam('cutType', filters.cutType);

        addParam(
          'thickness',
          toEnglishDigits(filters.thickness)
        );
      }

      // ابزار برقی و دستی
      if (
        category === 'POWER_TOOL' ||
        category === 'HAND_TOOL'
      ) {
        addParam('toolType', filters.toolType);
        addParam('model', filters.model);
      }

      const result = await searchAds(searchParams);

      const foundAds = Array.isArray(result?.ads)
        ? result.ads
        : [];

      setAds(foundAds);
      setSearched(true);

      console.log('SEARCH RESULT:', result);
    } catch (error: any) {
      console.log(
        'SEARCH ERROR:',
        error.response?.data || error.message
      );

      Alert.alert(
        'خطا',
        error.response?.data?.message ||
          'جست‌وجو با مشکل مواجه شد. دوباره تلاش کن.'
      );
    } finally {
      setLoading(false);
    }
  };

  // فرمت قیمت
  const formatPrice = (price?: number) => {
    if (price == null) return 'توافقی';

    return `${price.toLocaleString('fa-IR')} تومان`;
  };

  // عنوان دسته‌بندی
  const getCategoryTitle = (value?: Category) => {
    return (
      categoryOptions.find(item => item.value === value)?.title ||
      'محصول'
    );
  };

  // عنوان وضعیت
  const getConditionTitle = (value?: string) => {
    if (value === 'NEW') return 'نو';
    if (value === 'USED') return 'دست‌دوم';

    return 'نامشخص';
  };

  // رفتن به صفحه جزئیات آگهی
  const openAdDetails = (adId: string) => {
    if (!adId) {
      Alert.alert('خطا', 'شناسه آگهی معتبر نیست.');
      return;
    }

    router.push({
      pathname: '/ad/[id]',
      params: { id: adId },
    });
  };

  // ورودی عمومی
  const renderInput = (
    label: string,
    field: FilterKey,
    placeholder: string,
    numeric = false
  ) => (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#999999"
        value={filters[field]}
        onChangeText={value =>
          updateFilter(field, value)
        }
        keyboardType={
          numeric ? 'number-pad' : 'default'
        }
        textAlign="right"
      />
    </View>
  );

  // انتخاب برند
  const renderBrandField = () => (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>برند</Text>

      <Pressable
        style={styles.dropdown}
        onPress={() => setBrandModalVisible(true)}
      >
        <Text
          style={[
            styles.dropdownText,
            !filters.brand && styles.placeholderText,
          ]}
        >
          {selectedBrand || 'همه برندها'}
        </Text>

        <Text style={styles.dropdownArrow}>⌄</Text>
      </Pressable>

      {filters.brand === 'سایر' && (
        <TextInput
          style={[
            styles.input,
            styles.customBrandInput,
          ]}
          placeholder="نام برند را وارد کن"
          placeholderTextColor="#999999"
          value={filters.customBrand}
          onChangeText={value =>
            updateFilter('customBrand', value)
          }
          textAlign="right"
        />
      )}
    </View>
  );

  // انتخاب استان و شهر
  const renderLocationFields = () => (
    <>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>
          استان (اختیاری)
        </Text>

        <Pressable
          style={styles.dropdown}
          onPress={() =>
            setProvinceModalVisible(true)
          }
        >
          <Text
            style={[
              styles.dropdownText,
              !filters.province && styles.placeholderText,
            ]}
          >
            {filters.province || 'همه استان‌ها'}
          </Text>

          <Text style={styles.dropdownArrow}>⌄</Text>
        </Pressable>
      </View>

      {filters.province !== '' && (
        <View style={styles.inputGroup}>
          <Text style={styles.label}>شهر</Text>

          <Pressable
            style={styles.dropdown}
            onPress={() => setCityModalVisible(true)}
          >
            <Text
              style={[
                styles.dropdownText,
                !filters.city && styles.placeholderText,
              ]}
            >
              {filters.city || 'انتخاب شهر'}
            </Text>

            <Text style={styles.dropdownArrow}>⌄</Text>
          </Pressable>
        </View>
      )}
    </>
  );

  // فیلترهای اختصاصی دسته‌بندی
  const renderCategoryFilters = () => {
    switch (category) {
      case 'ARTIFICIAL_WOOD':
        return (
          <>
            {renderInput(
              'کد رنگ *',
              'colorCode',
              'مثلاً ۱۱۰۵',
              true
            )}

            {renderInput(
              'طرح *',
              'design',
              'مثلاً بتنی، چوبی، ساده'
            )}

            {renderInput(
              'ضخامت (میلی‌متر) *',
              'thickness',
              'مثلاً ۱۶',
              true
            )}

            {renderInput(
              'جنس متریال',
              'material',
              'مثلاً MDF یا لترون'
            )}

            {renderBrandField()}
          </>
        );

      case 'NATURAL_WOOD':
        return (
          <>
            {renderInput(
              'نوع چوب *',
              'woodSpecies',
              'مثلاً راش، گردو، بلوط'
            )}

            {renderInput(
              'نوع برش',
              'cutType',
              'مثلاً الوار یا تخته'
            )}

            {renderInput(
              'ضخامت (میلی‌متر)',
              'thickness',
              'مثلاً ۳۰',
              true
            )}

            {renderBrandField()}
          </>
        );

      case 'POWER_TOOL':
      case 'HAND_TOOL':
        return (
          <>
            {renderInput(
              'نوع ابزار *',
              'toolType',
              'مثلاً دریل، اره، چکش'
            )}

            {renderInput(
              'مدل',
              'model',
              'مدل ابزار'
            )}

            {renderBrandField()}
          </>
        );

      default:
        return null;
    }
  };

  // ساخت کارت آگهی
  const renderAdCard = (ad: Ad) => {
    const images = Array.isArray(ad.images)
      ? ad.images.filter(
          image =>
            typeof image === 'string' &&
            image.trim().length > 0
        )
      : [];

    const adCategory = ad.category || category;

    const productName =
      ad.category === 'NATURAL_WOOD'
        ? ad.woodSpecies || 'چوب طبیعی'
        : ad.category === 'POWER_TOOL' ||
            ad.category === 'HAND_TOOL'
          ? ad.toolType || 'ابزار'
          : ad.design || 'محصول MDF';

    const sellerName = [
      ad.seller?.firstName,
      ad.seller?.lastName,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <Pressable
        key={ad._id}
        style={({ pressed }) => [
          styles.adCard,
          pressed && styles.adCardPressed,
        ]}
        onPress={() => openAdDetails(ad._id)}
      >
        {/* سربرگ کارت */}
        <View style={styles.adHeader}>
          <Text style={styles.adType}>
            {getCategoryTitle(adCategory)}
          </Text>

          <View style={styles.conditionBadge}>
            <Text style={styles.condition}>
              {getConditionTitle(ad.condition)}
            </Text>
          </View>
        </View>

        {/* تصویر و اطلاعات محصول */}
        <View style={styles.productInfo}>
          <View style={styles.productIconBox}>
            {images.length > 0 ? (
              <Pressable
                style={styles.imagePressable}
                onPress={event => {
                  event.stopPropagation();
                  openGallery(images);
                }}
              >
                <Image
                  source={{
                    uri: getImageUrl(images[0]),
                  }}
                  style={styles.productImage}
                  resizeMode="cover"
                />

                {images.length > 1 && (
                  <View style={styles.imageCountBadge}>
                    <Text style={styles.imageCountText}>
                      {images.length.toLocaleString('fa-IR')} عکس
                    </Text>
                  </View>
                )}
              </Pressable>
            ) : (
              <Text style={styles.productIcon}>▤</Text>
            )}
          </View>

          <View style={styles.productDetails}>
            <Text style={styles.productName}>
              {productName}
            </Text>

            <Text style={styles.productBrand}>
              {ad.brand || 'برند نامشخص'}
            </Text>

            {ad.color?.code && (
              <Text style={styles.productCode}>
                کد رنگ: {ad.color.code}
              </Text>
            )}

            {ad.material && (
              <Text style={styles.productCode}>
                جنس: {ad.material}
              </Text>
            )}

            {ad.model && (
              <Text style={styles.productCode}>
                مدل: {ad.model}
              </Text>
            )}
          </View>
        </View>

        {/* مشخصات کوتاه */}
        {(ad.thickness != null ||
          ad.quantity != null ||
          ad.province) && (
          <View style={styles.detailsContainer}>
            {ad.thickness != null && (
              <View style={styles.detailsRow}>
                <Text style={styles.detailValue}>
                  {ad.thickness.toLocaleString('fa-IR')} میلی‌متر
                </Text>

                <Text style={styles.detailLabel}>
                  ضخامت
                </Text>
              </View>
            )}

            {ad.quantity != null && (
              <View style={styles.detailsRow}>
                <Text style={styles.detailValue}>
                  {ad.quantity.toLocaleString('fa-IR')}
                </Text>

                <Text style={styles.detailLabel}>
                  تعداد
                </Text>
              </View>
            )}

            {ad.province && (
              <View style={styles.detailsRow}>
                <Text style={styles.detailValue}>
                  {ad.city
                    ? `${ad.city}، ${ad.province}`
                    : ad.province}
                </Text>

                <Text style={styles.detailLabel}>
                  موقعیت
                </Text>
              </View>
            )}
          </View>
        )}

        {/* قیمت */}
        <View style={styles.priceSection}>
          <Text style={styles.priceLabel}>قیمت</Text>

          <Text style={styles.price}>
            {formatPrice(ad.price)}
          </Text>
        </View>

        {/* اطلاعات فروشنده و شماره تماس */}
        <View style={styles.sellerSection}>
          <Text style={styles.sellerName}>
            فروشنده: {sellerName || 'نامشخص'}
          </Text>

          <Text style={styles.sellerPhone}>
            {authStatus === 'checking'
              ? 'در حال بررسی...'
              : authStatus === 'authenticated'
                ? ad.seller?.phone ||
                  'شماره تماس ثبت نشده است'
                : 'لطفاً اول وارد شوید'}
          </Text>
        </View>

        {/* توضیحات */}
        {!!ad.description && (
          <Text
            style={styles.description}
            numberOfLines={3}
          >
            {ad.description}
          </Text>
        )}

        <Text style={styles.cardDetailsHint}>
          برای مشاهده جزئیات آگهی لمس کن
        </Text>
      </Pressable>
    );
  };

  return (
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* سربرگ */}
        <View style={styles.pageHeader}>
          <Text style={styles.title}>
            جست‌وجوی آگهی
          </Text>

          <Text style={styles.subtitle}>
            دسته محصول و مشخصات موردنظرت را انتخاب کن.
          </Text>
        </View>

        {/* فرم جست‌وجو */}
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>
            دسته‌بندی محصول
          </Text>

          <View style={styles.categoryGrid}>
            {categoryOptions.map(item => (
              <Pressable
                key={item.value}
                style={[
                  styles.categoryCard,
                  category === item.value &&
                    styles.categoryCardActive,
                ]}
                onPress={() =>
                  changeCategory(item.value)
                }
              >
                <Text
                  style={[
                    styles.categoryText,
                    category === item.value &&
                      styles.categoryTextActive,
                  ]}
                >
                  {item.title}
                </Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.separator} />

          <Text style={styles.formTitle}>
            مشخصات محصول
          </Text>

          {renderCategoryFilters()}

          {/* وضعیت محصول */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              وضعیت محصول
            </Text>

            <View style={styles.conditionOptions}>
              {[
                { value: 'ALL', title: 'همه' },
                { value: 'NEW', title: 'نو' },
                { value: 'USED', title: 'دست‌دوم' },
              ].map(item => (
                <Pressable
                  key={item.value}
                  style={[
                    styles.conditionOption,
                    filters.condition === item.value &&
                      styles.conditionOptionActive,
                  ]}
                  onPress={() =>
                    updateFilter('condition', item.value)
                  }
                >
                  <Text
                    style={[
                      styles.conditionOptionText,
                      filters.condition === item.value &&
                        styles.conditionOptionTextActive,
                    ]}
                  >
                    {item.title}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={styles.separator} />

          {/* محدوده جست‌وجو */}
          <Text style={styles.formTitle}>
            محدوده جست‌وجو
          </Text>

          {renderLocationFields()}

          {/* دکمه جست‌وجو */}
          <Pressable
            style={[
              styles.searchButton,
              loading && styles.disabledButton,
            ]}
            onPress={handleSearch}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.searchButtonText}>
                جست‌وجوی آگهی‌ها
              </Text>
            )}
          </Pressable>
        </View>

        {/* نتایج جست‌وجو */}
        {searched && (
          <View style={styles.resultsSection}>
            <View style={styles.resultsHeader}>
              <View>
                <Text style={styles.resultsTitle}>
                  نتایج جست‌وجو
                </Text>

                <Text style={styles.resultsSubtitle}>
                  آگهی‌های مطابق مشخصات انتخابی
                </Text>
              </View>

              <View style={styles.countBadge}>
                <Text style={styles.resultsCount}>
                  {ads.length.toLocaleString('fa-IR')} آگهی
                </Text>
              </View>
            </View>

            {ads.length === 0 ? (
              <View style={styles.emptyBox}>
                <Text style={styles.emptyIcon}>⌕</Text>

                <Text style={styles.emptyTitle}>
                  آگهی‌ای پیدا نشد
                </Text>

                <Text style={styles.emptyDescription}>
                  محصولی با مشخصات واردشده پیدا نکردیم.
                  می‌توانی فیلترها را تغییر بدهی.
                </Text>
              </View>
            ) : (
              ads.map(renderAdCard)
            )}
          </View>
        )}
      </ScrollView>

      {/* مودال انتخاب برند */}
      <Modal
        visible={brandModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() =>
          setBrandModalVisible(false)
        }
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              انتخاب برند
            </Text>

            <TextInput
              style={styles.modalSearchInput}
              placeholder="جست‌وجوی برند..."
              placeholderTextColor="#999999"
              value={brandSearch}
              onChangeText={setBrandSearch}
              textAlign="right"
            />

            <Pressable
              style={styles.modalOption}
              onPress={() => selectBrand('')}
            >
              <Text style={styles.modalOptionText}>
                همه برندها
              </Text>

              {!filters.brand && (
                <Text style={styles.selectedMark}>
                  ✓
                </Text>
              )}
            </Pressable>

            <ScrollView>
              {brandOptions[category]
                .filter(item =>
                  item.includes(brandSearch.trim())
                )
                .map(brand => (
                  <Pressable
                    key={brand}
                    style={styles.modalOption}
                    onPress={() => selectBrand(brand)}
                  >
                    <Text style={styles.modalOptionText}>
                      {brand}
                    </Text>

                    {filters.brand === brand && (
                      <Text style={styles.selectedMark}>
                        ✓
                      </Text>
                    )}
                  </Pressable>
                ))}
            </ScrollView>

            <Pressable
              style={styles.modalCloseButton}
              onPress={() =>
                setBrandModalVisible(false)
              }
            >
              <Text style={styles.modalCloseText}>
                بستن
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* مودال انتخاب استان */}
      <Modal
        visible={provinceModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() =>
          setProvinceModalVisible(false)
        }
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              انتخاب استان
            </Text>

            <ScrollView>
              <Pressable
                style={styles.modalOption}
                onPress={() => selectProvince('')}
              >
                <Text style={styles.modalOptionText}>
                  همه استان‌ها
                </Text>

                {!filters.province && (
                  <Text style={styles.selectedMark}>
                    ✓
                  </Text>
                )}
              </Pressable>

              {provinceList.map(province => (
                <Pressable
                  key={province}
                  style={styles.modalOption}
                  onPress={() =>
                    selectProvince(province)
                  }
                >
                  <Text style={styles.modalOptionText}>
                    {province}
                  </Text>

                  {filters.province === province && (
                    <Text style={styles.selectedMark}>
                      ✓
                    </Text>
                  )}
                </Pressable>
              ))}
            </ScrollView>

            <Pressable
              style={styles.modalCloseButton}
              onPress={() =>
                setProvinceModalVisible(false)
              }
            >
              <Text style={styles.modalCloseText}>
                بستن
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* مودال انتخاب شهر */}
      <Modal
        visible={cityModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() =>
          setCityModalVisible(false)
        }
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              انتخاب شهر
            </Text>

            <ScrollView>
              <Pressable
                style={styles.modalOption}
                onPress={() => selectCity('')}
              >
                <Text style={styles.modalOptionText}>
                  همه شهرهای استان
                </Text>

                {!filters.city && (
                  <Text style={styles.selectedMark}>
                    ✓
                  </Text>
                )}
              </Pressable>

              {cities.map(city => (
                <Pressable
                  key={city}
                  style={styles.modalOption}
                  onPress={() => selectCity(city)}
                >
                  <Text style={styles.modalOptionText}>
                    {city}
                  </Text>

                  {filters.city === city && (
                    <Text style={styles.selectedMark}>
                      ✓
                    </Text>
                  )}
                </Pressable>
              ))}
            </ScrollView>

            <Pressable
              style={styles.modalCloseButton}
              onPress={() =>
                setCityModalVisible(false)
              }
            >
              <Text style={styles.modalCloseText}>
                بستن
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* گالری تصاویر */}
      <Modal
        visible={galleryVisible}
        transparent={false}
        animationType="fade"
        onRequestClose={closeGallery}
        statusBarTranslucent
      >
        <View style={styles.galleryContainer}>
          <Pressable
            style={styles.galleryCloseButton}
            onPress={closeGallery}
          >
            <Text style={styles.galleryCloseText}>
              ✕
            </Text>
          </Pressable>

          <Text style={styles.galleryCounter}>
            {(galleryIndex + 1).toLocaleString('fa-IR')}
            {' از '}
            {selectedImages.length.toLocaleString('fa-IR')}
          </Text>

          <FlatList
            data={selectedImages}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) =>
              `${item}-${index}`
            }
            initialNumToRender={1}
            getItemLayout={(_, index) => ({
              length: width,
              offset: width * index,
              index,
            })}
            onMomentumScrollEnd={event => {
              const index = Math.round(
                event.nativeEvent.contentOffset.x / width
              );

              setGalleryIndex(index);
            }}
            renderItem={({ item }) => (
              <View
                style={{
                  width,
                  height,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Image
                  source={{ uri: getImageUrl(item) }}
                  style={{
                    width,
                    height: height * 0.75,
                  }}
                  resizeMode="contain"
                />
              </View>
            )}
          />

          <View style={styles.galleryIndicators}>
            {selectedImages.map((_, index) => (
              <View
                key={`${index}`}
                style={[
                  styles.galleryDot,
                  galleryIndex === index &&
                    styles.galleryDotActive,
                ]}
              />
            ))}
          </View>
        </View>
      </Modal>
    </>
  );
}
