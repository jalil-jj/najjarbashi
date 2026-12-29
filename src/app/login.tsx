import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { router } from 'expo-router';
import api from '../services/api';
import { saveToken } from '../services/tokenService';
import { styles } from './login.styles';

export default function LoginScreen() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!phone.trim() || !password) {
      Alert.alert('خطا', 'لطفاً شماره موبایل و رمز عبور را وارد کن.');
      return;
    }

    if (!/^09\d{9}$/.test(phone)) {
      Alert.alert(
        'شماره نامعتبر',
        'شماره موبایل باید ۱۱ رقم و با 09 شروع شود.'
      );
      return;
    }

    try {
      setLoading(true);

      const response = await api.post('/customers/login', {
        phone,
        password,
      });

      const token = response.data.token;

      if (!token) {
        throw new Error('Token not received from server');
      }

      await saveToken(token);

      console.log('LOGIN SUCCESS');

      // انتقال مستقیم به صفحه اصلی پس از ورود موفق
      router.replace('/tabs' as any);
    } catch (error: any) {
      console.log(
        'LOGIN ERROR:',
        error.response?.data || error.message
      );

      if (error.response?.status === 401) {
        Alert.alert(
          'ورود ناموفق',
          'شماره موبایل یا رمز عبور اشتباه است.'
        );
      } else {
        Alert.alert(
          'خطا',
          error.response?.data?.message ||
            'ارتباط با سرور برقرار نشد. دوباره تلاش کن.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.logoBox}>
        <Text style={styles.logoIcon}>▤</Text>
      </View>

      <Text style={styles.appName}>بازار MDF</Text>
      <Text style={styles.subtitle}>خوش برگشتی!</Text>

      <View style={styles.formCard}>
        <Text style={styles.title}>ورود به حساب کاربری</Text>

        <Text style={styles.description}>
          برای ورود، شماره موبایل و رمز عبورت رو وارد کن.
        </Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>شماره موبایل</Text>

          <TextInput
            style={styles.input}
            placeholder="09123456789"
            placeholderTextColor="#999"
            value={phone}
            onChangeText={value =>
              setPhone(value.replace(/[^0-9]/g, '').slice(0, 11))
            }
            keyboardType="phone-pad"
            maxLength={11}
            textAlign="right"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>رمز عبور</Text>

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="رمز عبورت رو وارد کن"
              placeholderTextColor="#999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              textAlign="right"
            />

            <Pressable
              onPress={() => setShowPassword(!showPassword)}
            >
              <Text style={styles.showPassword}>
                {showPassword ? 'پنهان' : 'نمایش'}
              </Text>
            </Pressable>
          </View>
        </View>

        <Pressable
          style={styles.forgotPassword}
          onPress={() =>
            Alert.alert(
              'بازیابی رمز عبور',
              'قابلیت بازیابی رمز عبور را در مرحله بعد اضافه می‌کنیم.'
            )
          }
        >
          <Text style={styles.forgotPasswordText}>
            رمز عبورم رو فراموش کردم
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.loginButton,
            loading && styles.disabledButton,
          ]}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.loginButtonText}>
              ورود به حساب
            </Text>
          )}
        </Pressable>

        <View style={styles.registerRow}>
          <Pressable onPress={() => router.push('/register')}>
            <Text style={styles.registerLink}>ثبت‌نام کن</Text>
          </Pressable>

          <Text style={styles.registerText}>
            حساب کاربری نداری؟
          </Text>
        </View>
      </View>

      <Pressable
        style={styles.homeButton}
        onPress={() => router.replace('/tabs' as any)}
      >
        <Text style={styles.homeButtonText}>
          بازگشت به صفحه اصلی
        </Text>
      </Pressable>
    </ScrollView>
  );
}