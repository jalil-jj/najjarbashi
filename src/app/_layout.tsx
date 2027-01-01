import { Stack } from 'expo-router';
import { I18nManager } from 'react-native';

// فعال‌سازی پشتیبانی راست‌به‌چپ
I18nManager.allowRTL(true);

export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}