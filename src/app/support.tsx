
import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import styles from './support.styles';

const faqItems = [
  {
    question: 'چطور آگهی ثبت کنم؟',
    answer:
      'از قسمت ثبت آگهی، دسته‌بندی موردنظر را انتخاب کنید، اطلاعات محصول را وارد کنید و آگهی را برای بررسی ارسال کنید.',
  },
  {
    question: 'چرا آگهی من رد شده است؟',
    answer:
      'در بخش آگهی‌های من می‌توانید دلیل رد شدن آگهی را مشاهده کنید. پس از اصلاح اطلاعات، آن را مجدداً ارسال کنید.',
  },
  {
    question: 'سه آگهی رایگان چگونه محاسبه می‌شود؟',
    answer:
      'هر کاربر سه آگهی رایگان دارد. سهمیه هنگام تأیید آگهی توسط مدیر مصرف می‌شود.',
  },
  {
    question: 'هزینه ثبت آگهی چقدر است؟',
    answer:
      'هزینه ثبت آگهی به دسته‌بندی آن بستگی دارد و قبل از ثبت به شما نمایش داده می‌شود.',
  },
  {
    question: 'چطور کیف پولم را شارژ کنم؟',
    answer:
      'از قسمت کیف پول من می‌توانید موجودی و تراکنش‌های خود را مشاهده کنید.',
  },
];

export default function SupportScreen() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.pageTitle}>پشتیبانی</Text>

      <View style={styles.headerCard}>
        <Text style={styles.headerIcon}>🎧</Text>
        <Text style={styles.headerTitle}>
          همراه شما هستیم
        </Text>
        <Text style={styles.headerDescription}>
          اگر در استفاده از چوب‌تیکس مشکلی دارید،
          درخواست خود را ثبت کنید تا بررسی شود.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>
        خدمات پشتیبانی
      </Text>

      <Pressable
        style={styles.actionCard}
        onPress={() => router.push('/new-ticket' as any)}
      >
        <Text style={styles.actionIcon}>✍️</Text>

        <View style={styles.actionContent}>
          <Text style={styles.actionTitle}>
            ثبت درخواست جدید
          </Text>
          <Text style={styles.actionDescription}>
            مشکل یا سؤال خود را برای ما ارسال کنید.
          </Text>
        </View>

        <Text style={styles.arrow}>‹</Text>
      </Pressable>

      <Pressable
        style={styles.actionCard}
        onPress={() => router.push('/my-tickets' as any)}
      >
        <Text style={styles.actionIcon}>📋</Text>

        <View style={styles.actionContent}>
          <Text style={styles.actionTitle}>
            درخواست‌های من
          </Text>
          <Text style={styles.actionDescription}>
            مشاهده پاسخ‌ها و پیگیری درخواست‌ها
          </Text>
        </View>

        <Text style={styles.arrow}>‹</Text>
      </Pressable>

      <Text style={styles.sectionTitle}>
        سؤالات متداول
      </Text>

      <View style={styles.faqContainer}>
        {faqItems.map((item, index) => (
          <Pressable
            key={index}
            style={[
              styles.faqItem,
              index === faqItems.length - 1 &&
                styles.lastFaqItem,
            ]}
            onPress={() =>
              setExpandedFaq(
                expandedFaq === index ? null : index
              )
            }
          >
            <View style={styles.faqQuestionRow}>
              <Text style={styles.faqQuestion}>
                {item.question}
              </Text>

              <Text style={styles.faqArrow}>
                {expandedFaq === index ? '−' : '+'}
              </Text>
            </View>

            {expandedFaq === index && (
              <Text style={styles.faqAnswer}>
                {item.answer}
              </Text>
            )}
          </Pressable>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerTitle}>
          پاسخ سؤال خود را پیدا نکردید؟
        </Text>
        <Text style={styles.footerDescription}>
          یک درخواست پشتیبانی ثبت کنید تا همکاران ما
          موضوع را بررسی کنند.
        </Text>
      </View>
    </ScrollView>
  );
}
