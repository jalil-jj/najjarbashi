
import { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { router } from 'expo-router';
import styles from './new-ticket.styles';

import { createSupportTicket } from '../services/supportTicketService';

const categories = [
  'مشکل در ثبت آگهی',
  'مشکل در ویرایش آگهی',
  'مشکل در تأیید یا رد آگهی',
  'مشکل کیف پول و پرداخت',
  'مشکل حساب کاربری',
  'مشکل جست‌وجو',
  'گزارش تخلف',
  'سایر موارد',
];

export default function NewTicketScreen() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [showCategories, setShowCategories] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim() || !category || !description.trim()) {
      Alert.alert('اطلاعات ناقص', 'لطفاً تمام فیلدها را تکمیل کنید.');
      return;
    }

    if (loading) return;

    try {
      setLoading(true);

      await createSupportTicket({
        title: title.trim(),
        category,
        description: description.trim(),
      });

      Alert.alert(
        'ثبت موفق',
        'درخواست پشتیبانی شما با موفقیت ثبت شد.',
        [
          {
            text: 'تأیید',
            onPress: () => router.back(),
          },
        ]
      );

    } catch (error: any) {
      console.log(
        'CREATE TICKET ERROR:',
        error.response?.data || error.message
      );

      Alert.alert(
        'خطا',
        error.response?.data?.message ||
          'ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید.'
      );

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
      <Text style={styles.pageTitle}>ثبت درخواست پشتیبانی</Text>

      <View style={styles.infoCard}>
        <Text style={styles.infoIcon}>🎧</Text>

        <Text style={styles.infoText}>
          مشکل یا سؤال خود را با جزئیات بنویسید تا تیم پشتیبانی
          بتواند بهتر راهنمایی‌تان کند.
        </Text>
      </View>

      <Text style={styles.label}>عنوان درخواست</Text>

      <TextInput
        style={styles.input}
        placeholder="مثلاً مشکل در ثبت آگهی"
        placeholderTextColor="#999"
        value={title}
        onChangeText={setTitle}
        textAlign="right"
        editable={!loading}
      />

      <Text style={styles.label}>دسته‌بندی درخواست</Text>

      <Pressable
        style={styles.categoryButton}
        onPress={() => setShowCategories(!showCategories)}
        disabled={loading}
      >
        <Text style={styles.categoryText}>
          {category || 'موضوع درخواست را انتخاب کنید'}
        </Text>

        <Text style={styles.arrow}>
          {showCategories ? '⌃' : '⌄'}
        </Text>
      </Pressable>

      {showCategories && (
        <View style={styles.categoryList}>
          {categories.map((item) => (
            <Pressable
              key={item}
              style={styles.categoryItem}
              onPress={() => {
                setCategory(item);
                setShowCategories(false);
              }}
            >
              <Text style={styles.categoryItemText}>
                {item}
              </Text>
            </Pressable>
          ))}
        </View>
      )}

      <Text style={styles.label}>توضیحات درخواست</Text>

      <TextInput
        style={styles.descriptionInput}
        placeholder="مشکل خود را به‌طور کامل توضیح دهید..."
        placeholderTextColor="#999"
        value={description}
        onChangeText={setDescription}
        multiline
        textAlign="right"
        textAlignVertical="top"
        maxLength={2000}
        editable={!loading}
      />

      <Text style={styles.counter}>
        {description.length} / 2000
      </Text>

      <Pressable
        style={styles.submitButton}
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.submitText}>ثبت درخواست</Text>
        )}
      </Pressable>

      <Pressable
        style={styles.cancelButton}
        onPress={() => router.back()}
        disabled={loading}
      >
        <Text style={styles.cancelText}>بازگشت</Text>
      </Pressable>
    </ScrollView>
  );
}
