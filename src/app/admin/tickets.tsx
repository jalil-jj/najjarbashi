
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

import { getAllSupportTickets } from '../../services/supportTicketService';
import { styles } from './tickets.styles';

type Ticket = {
  _id: string;
  title: string;
  category: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'ANSWERED' | 'CLOSED';
  customer?: {
    firstName?: string;
    lastName?: string;
    phone?: string;
  };
  createdAt?: string;
};

const statusLabels: Record<Ticket['status'], string> = {
  OPEN: 'جدید',
  IN_PROGRESS: 'در حال بررسی',
  ANSWERED: 'پاسخ داده شده',
  CLOSED: 'بسته شده',
};

export default function AdminTicketsScreen() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadTickets = async () => {
    try {
      const data = await getAllSupportTickets();
      setTickets(Array.isArray(data) ? data : data.tickets || []);
    } catch (error: any) {
      console.log('LOAD ADMIN TICKETS ERROR:', error.response?.data || error.message);
      Alert.alert('خطا', 'دریافت تیکت‌ها انجام نشد.');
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

  const onRefresh = () => {
    setRefreshing(true);
    loadTickets();
  };

  const renderTicket = ({ item }: { item: Ticket }) => (
    <Pressable
      style={styles.ticketCard}
      onPress={() =>
        router.push({
          pathname: '/admin/ticket-details',
          params: { id: item._id },
        })
      }
    >
      <View style={styles.cardHeader}>
        <Text style={styles.ticketTitle}>{item.title}</Text>
        <Text style={styles.status}>{statusLabels[item.status] || item.status}</Text>
      </View>

      <Text style={styles.customerName}>
        مشتری: {item.customer?.firstName || ''} {item.customer?.lastName || ''}
      </Text>

      <Text style={styles.category}>دسته‌بندی: {item.category}</Text>

      <Text style={styles.description} numberOfLines={2}>
        {item.description}
      </Text>

      <Text style={styles.date}>
        {item.createdAt
          ? new Date(item.createdAt).toLocaleDateString('fa-IR')
          : ''}
      </Text>
    </Pressable>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#245B45" />
        <Text style={styles.loadingText}>در حال دریافت تیکت‌ها...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>مدیریت تیکت‌های پشتیبانی</Text>

      <FlatList
        data={tickets}
        keyExtractor={(item) => item._id}
        renderItem={renderTicket}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>هنوز تیکتی ثبت نشده است.</Text>
        }
      />
    </View>
  );
}
