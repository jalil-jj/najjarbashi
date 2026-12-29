
import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Switch,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { styles } from './notifications.styles';

export default function NotificationsScreen() {
  const [settings, setSettings] = useState({
    approved: true,
    rejected: true,
    support: true,
    status: true,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  const items = [
    {
      key: 'approved',
      title: 'تأیید آگهی',
      description: 'وقتی آگهی شما تأیید و منتشر شد.',
    },
    {
      key: 'rejected',
      title: 'رد آگهی',
      description: 'وقتی آگهی شما توسط مدیریت رد شد.',
    },
    {
      key: 'support',
      title: 'پاسخ پشتیبانی',
      description: 'وقتی پشتیبانی به تیکت شما پاسخ داد.',
    },
    {
      key: 'status',
      title: 'تغییر وضعیت آگهی',
      description: 'وقتی وضعیت آگهی شما تغییر کرد.',
    },
  ] as const;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>→</Text>
        </Pressable>

        <Text style={styles.headerTitle}>اعلان‌ها</Text>

        <View style={styles.placeholder} />
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>مدیریت اعلان‌ها</Text>
        <Text style={styles.infoText}>
          مشخص کنید چه رویدادهایی را می‌خواهید از نجارباشی دنبال کنید.
        </Text>
      </View>

      <View style={styles.section}>
        {items.map((item) => (
          <View key={item.key} style={styles.item}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemDescription}>
                {item.description}
              </Text>
            </View>

            <Switch
              value={settings[item.key]}
              onValueChange={() => toggleSetting(item.key)}
              trackColor={{
                false: '#D5D5D5',
                true: '#8BB6A0',
              }}
              thumbColor={
                settings[item.key] ? '#245B45' : '#F4F4F4'
              }
            />
          </View>
        ))}
      </View>

      <Text style={styles.note}>
        این تنظیمات فعلاً در حافظه صفحه نگهداری می‌شوند و با خروج از صفحه
        یا بستن برنامه ذخیره دائمی ندارند.
      </Text>
    </ScrollView>
  );
}
