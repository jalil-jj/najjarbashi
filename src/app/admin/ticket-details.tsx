import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
} from 'react-native';

import { useLocalSearchParams, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  getSupportTicketById,
  sendSupportTicketMessage,
} from '../../services/supportTicketService';

import { styles } from './ticket-details.styles';

type Message = {
  _id?: string;
  message: string;
  senderRole: 'CUSTOMER' | 'ADMIN';
  createdAt?: string;
};

type Ticket = {
  _id: string;
  title: string;
  category: string;
  description: string;
  status: string;
  messages?: Message[];
  customer?: {
    firstName?: string;
    lastName?: string;
    phone?: string;
  };
};

export default function AdminTicketDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [reply, setReply] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const loadTicket = async () => {
    try {
      const data = await getSupportTicketById(id);
      setTicket(data.ticket || data);
    } catch (error: any) {
      console.log(
        'LOAD TICKET ERROR:',
        error.response?.data || error.message
      );
      Alert.alert('خطا', 'دریافت اطلاعات تیکت انجام نشد.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) loadTicket();
  }, [id]);

  const handleSendReply = async () => {
    if (!reply.trim()) {
      Alert.alert('توجه', 'متن پاسخ را وارد کنید.');
      return;
    }

    if (ticket?.status === 'CLOSED') {
      Alert.alert('توجه', 'این تیکت بسته شده است.');
      return;
    }

    try {
      setSending(true);

      await sendSupportTicketMessage(id, reply.trim());

      setReply('');
      await loadTicket();

      Alert.alert('موفق', 'پاسخ شما با موفقیت ارسال شد.');
    } catch (error: any) {
      console.log(
        'SEND REPLY ERROR:',
        error.response?.data || error.message
      );
      Alert.alert('خطا', 'ارسال پاسخ انجام نشد.');
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#245B45" />
        <Text style={styles.loadingText}>در حال دریافت اطلاعات...</Text>
      </View>
    );
  }

  if (!ticket) {
    return (
      <View style={styles.center}>
        <Text>تیکت پیدا نشد.</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>بازگشت</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior="padding"
      keyboardVerticalOffset={0}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageTitle}>جزئیات تیکت</Text>

        <View style={styles.ticketInfo}>
          <Text style={styles.title}>{ticket.title}</Text>

          <Text style={styles.infoText}>
            مشتری: {ticket.customer?.firstName || ''}{' '}
            {ticket.customer?.lastName || ''}
          </Text>

          <Text style={styles.infoText}>
            شماره تماس: {ticket.customer?.phone || 'ثبت نشده'}
          </Text>

          <Text style={styles.infoText}>
            دسته‌بندی: {ticket.category}
          </Text>

          <Text style={styles.infoText}>
            وضعیت: {ticket.status}
          </Text>

          <Text style={styles.description}>
            {ticket.description}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>گفت‌وگو</Text>

        {ticket.messages?.length ? (
          ticket.messages.map((item, index) => (
            <View
              key={item._id || index}
              style={[
                styles.messageBox,
                item.senderRole === 'ADMIN'
                  ? styles.adminMessage
                  : styles.customerMessage,
              ]}
            >
              <Text style={styles.sender}>
                {item.senderRole === 'ADMIN'
                  ? 'پاسخ پشتیبانی'
                  : 'مشتری'}
              </Text>

              <Text style={styles.messageText}>
                {item.message}
              </Text>

              {item.createdAt && (
                <Text style={styles.messageDate}>
                  {new Date(item.createdAt).toLocaleString('fa-IR')}
                </Text>
              )}
            </View>
          ))
        ) : (
          <Text style={styles.emptyMessages}>
            هنوز پیامی ثبت نشده است.
          </Text>
        )}
      </ScrollView>

      {ticket.status !== 'CLOSED' && (
        <View
          style={[
            styles.replyContainer,
            { paddingBottom: Math.max(insets.bottom, 12) },
          ]}
        >
          <TextInput
            style={styles.replyInput}
            placeholder="پاسخ خود را بنویسید..."
            placeholderTextColor="#999"
            value={reply}
            onChangeText={setReply}
            multiline
            textAlign="right"
            textAlignVertical="top"
          />

          <Pressable
            style={[
              styles.sendButton,
              sending && styles.disabledButton,
            ]}
            onPress={handleSendReply}
            disabled={sending}
          >
            {sending ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.sendButtonText}>
                ارسال پاسخ
              </Text>
            )}
          </Pressable>
        </View>
      )}

      {ticket.status === 'CLOSED' && (
        <View style={styles.closedBox}>
          <Text style={styles.closedText}>
            این تیکت بسته شده است.
          </Text>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}