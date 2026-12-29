
import { View, Text, ScrollView, Pressable } from 'react-native';
import { router } from 'expo-router';
import { styles } from './privacy.styles';

const sections = [
  {
    title: '۱. شرایط استفاده',
    text: 'با استفاده از نجارباشی، کاربران موافقت می‌کنند که قوانین و مقررات برنامه را رعایت کنند و اطلاعات صحیح و واقعی ارائه دهند.',
  },
  {
    title: '۲. ثبت آگهی',
    text: 'کاربران موظف‌اند مشخصات، تصاویر، قیمت و وضعیت کالا را به‌درستی ثبت کنند. انتشار آگهی‌های غیرواقعی، گمراه‌کننده یا مغایر با قوانین مجاز نیست.',
  },
  {
    title: '۳. مسئولیت کاربران',
    text: 'مسئولیت صحت اطلاعات آگهی و توافق‌های انجام‌شده میان خریدار و فروشنده بر عهده طرفین معامله است. کاربران باید پیش از انجام معامله، مشخصات کالا و شرایط توافق را بررسی کنند.',
  },
  {
    title: '۴. مدیریت آگهی‌ها',
    text: 'مدیریت نجارباشی می‌تواند آگهی‌های مغایر با مقررات را بررسی، رد یا غیرفعال کند.',
  },
  {
    title: '۵. حریم خصوصی',
    text: 'اطلاعات حساب کاربری برای ارائه خدمات، مدیریت آگهی‌ها و پشتیبانی استفاده می‌شود. کاربران باید از اطلاعات ورود خود محافظت کنند.',
  },
  {
    title: '۶. تغییر قوانین',
    text: 'ممکن است قوانین و امکانات برنامه در آینده به‌روزرسانی شوند. نسخه جدید مقررات از طریق برنامه در دسترس کاربران قرار خواهد گرفت.',
  },
];

export default function PrivacyScreen() {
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

        <Text style={styles.headerTitle}>قوانین و حریم خصوصی</Text>

        <View style={styles.placeholder} />
      </View>

      <View style={styles.intro}>
        <Text style={styles.introTitle}>قوانین استفاده از نجارباشی</Text>
        <Text style={styles.introText}>
          لطفاً پیش از استفاده از برنامه، موارد زیر را مطالعه کنید.
        </Text>
      </View>

      {sections.map((section, index) => (
        <View key={index} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <Text style={styles.sectionText}>{section.text}</Text>
        </View>
      ))}

      <Text style={styles.footer}>
        نجارباشی | نسخه ۱.۰.۰
      </Text>
    </ScrollView>
  );
}
