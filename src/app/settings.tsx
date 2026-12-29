
import { View, Text, ScrollView, Pressable, Alert } from 'react-native';
import { router } from 'expo-router';
import { styles } from './settings.styles';

export default function SettingsScreen() {

  const handlePress = (title: string) => {
    switch (title) {
      case 'تغییر رمز عبور':
        router.push('/change-password' as any);
        break;

      case 'اعلان‌ها':
        router.push('/notifications' as any);
        break;

      case 'درباره نجارباشی':
        router.push('/about' as any);
        break;

      case 'قوانین و حریم خصوصی':
        router.push('/privacy' as any);
        break;
    }
  };


  const sections = [
    {
      title: 'امنیت حساب',
      items: ['تغییر رمز عبور'],
    },
    {
      title: 'اعلان‌ها',
      items: ['اعلان‌ها'],
    },
    {
      title: 'اطلاعات برنامه',
      items: ['درباره نجارباشی', 'قوانین و حریم خصوصی'],
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>→</Text>
        </Pressable>

        <Text style={styles.headerTitle}>تنظیمات</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.intro}>
        <Text style={styles.introTitle}>تنظیمات نجارباشی</Text>
        <Text style={styles.introText}>
          مدیریت حساب و تنظیمات برنامه
        </Text>
      </View>

      {sections.map((section) => (
        <View key={section.title} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>

          {section.items.map((item) => (
            <Pressable
              key={item}
              style={styles.item}
              onPress={() => handlePress(item)}
            >
              <Text style={styles.itemArrow}>‹</Text>
              <Text style={styles.itemText}>{item}</Text>
            </Pressable>
          ))}
        </View>
      ))}

      <Text style={styles.version}>نجارباشی | نسخه ۱.۰.۰</Text>
    </ScrollView>
  );
}
