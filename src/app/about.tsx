
import { View, Text, ScrollView, Pressable } from 'react-native';
import { router } from 'expo-router';
import { styles } from './about.styles';

export default function AboutScreen() {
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

        <Text style={styles.headerTitle}>درباره نجارباشی</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.logoCard}>
        <Text style={styles.logo}>نجارباشی</Text>
        <Text style={styles.slogan}>بازار هوشمند صنعت چوب</Text>
        <Text style={styles.version}>نسخه ۱.۰.۰</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>نجارباشی چیست؟</Text>
        <Text style={styles.description}>
          نجارباشی بستری برای ارتباط فعالان صنعت چوب و نجاری است
          تا بتوانند مواد اولیه و قطعات چوبی موردنیاز خود را پیدا
          کنند و آگهی‌های خود را به دیگران معرفی کنند.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>هدف ما</Text>
        <Text style={styles.description}>
          هدف نجارباشی کاهش دورریز مواد اولیه، صرفه‌جویی در زمان
          و ایجاد ارتباط آسان‌تر میان نجاران و فروشندگان است.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>امکانات برنامه</Text>

        {[
          'خرید و فروش قطعات و ورق‌های MDF',
          'معرفی چوب طبیعی و مواد اولیه',
          'خرید و فروش ابزارآلات',
          'جست‌وجو بر اساس مشخصات و موقعیت مکانی',
          'ثبت آگهی و ارتباط با پشتیبانی',
        ].map((item, index) => (
          <View key={index} style={styles.feature}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.featureText}>{item}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.footer}>
        نجارباشی؛ همراه فعالان صنعت چوب
      </Text>
    </ScrollView>
  );
}
