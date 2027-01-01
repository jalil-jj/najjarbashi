import { useCallback, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { useLocalSearchParams, useFocusEffect, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  getSupportTicketById,
  sendSupportTicketMessage,
} from '../services/supportTicketService';

import styles from './customer-ticket-chat.styles';

type Message = {
  _id?: string;
  senderRole: 'CUSTOMER' | 'ADMIN';
  message: string;
  createdAt?: string;
};

type Ticket = {
  _id: string;
  title: string;
  category: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'ANSWERED' | 'CLOSED';
  messages: Message[];
  createdAt?: string;
};

const statusLabels: Record<string, string> = {
  OPEN: 'در انتظار بررسی',
  IN_PROGRESS: 'در حال بررسی',
  ANSWERED: 'پاسخ داده شده',
  CLOSED: 'بسته شده',
};

export default function TicketDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const loadTicket = async () => {
    try {
      const data = await getSupportTicketById(id);
      setTicket(data.ticket || data);
    } catch (error: any) {
      console.log(
        'TICKET DETAILS ERROR:',
        error.response?.data || error.message
      );
      Alert.alert('خطا', 'دریافت اطلاعات درخواست انجام نشد.');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadTicket();
    }, [id])
  );

  const handleSendMessage = async () => {
    if (!message.trim()) {
      Alert.alert('توجه', 'لطفاً متن پیام را وارد کنید.');
      return;
    }

    if (ticket?.status === 'CLOSED') {
      Alert.alert('توجه', 'این درخواست بسته شده است.');
      return;
    }

    try {
      setSending(true);

      await sendSupportTicketMessage(id, message.trim());

      setMessage('');
      await loadTicket();
    } catch (error: any) {
      console.log(
        'SEND TICKET MESSAGE ERROR:',
        error.response?.data || error.message
      );

      Alert.alert('خطا', 'ارسال پیام انجام نشد.');
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#245B45" />
        <Text style={styles.loadingText}>
          در حال دریافت اطلاعات درخواست...
        </Text>
      </View>
    );
  }

  if (!ticket) {
    return (
      <View style={styles.center}>
        <Text style={styles.loadingText}>
          اطلاعات درخواست پیدا نشد.
        </Text>

        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>بازگشت</Text>
        </Pressable>
      </View>
    );
  }

  const messages = ticket.messages || [];
  const isClosed = ticket.status === 'CLOSED';

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior="padding"
      keyboardVerticalOffset={0}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageTitle}>جزئیات درخواست پشتیبانی</Text>

        <View style={styles.ticketInfo}>
          <Text style={styles.ticketTitle}>{ticket.title}</Text>

          <Text style={styles.category}>
            دسته‌بندی: {ticket.category}
          </Text>

          <View style={styles.statusContainer}>
            <Text style={styles.statusLabel}>وضعیت درخواست:</Text>
            <Text style={styles.status}>
              {statusLabels[ticket.status] || ticket.status}
            </Text>
          </View>

          <Text style={styles.descriptionTitle}>
            متن درخواست اولیه
          </Text>

          <Text style={styles.description}>
            {ticket.description}
          </Text>

          <Text style={styles.date}>
            {ticket.createdAt
              ? new Date(ticket.createdAt).toLocaleDateString('fa-IR')
              : ''}
          </Text>
        </View>

        <Text style={styles.messagesTitle}>گفت‌وگو</Text>

        {messages.length === 0 ? (
          <Text style={styles.emptyMessages}>
            هنوز پیامی در این گفت‌وگو ثبت نشده است.
          </Text>
        ) : (
          messages.map((item, index) => {
            const isAdmin = item.senderRole === 'ADMIN';

            return (
              <View
                key={item._id || index}
                style={[
                  styles.messageBox,
                  isAdmin
                    ? styles.adminMessage
                    : styles.customerMessage,
                ]}
              >
                <Text style={styles.sender}>
                  {isAdmin ? 'پشتیبانی چوب‌تیکس' : 'شما'}
                </Text>

                <Text style={styles.messageText}>
                  {item.message}
                </Text>

                {!!item.createdAt && (
                  <Text style={styles.messageDate}>
                    {new Date(item.createdAt).toLocaleString('fa-IR')}
                  </Text>
                )}
              </View>
            );
          })
        )}

        {isClosed && (
          <View style={styles.closedNotice}>
            <Text style={styles.closedText}>
              این درخواست بسته شده و امکان ارسال پیام جدید وجود ندارد.
            </Text>
          </View>
        )}
      </ScrollView>

      {!isClosed && (
        <View
          style={[
            styles.replyContainer,
            { paddingBottom: Math.max(insets.bottom, 12) },
          ]}
        >
          <TextInput
            style={styles.messageInput}
            placeholder="پیام خود را بنویسید..."
            placeholderTextColor="#999"
            value={message}
            onChangeText={setMessage}
            multiline
            textAlignVertical="top"
          />

          <Pressable
            style={[
              styles.sendButton,
              sending && styles.disabledButton,
            ]}
            onPress={handleSendMessage}
            disabled={sending}
          >
            {sending ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.sendButtonText}>
                ارسال پیام
              </Text>
            )}
          </Pressable>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}