
import { NativeTabs } from 'expo-router/native-tabs';

export default function TabsLayout() {
  return (
    <NativeTabs
    backgroundColor="#F5F1E8"
    tintColor="#245B45"
    labelVisibilityMode="labeled"
    labelStyle={{
      default: { color: '#245B45' },
      selected: { color: '#245B45' },
    }}
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>خانه</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon md="home" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="search">
        <NativeTabs.Trigger.Label>جست‌وجو</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon md="search" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="add">
        <NativeTabs.Trigger.Label>ثبت آگهی</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon md="add_circle" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="my-ads">
        <NativeTabs.Trigger.Label>آگهی‌های من</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon md="list" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>پروفایل</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon md="person" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
