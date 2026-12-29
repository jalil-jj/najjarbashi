import { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
  ActivityIndicator,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { router } from 'expo-router';

import api from '../services/api';
import { iranLocations, provinceList } from '../data/iranLocations';
import { saveToken } from '../services/tokenService';

import { styles } from './register.styles';

export default function RegisterScreen() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    password: '',
    confirmPassword: '',
    province: '',
    city: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [provinceModalVisible, setProvinceModalVisible] =
    useState(false);

  const [cityModalVisible, setCityModalVisible] =
    useState(false);

  const updateField = (
    field: keyof typeof form,
    value: string
  ) => {
    setForm(previous => ({
      ...previous,
      [field]: value,
    }));
  };

  // فهرست شهرهای استان انتخاب‌شده
  const cities = form.province
    ? iranLocations[form.province] || []
    : [];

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

  // ثبت‌نام کاربر
  const handleRegister = async () => {
    if (loading) return;

    const {
      firstName,
      lastName,
      phone,
      password,
      confirmPassword,
      province,
      city,
    } = form;

    // بررسی تکمیل فیلدها
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !phone.trim() ||
      !password ||
      !confirmPassword ||
      !province.trim() ||
      !city.trim()
    ) {
      Alert.alert(
        'خطا',
        'لطفاً تمام فیلدها را تکمیل کن.'
      );

      return;
    }

    // بررسی شماره موبایل
    if (!/^09\d{9}$/.test(phone)) {
      Alert.alert(
        'شماره نامعتبر',
        'شماره موبایل باید با 09 شروع شود و ۱۱ رقم باشد.'
      );

      return;
    }

    // بررسی طول رمز عبور
    if (password.length < 8) {
      Alert.alert(
        'رمز عبور ضعیف',
        'رمز عبور باید حداقل ۸ کاراکتر باشد.'
      );

      return;
    }

    // بررسی تطابق رمز عبور
    if (password !== confirmPassword) {
      Alert.alert(
        'خطا',
        'رمز عبور و تکرار آن یکسان نیستند.'
      );

      return;
    }

    try {
      setLoading(true);

      const response = await api.post(
        '/customers/register',
        {
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          phone,
          password,
          confirmPassword,
          province: province.trim(),
          city: city.trim(),
        }
      );

      const token = response.data.token;

      if (!token) {
        throw new Error(
          'توکن ورود از سرور دریافت نشد.'
        );
      }

      // ذخیره توکن
      await saveToken(token);

      // انتقال به صفحه اصلی
      router.replace('/tabs' as any);

    } catch (error: any) {
      console.log(
        'Register Error:',
        error.response?.data || error.message
      );

      const message =
        error.response?.data?.message ||
        error.message ||
        'ارتباط با سرور برقرار نشد. دوباره تلاش کن.';

      Alert.alert(
        'خطا در ثبت‌نام',
        message
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={
          Platform.OS === 'ios' ? 'padding' : 'height'
        }
      >
        <ScrollView
          style={styles.screen}
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* لوگو */}
          <View style={styles.logoBox}>
            <Text style={styles.logoIcon}>▤</Text>
          </View>

          <Text style={styles.appName}>
            بازار MDF
          </Text>

          <Text style={styles.subtitle}>
            به خانواده بازار MDF خوش اومدی!
          </Text>

          {/* فرم ثبت‌نام */}
          <View style={styles.formCard}>
            <Text style={styles.title}>
              ساخت حساب کاربری
            </Text>

            <Text style={styles.description}>
              برای شروع خرید و فروش، اطلاعاتت رو وارد کن.
            </Text>

            {/* نام */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                نام
              </Text>

              <TextInput
                style={styles.input}
                placeholder="نام خودت رو وارد کن"
                placeholderTextColor="#999"
                value={form.firstName}
                onChangeText={value =>
                  updateField('firstName', value)
                }
                textAlign="right"
              />
            </View>

            {/* نام خانوادگی */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                نام خانوادگی
              </Text>

              <TextInput
                style={styles.input}
                placeholder="نام خانوادگی خودت رو وارد کن"
                placeholderTextColor="#999"
                value={form.lastName}
                onChangeText={value =>
                  updateField('lastName', value)
                }
                textAlign="right"
              />
            </View>

            {/* شماره موبایل */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                شماره موبایل
              </Text>

              <TextInput
                style={styles.input}
                placeholder="09123456789"
                placeholderTextColor="#999"
                value={form.phone}
                onChangeText={value =>
                  updateField(
                    'phone',
                    value.replace(/[^0-9]/g, '').slice(0, 11)
                  )
                }
                keyboardType="phone-pad"
                maxLength={11}
                textAlign="right"
              />
            </View>

            {/* انتخاب استان */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                استان
              </Text>

              <Pressable
                style={styles.locationSelector}
                onPress={() =>
                  setProvinceModalVisible(true)
                }
              >
                <Text
                  style={[
                    styles.locationSelectorText,
                    !form.province &&
                      styles.locationPlaceholder,
                  ]}
                >
                  {form.province ||
                    'استان خودت رو انتخاب کن'}
                </Text>

                <Text style={styles.dropdownArrow}>
                  ⌄
                </Text>
              </Pressable>
            </View>

            {/* انتخاب شهر */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                شهرستان
              </Text>

              <Pressable
                style={[
                  styles.locationSelector,
                  !form.province &&
                    styles.locationSelectorDisabled,
                ]}
                disabled={!form.province}
                onPress={() =>
                  setCityModalVisible(true)
                }
              >
                <Text
                  style={[
                    styles.locationSelectorText,
                    !form.city &&
                      styles.locationPlaceholder,
                  ]}
                >
                  {form.city ||
                    (form.province
                      ? 'شهر خودت رو انتخاب کن'
                      : 'ابتدا استان رو انتخاب کن')}
                </Text>

                <Text style={styles.dropdownArrow}>
                  ⌄
                </Text>
              </Pressable>
            </View>

            {/* رمز عبور */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                رمز عبور
              </Text>

              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="حداقل ۸ کاراکتر"
                  placeholderTextColor="#999"
                  value={form.password}
                  onChangeText={value =>
                    updateField('password', value)
                  }
                  secureTextEntry={!showPassword}
                  textAlign="right"
                />

                <Pressable
                  onPress={() =>
                    setShowPassword(previous => !previous)
                  }
                >
                  <Text style={styles.showPassword}>
                    {showPassword ? 'پنهان' : 'نمایش'}
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* تکرار رمز عبور */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                تکرار رمز عبور
              </Text>

              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="رمز عبور رو دوباره وارد کن"
                  placeholderTextColor="#999"
                  value={form.confirmPassword}
                  onChangeText={value =>
                    updateField('confirmPassword', value)
                  }
                  secureTextEntry={!showConfirmPassword}
                  textAlign="right"
                />

                <Pressable
                  onPress={() =>
                    setShowConfirmPassword(previous => !previous)
                  }
                >
                  <Text style={styles.showPassword}>
                    {showConfirmPassword ? 'پنهان' : 'نمایش'}
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* دکمه ثبت‌نام */}
            <Pressable
              style={[
                styles.registerButton,
                loading && styles.disabledButton,
              ]}
              onPress={handleRegister}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.registerButtonText}>
                  ساخت حساب کاربری
                </Text>
              )}
            </Pressable>

            {/* ورود به حساب */}
            <View style={styles.loginRow}>
              <Pressable
                onPress={() => router.push('/login')}
              >
                <Text style={styles.loginLink}>
                  وارد شو
                </Text>
              </Pressable>

              <Text style={styles.loginText}>
                قبلاً ثبت‌نام کردی؟
              </Text>
            </View>
          </View>

          <Text style={styles.footer}>
            با ساخت حساب، می‌تونی آگهی‌های MDF خودت رو مدیریت کنی.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* مودال انتخاب استان */}
      <Modal
        visible={provinceModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() =>
          setProvinceModalVisible(false)
        }
        statusBarTranslucent
      >
        <View style={styles.modalOverlay}>
          <Pressable
            style={styles.modalBackdrop}
            onPress={() =>
              setProvinceModalVisible(false)
            }
          />

          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              انتخاب استان
            </Text>

            <ScrollView
              style={styles.modalList}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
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

                  {form.province === province && (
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
        statusBarTranslucent
      >
        <View style={styles.modalOverlay}>
          <Pressable
            style={styles.modalBackdrop}
            onPress={() =>
              setCityModalVisible(false)
            }
          />

          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              انتخاب شهر
            </Text>

            <Text style={styles.modalSubtitle}>
              استان {form.province}
            </Text>

            <ScrollView
              style={styles.modalList}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {cities.map(city => (
                <Pressable
                  key={city}
                  style={styles.modalOption}
                  onPress={() =>
                    selectCity(city)
                  }
                >
                  <Text style={styles.modalOptionText}>
                    {city}
                  </Text>

                  {form.city === city && (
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
    </>
  );
}