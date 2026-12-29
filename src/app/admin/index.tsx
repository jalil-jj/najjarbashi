import { View, Text, TouchableOpacity } from 'react-native';
import styles from './index.styles';
import { router } from 'expo-router';

export default function AdminDashboard() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>پنل مدیریت</Text>

      <Text style={styles.subtitle}>
        به پنل مدیریت بازار چوب خوش آمدید
      </Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push('/admin/pending-ads' as any)}
      >
        <Text style={styles.cardTitle}>آگهی‌های در انتظار تأیید</Text>
        <Text style={styles.cardDescription}>
          بررسی و تأیید آگهی‌های ثبت‌شده
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push('/admin/all-ads' as any)}
      >
        <Text style={styles.cardTitle}>مدیریت تمام آگهی‌ها</Text>
        <Text style={styles.cardDescription}>
          مشاهده، حذف و تغییر وضعیت آگهی‌ها
        </Text>
      </TouchableOpacity>
      

      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push('/admin/customers' as any)}
      >
        <Text style={styles.cardTitle}>مدیریت کاربران</Text>
        <Text style={styles.cardDescription}>
          مشاهده کاربران و آگهی‌های آن‌ها
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
          style={styles.card}
          onPress={() => router.push('/admin/tickets' as any)}
        >
          <Text style={styles.cardTitle}>مدیریت تیکت‌های پشتیبانی</Text>
          <Text style={styles.cardDescription}>
            مشاهده پیام مشتریان و پاسخ‌گویی به درخواست‌ها
          </Text>
        </TouchableOpacity>
    </View>
  );
}