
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

import { changePassword } from '../services/profileService';
import { styles } from './change-password.styles';

export default function ChangePasswordScreen() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert('خطا', 'لطفاً تمام فیلدها را تکمیل کنید.');
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert('خطا', 'رمز جدید باید حداقل ۶ کاراکتر باشد.');
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert('خطا', 'تکرار رمز عبور با رمز جدید مطابقت ندارد.');
      return;
    }

    if (currentPassword === newPassword) {
      Alert.alert('خطا', 'رمز جدید باید با رمز فعلی متفاوت باشد.');
      return;
    }

    try {
      setLoading(true);

      const response = await changePassword(
        currentPassword,
        newPassword
      );

      Alert.alert(
        'موفقیت',
        response.message || 'رمز عبور با موفقیت تغییر کرد.',
        [
          {
            text: 'تأیید',
            onPress: () => router.back(),
          },
        ]
      );

      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        'تغییر رمز عبور انجام نشد. دوباره تلاش کنید.';

      Alert.alert('خطا', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>→</Text>
        </Pressable>

        <Text style={styles.headerTitle}>تغییر رمز عبور</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>امنیت حساب کاربری</Text>
        <Text style={styles.infoText}>
          برای حفظ امنیت حساب نجارباشی، رمز فعلی و رمز جدید خود را وارد کنید.
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>رمز عبور فعلی</Text>
        <TextInput
          style={styles.input}
          value={currentPassword}
          onChangeText={setCurrentPassword}
          placeholder="رمز فعلی خود را وارد کنید"
          secureTextEntry
          autoCapitalize="none"
          textAlign="right"
        />

        <Text style={styles.label}>رمز عبور جدید</Text>
        <TextInput
          style={styles.input}
          value={newPassword}
          onChangeText={setNewPassword}
          placeholder="حداقل ۶ کاراکتر"
          secureTextEntry
          autoCapitalize="none"
          textAlign="right"
        />

        <Text style={styles.label}>تکرار رمز عبور جدید</Text>
        <TextInput
          style={styles.input}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder="رمز جدید را دوباره وارد کنید"
          secureTextEntry
          autoCapitalize="none"
          textAlign="right"
        />

        <Pressable
          style={[styles.submitButton, loading && styles.disabledButton]}
          onPress={handleChangePassword}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.submitText}>ثبت رمز عبور جدید</Text>
          )}
        </Pressable>
      </View>
    </ScrollView>
  );
}
