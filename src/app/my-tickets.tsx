
import { useCallback, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from 'react-native';
import { useFocusEffect, router } from 'expo-router';

import { getMyTickets } from '../services/supportTicketService';
import styles from './my-tickets.styles';

type Ticket = {
  _id: string;
  title: string;
  category: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'ANSWERED' | 'CLOSED';
  createdAt?: string;
};

const statusLabels: Record<string, string> = {
  OPEN: 'در انتظار بررسی',
  IN_PROGRESS: 'در حال بررسی',
  ANSWERED: 'پاسخ داده شده',
  CLOSED: 'بسته شده',
};

export default function MyTicketsScreen() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadTickets = async () => {
    try {
      const data = await getMyTickets();

      const list = Array.isArray(data)
        ? data
        : data.tickets || data.data?.tickets || [];

      setTickets(list);
    } catch (error: any) {
      console.log(
        'MY TICKETS ERROR:',
        error.response?.data || error.message
      );

      Alert.alert('خطا', 'دریافت درخواست‌ها انجام نشد.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadTickets();
    }, [])
  );

  const renderTicket = ({ item }: { item: Ticket }) => (
    <Pressable
      style={styles.ticketCard}
      onPress={() =>
        router.push({
          pathname: '/customer-ticket-chat' as any,
          params: { id: item._id },
        })
      }
    >
      <View style={styles.cardHeader}>
        <Text style={styles.ticketTitle}>{item.title}</Text>

        <Text style={styles.status}>
          {statusLabels[item.status] || item.status}
        </Text>
      </View>

      <Text style={styles.category}>
        دسته‌بندی: {item.category}
      </Text>

      <Text style={styles.description} numberOfLines={2}>
        {item.description}
      </Text>

      <Text style={styles.date}>
        {item.createdAt
          ? new Date(item.createdAt).toLocaleDateString('fa-IR')
          : ''}
      </Text>

      <Text style={styles.viewDetails}>
        مشاهده گفت‌وگو ←
      </Text>
    </Pressable>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#245B45" />
        <Text style={styles.loadingText}>
          در حال دریافت درخواست‌ها...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>درخواست‌های من</Text>

      <FlatList
        data={tickets}
        keyExtractor={(item) => item._id}
        renderItem={renderTicket}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              loadTickets();
            }}
          />
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            هنوز هیچ درخواست پشتیبانی ثبت نکرده‌اید.
          </Text>
        }
      />
    </View>
  );
}
