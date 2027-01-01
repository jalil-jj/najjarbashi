import React, { useCallback, useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Modal,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';

import {
  router,
  useLocalSearchParams,
  useFocusEffect,
} from 'expo-router';

import * as ImagePicker from 'expo-image-picker';

import {
  iranLocations,
  provinceList,
} from '../../data/iranLocations';

import {
  createAd,
  getMyAdById,
  updateAd,
} from '../../services/adService';

import { getWalletBalance } from '../../services/walletService';
import { getMyProfile } from '../../services/profileService';

import styles from './add.styles';

type Category =
  | 'ARTIFICIAL_WOOD'
  | 'NATURAL_WOOD'
  | 'POWER_TOOL'
  | 'HAND_TOOL';

type AuthStatus = 'checking' | 'authenticated' | 'guest';

type AdForm = {
  brand: string;
  material: string;
  colorCode: string;
  colorName: string;
  design: string;
  thickness: string;
  length: string;
  width: string;
  woodSpecies: string;
  cutType: string;
  toolType: string;
  model: string;
  power: string;
  technicalDetails: string;
  accessories: string;
  quantity: string;
  price: string;
  province: string;
  city: string;
  description: string;
};

const initialForm: AdForm = {
  brand: '',
  material: '',
  colorCode: '',
  colorName: '',
  design: '',
  thickness: '',
  length: '',
  width: '',
  woodSpecies: '',
  cutType: '',
  toolType: '',
  model: '',
  power: '',
  technicalDetails: '',
  accessories: '',
  quantity: '1',
  price: '',
  province: '',
  city: '',
  description: '',
};

const AD_PRICING: Record<Category, number> = {
  ARTIFICIAL_WOOD: 5000,
  NATURAL_WOOD: 5000,
  POWER_TOOL: 10000,
  HAND_TOOL: 7000,
};

const ARVAN_BASE_URL =
  'https://mdf-market-images.s3.ir-central1.arvanstorage.ir/';

const toEnglishDigits = (value: string) =>
  value
    .replace(/[۰-۹]/g, digit =>
      String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)),
    )
    .replace(/[٠-٩]/g, digit =>
      String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)),
    );

// قالب‌بندی قیمت با جداکننده سه‌رقمی
const formatPrice = (value: string) => {
  const digits = toEnglishDigits(value).replace(/[^\d]/g, '');
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

const getImageUrl = (path: string) => {
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }

  return `${ARVAN_BASE_URL}${path.replace(/^\/+/, '')}`;
};

export default function AddScreen() {
  const { editId } = useLocalSearchParams<{ editId?: string }>();

  const isEditMode = Boolean(editId);

  const [authStatus, setAuthStatus] = useState<AuthStatus>('checking');

  const [category, setCategory] = useState<Category | null>(null);
  const [condition, setCondition] = useState('NEW');

  const [form, setForm] = useState<AdForm>(initialForm);

  const [provinceModalVisible, setProvinceModalVisible] = useState(false);
  const [cityModalVisible, setCityModalVisible] = useState(false);

  const [walletBalance, setWalletBalance] = useState(0);
  const [freeAdsRemaining, setFreeAdsRemaining] = useState(3);
  const [walletLoading, setWalletLoading] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingAd, setIsLoadingAd] = useState(isEditMode);

  const [selectedImages, setSelectedImages] = useState<
    ImagePicker.ImagePickerAsset[]
  >([]);

  const [existingImages, setExistingImages] = useState<string[]>([]);

  // نمایش پیام ورود به حساب کاربری
  const showLoginAlert = useCallback(() => {
    Alert.alert(
      'ورود به حساب کاربری',
      'برای ثبت یا ویرایش آگهی ابتدا باید وارد حساب کاربری شوی.',
      [
        {
          text: 'انصراف',
          style: 'cancel',
          onPress: () => router.replace('/tabs' as any),
        },
        {
          text: 'رفتن به ورود',
          onPress: () => router.replace('/login' as any),
        },
      ],
      {
        cancelable: false,
      },
    );
  }, []);

  // بررسی ورود کاربر هنگام باز شدن صفحه
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const checkAuthentication = async () => {
        setAuthStatus('checking');

        try {
          const customer = await getMyProfile();

          if (!isActive) return;

          if (customer) {
            setAuthStatus('authenticated');
          } else {
            setAuthStatus('guest');
            showLoginAlert();
          }
        } catch (error: any) {
          if (!isActive) return;

          const status = error.response?.status;

          setAuthStatus('guest');

          if (status === 401 || status === 403) {
            showLoginAlert();
          } else {
            Alert.alert(
              'خطا در بررسی حساب',
              'ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کن.',
              [
                {
                  text: 'بازگشت',
                  onPress: () => router.replace('/tabs' as any),
                },
              ],
              {
                cancelable: false,
              },
            );
          }
        }
      };

      checkAuthentication();

      return () => {
        isActive = false;
      };
    }, [showLoginAlert]),
  );

  const estimatedAdFee = !category
    ? 0
    : freeAdsRemaining > 0
      ? 0
      : AD_PRICING[category];

  const hasEnoughBalance = walletBalance >= estimatedAdFee;

  // به‌روزرسانی فیلدهای فرم
  const updateField = (field: keyof AdForm, value: string) => {
    setForm(previous => ({
      ...previous,
      [field]: value,
    }));
  };

  // دریافت اطلاعات آگهی برای ویرایش
  const loadAdForEdit = useCallback(async () => {
    if (!editId) return;

    try {
      setIsLoadingAd(true);

      const response = await getMyAdById(editId);
      const ad = response.ad ?? response;

      if (!ad) {
        throw new Error('اطلاعات آگهی دریافت نشد.');
      }

      setCategory(ad.category as Category);
      setCondition(ad.condition || 'NEW');

      setForm({
        brand: ad.brand ?? '',
        material: ad.material ?? '',
        colorCode: ad.color?.code ?? '',
        colorName: ad.color?.name ?? '',
        design: ad.design ?? '',
        thickness: String(ad.thickness ?? ''),
        length: String(ad.length ?? ''),
        width: String(ad.width ?? ''),
        woodSpecies: ad.woodSpecies ?? '',
        cutType: ad.cutType ?? '',
        toolType: ad.toolType ?? '',
        model: ad.model ?? '',
        power: ad.power ?? '',
        technicalDetails: ad.technicalDetails ?? '',
        accessories: ad.accessories ?? '',
        quantity: String(ad.quantity ?? 1),
        price: String(ad.price ?? ''),
        province: ad.province ?? '',
        city: ad.city ?? '',
        description: ad.description ?? '',
      });

      setExistingImages(
        Array.isArray(ad.images) ? ad.images : [],
      );
    } catch (error: any) {
      console.log('LOAD AD FOR EDIT ERROR:', error);

      Alert.alert(
        'خطا',
        error.response?.data?.message ||
          error.message ||
          'دریافت اطلاعات آگهی انجام نشد.',
        [
          {
            text: 'بازگشت',
            onPress: () => router.back(),
          },
        ],
      );
    } finally {
      setIsLoadingAd(false);
    }
  }, [editId]);

  // دریافت اطلاعات کیف پول
  const loadWalletInfo = useCallback(async () => {
    if (isEditMode) {
      setWalletLoading(false);
      return;
    }

    try {
      setWalletLoading(true);

      const data = await getWalletBalance();

      setWalletBalance(data.balance ?? 0);
      setFreeAdsRemaining(data.freeAdsRemaining ?? 0);
    } catch (error) {
      console.log('WALLET INFO ERROR:', error);

      Alert.alert(
        'خطا',
        'دریافت اطلاعات کیف پول انجام نشد.',
      );
    } finally {
      setWalletLoading(false);
    }
  }, [isEditMode]);

  // دریافت اطلاعات آگهی پس از تأیید ورود
  useEffect(() => {
    if (authStatus !== 'authenticated') return;

    if (isEditMode) {
      loadAdForEdit();
    }
  }, [authStatus, isEditMode, loadAdForEdit]);

  // دریافت موجودی پس از تأیید ورود
  useEffect(() => {
    if (authStatus !== 'authenticated') return;

    loadWalletInfo();
  }, [authStatus, loadWalletInfo]);

  // انتخاب تصاویر
  const pickImages = async () => {
    if (isEditMode) {
      Alert.alert(
        'تصاویر آگهی',
        'تصاویر قبلی در ویرایش حفظ می‌شوند. امکان تغییر تصاویر هنوز به بخش ویرایش اضافه نشده است.',
      );

      return;
    }

    const remainingSlots = 5 - selectedImages.length;

    if (remainingSlots <= 0) {
      Alert.alert(
        'تعداد تصاویر',
        'حداکثر می‌توانی ۵ عکس انتخاب کنی.',
      );

      return;
    }

    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'دسترسی به گالری',
          'برای انتخاب عکس، اجازه دسترسی به گالری را فعال کن.',
        );

        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsMultipleSelection: true,
        selectionLimit: remainingSlots,
        quality: 0.8,
      });

      if (!result.canceled && result.assets.length > 0) {
        setSelectedImages(previous => [
          ...previous,
          ...result.assets.slice(0, remainingSlots),
        ]);
      }
    } catch (error) {
      console.log('IMAGE PICKER ERROR:', error);

      Alert.alert(
        'خطا',
        'هنگام باز کردن گالری مشکلی پیش آمد.',
      );
    }
  };

  // حذف تصویر انتخاب‌شده
  const removeImage = (uri: string) => {
    setSelectedImages(previous =>
      previous.filter(image => image.uri !== uri),
    );
  };

  // انتخاب استان
  const selectProvince = (province: string) => {
    setForm(previous => ({
      ...previous,
      province,
      city: '',
    }));

    setProvinceModalVisible(false);
  };

  // انتخاب شهر
  const selectCity = (city: string) => {
    updateField('city', city);
    setCityModalVisible(false);
  };

  // ساخت ورودی فرم
  const renderInput = (
    label: string,
    field: keyof AdForm,
    placeholder: string,
    numeric = false,
  ) => (
    <View style={styles.inputGroup} key={field}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={styles.input}
        value={
          field === 'price'
            ? formatPrice(form[field])
            : form[field]
        }
        onChangeText={value => {
          if (field === 'price') {
            updateField(
              field,
              toEnglishDigits(value).replace(/[^\d]/g, ''),
            );
          } else {
            updateField(field, value);
          }
        }}
        placeholder={placeholder}
        placeholderTextColor="#999999"
        keyboardType={numeric ? 'numeric' : 'default'}
        textAlign="right"
        editable={!isSubmitting}
      />
    </View>
  );

  // دسته‌بندی‌ها
  const categories = [
    {
      value: 'ARTIFICIAL_WOOD' as Category,
      title: 'چوب مصنوعی',
      description: 'MDF، نئوپان، لترون و...',
      icon: '▤',
    },
    {
      value: 'NATURAL_WOOD' as Category,
      title: 'چوب طبیعی',
      description: 'انواع چوب طبیعی',
      icon: '🌳',
    },
    {
      value: 'POWER_TOOL' as Category,
      title: 'ابزار برقی',
      description: 'دریل، فرز، اره و...',
      icon: '⚙',
    },
    {
      value: 'HAND_TOOL' as Category,
      title: 'ابزار غیر برقی',
      description: 'انواع ابزار دستی',
      icon: '🔧',
    },
  ];

  // فرم اختصاصی هر دسته
  const renderCategoryForm = () => {
    switch (category) {
      case 'ARTIFICIAL_WOOD':
        return (
          <>
            <Text style={styles.sectionTitle}>
              مشخصات چوب مصنوعی
            </Text>

            {renderInput('جنس متریال', 'material', 'مثلاً MDF یا لترون')}
            {renderInput('برند', 'brand', 'مثلاً پاک‌چوب')}
            {renderInput('کد رنگ', 'colorCode', 'کد دقیق رنگ')}
            {renderInput('نام رنگ', 'colorName', 'مثلاً سفید')}
            {renderInput('طرح', 'design', 'مثلاً بلوط یا سیمانی')}
            {renderInput('ضخامت (میلی‌متر)', 'thickness', 'مثلاً ۱۶', true)}

            <Text style={styles.sectionTitle}>ابعاد</Text>

            <View style={styles.row}>
              <View style={styles.halfInput}>
                {renderInput('طول (سانتی‌متر)', 'length', 'مثلاً ۳۶۶', true)}
              </View>

              <View style={styles.halfInput}>
                {renderInput('عرض (سانتی‌متر)', 'width', 'مثلاً ۱۸۳', true)}
              </View>
            </View>
          </>
        );

      case 'NATURAL_WOOD':
        return (
          <>
            <Text style={styles.sectionTitle}>
              مشخصات چوب طبیعی
            </Text>

            {renderInput('نوع چوب', 'woodSpecies', 'مثلاً راش، گردو، بلوط')}
            {renderInput('نوع برش', 'cutType', 'مثلاً الوار یا تخته')}
            {renderInput('ضخامت (میلی‌متر)', 'thickness', 'مثلاً ۳۰', true)}
            {renderInput('طول (سانتی‌متر)', 'length', 'طول چوب', true)}
            {renderInput('عرض (سانتی‌متر)', 'width', 'عرض چوب', true)}
            {renderInput('برند یا تولیدکننده', 'brand', 'اختیاری')}
          </>
        );

      case 'POWER_TOOL':
        return (
          <>
            <Text style={styles.sectionTitle}>
              مشخصات ابزار برقی
            </Text>

            {renderInput('نوع ابزار', 'toolType', 'مثلاً دریل یا اره برقی')}
            {renderInput('برند', 'brand', 'مثلاً بوش')}
            {renderInput('مدل', 'model', 'مدل دستگاه')}
            {renderInput('توان دستگاه', 'power', 'مثلاً ۸۰۰ وات')}
            {renderInput('مشخصات فنی', 'technicalDetails', 'مشخصات دستگاه')}
            {renderInput('لوازم همراه', 'accessories', 'مثلاً کیف یا متعلقات')}
          </>
        );

      case 'HAND_TOOL':
        return (
          <>
            <Text style={styles.sectionTitle}>
              مشخصات ابزار دستی
            </Text>

            {renderInput('نوع ابزار', 'toolType', 'مثلاً چکش یا گیره')}
            {renderInput('برند', 'brand', 'برند ابزار')}
            {renderInput('مدل', 'model', 'مدل ابزار')}
            {renderInput('مشخصات ابزار', 'technicalDetails', 'مشخصات محصول')}
          </>
        );

      default:
        return null;
    }
  };

  // اعتبارسنجی فرم
  const validateForm = () => {
    if (!category) {
      Alert.alert(
        'انتخاب دسته‌بندی',
        'ابتدا دسته محصول را انتخاب کن.',
      );

      return false;
    }

    if (!form.province || !form.city) {
      Alert.alert(
        'موقعیت مکانی',
        'استان و شهر را انتخاب کن.',
      );

      return false;
    }

    const requiredFields: Array<[keyof AdForm, string]> = [];

    if (category === 'ARTIFICIAL_WOOD') {
      requiredFields.push(
        ['material', 'جنس متریال'],
        ['colorCode', 'کد رنگ'],
        ['colorName', 'نام رنگ'],
        ['design', 'طرح'],
        ['thickness', 'ضخامت'],
        ['length', 'طول'],
        ['width', 'عرض'],
      );
    }

    if (category === 'NATURAL_WOOD') {
      requiredFields.push(
        ['woodSpecies', 'نوع چوب'],
        ['thickness', 'ضخامت'],
        ['length', 'طول'],
        ['width', 'عرض'],
      );
    }

    if (
      category === 'POWER_TOOL' ||
      category === 'HAND_TOOL'
    ) {
      requiredFields.push(['toolType', 'نوع ابزار']);
    }

    for (const [field, label] of requiredFields) {
      if (!form[field].trim()) {
        Alert.alert(
          'اطلاعات ناقص',
          `لطفاً فیلد ${label} را تکمیل کن.`,
        );

        return false;
      }
    }

    const price = Number(
      toEnglishDigits(form.price).replace(/,/g, ''),
    );
    const quantity = Number(toEnglishDigits(form.quantity));

    if (
      !form.price.trim() ||
      !Number.isFinite(price) ||
      price < 0
    ) {
      Alert.alert(
        'قیمت نامعتبر',
        'لطفاً قیمت معتبر وارد کن.',
      );

      return false;
    }

    if (
      !form.quantity.trim() ||
      !Number.isFinite(quantity) ||
      quantity < 1
    ) {
      Alert.alert(
        'تعداد نامعتبر',
        'تعداد باید حداقل ۱ باشد.',
      );

      return false;
    }

    if (
      category === 'ARTIFICIAL_WOOD' ||
      category === 'NATURAL_WOOD'
    ) {
      const numericFields: Array<[keyof AdForm, string]> = [
        ['thickness', 'ضخامت'],
        ['length', 'طول'],
        ['width', 'عرض'],
      ];

      for (const [field, label] of numericFields) {
        const value = Number(toEnglishDigits(form[field]));

        if (!Number.isFinite(value) || value < 1) {
          Alert.alert(
            'مقدار نامعتبر',
            `${label} باید عددی معتبر و حداقل ۱ باشد.`,
          );

          return false;
        }
      }
    }

    return true;
  };

  // ساخت اطلاعات قابل ارسال
  const buildAdData = () => {
    const data: Record<string, any> = {
      category,

      woodType:
        category === 'NATURAL_WOOD'
          ? 'NATURAL'
          : 'ARTIFICIAL',

      condition,
      brand: form.brand.trim(),
      quantity: toEnglishDigits(form.quantity),
      price: toEnglishDigits(form.price).replace(/,/g, ''),
      description: form.description.trim(),
      province: form.province,
      city: form.city,

      material: form.material.trim(),
      design: form.design.trim(),

      color: {
        code: toEnglishDigits(form.colorCode.trim()),
        name: form.colorName.trim(),
      },

      woodSpecies: form.woodSpecies.trim(),
      cutType: form.cutType.trim(),

      toolType: form.toolType.trim(),
      model: form.model.trim(),
      power: form.power.trim(),
      technicalDetails: form.technicalDetails.trim(),
      accessories: form.accessories.trim(),

      thickness: toEnglishDigits(form.thickness),
      length: toEnglishDigits(form.length),
      width: toEnglishDigits(form.width),
    };

    return data;
  };

  // ارسال فرم
  const handleSubmit = async () => {
    if (
      authStatus !== 'authenticated' ||
      isSubmitting ||
      isLoadingAd
    ) {
      return;
    }

    if (!validateForm()) return;

    if (!isEditMode) {
      if (walletLoading) {
        Alert.alert(
          'لطفاً صبر کن',
          'اطلاعات کیف پول هنوز دریافت نشده است.',
        );

        return;
      }

      if (
        estimatedAdFee > 0 &&
        walletBalance < estimatedAdFee
      ) {
        Alert.alert(
          'موجودی کافی نیست',
          `برای ثبت این آگهی به ${estimatedAdFee.toLocaleString('fa-IR')} تومان نیاز داری.`,
          [
            {
              text: 'متوجه شدم',
              style: 'cancel',
            },
            {
              text: 'رفتن به کیف پول',
              onPress: () => router.push('/wallet' as any),
            },
          ],
        );

        return;
      }
    }

    try {
      setIsSubmitting(true);

      const data = buildAdData();

      // ویرایش آگهی قبلی
      if (isEditMode && editId) {
        const response = await updateAd(editId, data);

        Alert.alert(
          'ارسال موفق',
          response.message ||
            'آگهی اصلاح شد و برای بررسی مجدد ارسال شد.',
          [
            {
              text: 'باشه',
              onPress: () =>
                router.replace('/tabs/my-ads' as any),
            },
          ],
        );

        return;
      }

      // ثبت آگهی جدید
      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        if (
          value === undefined ||
          value === null ||
          value === ''
        ) {
          return;
        }

        if (key === 'color') {
          formData.append('color', JSON.stringify(value));
        } else {
          formData.append(key, String(value));
        }
      });

      const timestamp = Date.now();

      selectedImages.forEach((asset, index) => {
        const uri = asset.uri;

        const extension =
          uri.split('.').pop()?.split('?')[0] || 'jpg';

        const mimeType =
          asset.mimeType ||
          (extension.toLowerCase() === 'png'
            ? 'image/png'
            : 'image/jpeg');

        formData.append(
          'images',
          {
            uri,
            name:
              asset.fileName ||
              `ad-${timestamp}-${index}.${extension}`,
            type: mimeType,
          } as any,
        );
      });

      const response = await createAd(formData);

      Alert.alert(
        'ثبت موفق',
        response.message || 'آگهی با موفقیت ثبت شد.',
      );

      setCategory(null);
      setCondition('NEW');
      setForm({ ...initialForm });
      setSelectedImages([]);
      setExistingImages([]);

      loadWalletInfo();
    } catch (error: any) {
      console.log('AD SUBMIT ERROR:', error);
      console.log('AD SUBMIT RESPONSE:', error.response?.data);

      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        'هنگام ارسال آگهی مشکلی پیش آمد.';

      Alert.alert(
        isEditMode
          ? 'خطا در ویرایش آگهی'
          : 'خطا در ثبت آگهی',
        message,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const cities = form.province
    ? iranLocations[form.province] || []
    : [];

  // وضعیت بررسی حساب
  if (authStatus === 'checking') {
    return (
      <View style={styles.screen}>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ActivityIndicator
            size="large"
            color="#245B45"
          />

          <Text style={{ marginTop: 12 }}>
            در حال بررسی حساب کاربری...
          </Text>
        </View>
      </View>
    );
  }

  // جلوگیری از نمایش فرم به مهمان
  if (authStatus === 'guest') {
    return null;
  }

  // بارگذاری اطلاعات آگهی
  if (isLoadingAd) {
    return (
      <View style={styles.screen}>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ActivityIndicator
            size="large"
            color="#245B45"
          />

          <Text style={{ marginTop: 12 }}>
            در حال دریافت اطلاعات آگهی...
          </Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>
        {isEditMode ? 'ویرایش آگهی ردشده' : 'ثبت آگهی جدید'}
      </Text>

      <Text style={styles.subtitle}>
        {isEditMode
          ? 'اطلاعات قبلی آگهی نمایش داده شده است. هر فیلدی را خواستی اصلاح کن.'
          : 'ابتدا دسته محصولت رو انتخاب کن.'}
      </Text>

      {/* دسته‌بندی */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          ۱. دسته‌بندی محصول
        </Text>

        <View style={styles.categoryGrid}>
          {categories.map(item => (
            <Pressable
              key={item.value}
              style={[
                styles.categoryCard,
                category === item.value && styles.selectedOption,
              ]}
              onPress={() =>
                !isEditMode && setCategory(item.value)
              }
              disabled={isSubmitting || isEditMode}
            >
              <Text style={styles.optionIcon}>
                {item.icon}
              </Text>

              <Text style={styles.optionTitle}>
                {item.title}
              </Text>

              <Text style={styles.optionDescription}>
                {item.description}
              </Text>

              {category === item.value && (
                <Text style={styles.selectedText}>
                  ✓ انتخاب شده
                </Text>
              )}
            </Pressable>
          ))}
        </View>
      </View>

      {category && (
        <>
          {/* هزینه ثبت */}
          {!isEditMode && (
            <View style={styles.feeCard}>
              <Text style={styles.feeTitle}>
                هزینه ثبت این آگهی
              </Text>

              {walletLoading ? (
                <ActivityIndicator color="#245B45" />
              ) : (
                <>
                  <Text style={styles.feeAmount}>
                    {estimatedAdFee === 0
                      ? 'رایگان'
                      : `${estimatedAdFee.toLocaleString('fa-IR')} تومان`}
                  </Text>

                  <Text style={styles.feeDescription}>
                    {estimatedAdFee === 0
                      ? `از ${freeAdsRemaining} آگهی رایگان باقی‌مانده استفاده می‌شود.`
                      : hasEnoughBalance
                        ? 'مبلغ پس از تأیید آگهی توسط مدیر کسر می‌شود.'
                        : `موجودی کیف پول کافی نیست. موجودی فعلی: ${walletBalance.toLocaleString('fa-IR')} تومان`}
                  </Text>
                </>
              )}
            </View>
          )}

          {/* هزینه ویرایش */}
          {isEditMode && (
            <View style={styles.feeCard}>
              <Text style={styles.feeTitle}>
                هزینه ویرایش
              </Text>

              <Text style={styles.feeAmount}>
                رایگان
              </Text>

              <Text style={styles.feeDescription}>
                ویرایش آگهی ردشده هزینه یا سهمیه جدیدی مصرف نمی‌کند.
              </Text>
            </View>
          )}

          {/* وضعیت کالا */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              ۲. وضعیت محصول
            </Text>

            <View style={styles.row}>
              {[
                { value: 'NEW', title: 'نو' },
                { value: 'USED', title: 'دست‌دوم' },
              ].map(item => (
                <Pressable
                  key={item.value}
                  style={[
                    styles.conditionCard,
                    condition === item.value &&
                      styles.selectedOption,
                  ]}
                  onPress={() => setCondition(item.value)}
                  disabled={isSubmitting}
                >
                  <Text style={styles.optionTitle}>
                    {item.title}
                  </Text>

                  {condition === item.value && (
                    <Text style={styles.selectedText}>
                      ✓ انتخاب شده
                    </Text>
                  )}
                </Pressable>
              ))}
            </View>
          </View>

          {/* مشخصات اختصاصی */}
          <View style={styles.section}>
            {renderCategoryForm()}
          </View>

          {/* اطلاعات فروش */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              اطلاعات فروش
            </Text>

            {renderInput(
              'تعداد',
              'quantity',
              'تعداد محصول',
              true,
            )}

            {renderInput(
              'قیمت کل (تومان)',
              'price',
              'قیمت موردنظر',
              true,
            )}

            <View style={styles.inputGroup}>
              <Text style={styles.label}>استان</Text>

              <Pressable
                style={styles.dropdown}
                onPress={() =>
                  setProvinceModalVisible(true)
                }
                disabled={isSubmitting}
              >
                <Text style={styles.dropdownText}>
                  {form.province || 'استان را انتخاب کن'}
                </Text>

                <Text style={styles.dropdownArrow}>
                  ⌄
                </Text>
              </Pressable>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>شهرستان</Text>

              <Pressable
                style={[
                  styles.dropdown,
                  !form.province && styles.disabledDropdown,
                ]}
                disabled={!form.province || isSubmitting}
                onPress={() =>
                  setCityModalVisible(true)
                }
              >
                <Text style={styles.dropdownText}>
                  {form.city ||
                    (form.province
                      ? 'شهرستان را انتخاب کن'
                      : 'ابتدا استان را انتخاب کن')}
                </Text>

                <Text style={styles.dropdownArrow}>
                  ⌄
                </Text>
              </Pressable>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                توضیحات محصول
              </Text>

              <TextInput
                style={[
                  styles.input,
                  styles.descriptionInput,
                ]}
                value={form.description}
                onChangeText={value =>
                  updateField('description', value)
                }
                placeholder="توضیحات بیشتری درباره محصول بنویس..."
                placeholderTextColor="#999999"
                multiline
                textAlign="right"
                textAlignVertical="top"
                editable={!isSubmitting}
              />
            </View>
          </View>

          {/* تصاویر قبلی */}
          {isEditMode && existingImages.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                تصاویر فعلی آگهی
              </Text>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.imageList}
              >
                {existingImages.map((path, index) => (
                  <View
                    key={`${path}-${index}`}
                    style={styles.imageItem}
                  >
                    <Image
                      source={{ uri: getImageUrl(path) }}
                      style={styles.previewImage}
                    />

                    <Text style={styles.imageNumber}>
                      عکس {index + 1}
                    </Text>
                  </View>
                ))}
              </ScrollView>
            </View>
          )}

          {/* تصاویر آگهی جدید */}
          {!isEditMode && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                تصاویر محصول ({selectedImages.length}/۵)
              </Text>

              <Pressable
                style={styles.imagePlaceholder}
                onPress={pickImages}
                disabled={isSubmitting}
              >
                <Text style={styles.imageIcon}>＋</Text>

                <Text style={styles.imageText}>
                  افزودن تصاویر محصول
                </Text>

                <Text style={styles.imageHint}>
                  برای انتخاب عکس از گالری لمس کن
                </Text>
              </Pressable>

              {selectedImages.length > 0 && (
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.imageList}
                >
                  {selectedImages.map((item, index) => (
                    <View
                      key={item.uri}
                      style={styles.imageItem}
                    >
                      <Image
                        source={{ uri: item.uri }}
                        style={styles.previewImage}
                      />

                      <Pressable
                        style={styles.removeImageButton}
                        onPress={() => removeImage(item.uri)}
                        disabled={isSubmitting}
                      >
                        <Text style={styles.removeImageText}>
                          ×
                        </Text>
                      </Pressable>

                      <Text style={styles.imageNumber}>
                        عکس {index + 1}
                      </Text>
                    </View>
                  ))}
                </ScrollView>
              )}
            </View>
          )}

          {/* دکمه نهایی */}
          <Pressable
            style={[
              styles.submitButton,
              isSubmitting && { opacity: 0.6 },
            ]}
            onPress={handleSubmit}
            disabled={isSubmitting || isLoadingAd}
          >
            {isSubmitting ? (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <ActivityIndicator color="#FFFFFF" />

                <Text style={styles.submitText}>
                  در حال ارسال...
                </Text>
              </View>
            ) : (
              <Text style={styles.submitText}>
                {isEditMode
                  ? 'ذخیره اصلاحات و ارسال مجدد'
                  : 'ثبت آگهی'}
              </Text>
            )}
          </Pressable>

          <Text style={styles.footerText}>
            لطفاً قبل از ارسال، مشخصات محصول را بررسی کن.
          </Text>
        </>
      )}

      {/* انتخاب استان */}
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
              {provinceList.map(province => (
                <Pressable
                  key={province}
                  style={styles.modalOption}
                  onPress={() => selectProvince(province)}
                >
                  <Text style={styles.modalOptionText}>
                    {province}
                  </Text>

                  {form.province === province && (
                    <Text style={styles.selectedText}>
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

      {/* انتخاب شهر */}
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
              انتخاب شهرستان {form.province}
            </Text>

            <ScrollView>
              {cities.map(city => (
                <Pressable
                  key={city}
                  style={styles.modalOption}
                  onPress={() => selectCity(city)}
                >
                  <Text style={styles.modalOptionText}>
                    {city}
                  </Text>

                  {form.city === city && (
                    <Text style={styles.selectedText}>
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
    </ScrollView>
  );
}