
import { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  ActivityIndicator,
  Modal,
  ScrollView,
  Alert,
  Image
} from 'react-native';

import {
  getAllCustomers,
  getCustomerDetails,
  getCustomerAds,
} from '../../services/adminService';

import styles from './customers.styles';

const IMAGE_BASE_URL =
  'https://mdf-market-images.s3.ir-central1.arvanstorage.ir/';

type Customer = {
  _id: string;
  firstName: string;
  lastName: string;
  phone: string;
  province?: string;
  city?: string;
  createdAt?: string;
};

type CustomerStats = {
  totalAds: number;
  activeAds: number;
  pendingAds: number;
  rejectedAds: number;
  soldAds: number;
};

type Ad = {
  _id: string;
  material?: string;
  brand?: string;
  color?: {
    code?: string;
    name?: string;
  };
  design?: string;
  thickness?: number | string;
  length?: number | string;
  width?: number | string;
  quantity?: number | string;
  price?: number | string;
  status: string;
  images?: string[];
  woodType?: string;
  condition?: string;
};

const statusLabels: Record<string, string> = {
  PENDING: 'در انتظار تأیید',
  ACTIVE: 'فعال',
  REJECTED: 'رد شده',
  SOLD: 'فروخته شده',
  INACTIVE: 'غیرفعال',
};

export default function CustomersScreen() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [filteredCustomers, setFilteredCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState('');

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [selectedCustomer, setSelectedCustomer] =
    useState<Customer | null>(null);

  const [stats, setStats] = useState<CustomerStats | null>(null);
  const [customerAds, setCustomerAds] = useState<Ad[]>([]);

  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsVisible, setDetailsVisible] = useState(false);

  const [adsVisible, setAdsVisible] = useState(false);

  const fetchCustomers = useCallback(async () => {
    try {
      setLoading(true);

      const response = await getAllCustomers();

      if (response.success) {
        setCustomers(response.customers || []);
        setFilteredCustomers(response.customers || []);
      } else {
        Alert.alert('خطا', response.message || 'دریافت کاربران ناموفق بود');
      }
    } catch (error: any) {
      Alert.alert(
        'خطا',
        error.response?.data?.message || 'ارتباط با سرور برقرار نشد'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  useEffect(() => {
    const value = search.trim().toLowerCase();

    if (!value) {
      setFilteredCustomers(customers);
      return;
    }

    const result = customers.filter((customer) => {
      const fullName =
        `${customer.firstName} ${customer.lastName}`.toLowerCase();

      return (
        fullName.includes(value) ||
        customer.phone.includes(value) ||
        (customer.city || '').toLowerCase().includes(value)
      );
    });

    setFilteredCustomers(result);
  }, [search, customers]);

  const openCustomerDetails = async (customer: Customer) => {
    setSelectedCustomer(customer);
    setDetailsVisible(true);
    setDetailsLoading(true);
    setStats(null);
    setCustomerAds([]);

    try {
      const [detailsResponse, adsResponse] = await Promise.all([
        getCustomerDetails(customer._id),
        getCustomerAds(customer._id),
      ]);

      if (detailsResponse.success) {
        setSelectedCustomer(detailsResponse.customer);
        setStats(detailsResponse.stats);
      }

      if (adsResponse.success) {
        setCustomerAds(adsResponse.ads || []);
      }
    } catch (error: any) {
      Alert.alert(
        'خطا',
        error.response?.data?.message ||
          'دریافت اطلاعات کاربر ناموفق بود'
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  const closeDetails = () => {
    setDetailsVisible(false);
    setAdsVisible(false);
    setSelectedCustomer(null);
    setStats(null);
    setCustomerAds([]);
  };

  const renderCustomer = ({ item }: { item: Customer }) => (
    <Pressable
      style={styles.customerCard}
      onPress={() => openCustomerDetails(item)}
    >
      <View style={styles.customerHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {item.firstName?.charAt(0) || '؟'}
          </Text>
        </View>

        <View style={styles.customerInfo}>
          <Text style={styles.customerName}>
            {item.firstName} {item.lastName}
          </Text>

          <Text style={styles.customerPhone}>
            {item.phone}
          </Text>

          <Text style={styles.customerLocation}>
            {item.province || 'استان نامشخص'} - {item.city || 'شهر نامشخص'}
          </Text>
        </View>

        <Text style={styles.arrow}>‹</Text>
      </View>

      <View style={styles.cardFooter}>
        <Text style={styles.viewDetailsText}>
          مشاهده جزئیات کاربر
        </Text>
      </View>
    </Pressable>
  );

  const renderAd = ({ item }: { item: Ad }) => {
    const imagePath = item.images?.[0];
  
    const imageUrl = imagePath
      ? imagePath.startsWith('http')
        ? imagePath
        : `${IMAGE_BASE_URL}${imagePath}`
      : null;
  
    return (
      <View style={styles.adCard}>
        {imageUrl ? (
          <Image
            source={{ uri: imageUrl }}
            style={styles.adImage}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.adImagePlaceholder}>
            <Text style={styles.adImageText}>بدون تصویر</Text>
          </View>
        )}
  
        <View style={styles.adInfo}>
          <Text style={styles.adTitle}>
            {item.material || 'مواد اولیه'} - {item.brand || 'بدون برند'}
          </Text>
  
          <Text style={styles.adDescription}>
            کد رنگ: {item.color?.code || '-'} | ضخامت: {item.thickness || '-'}
          </Text>
  
          <Text style={styles.adDescription}>
            ابعاد: {item.length || '-'} × {item.width || '-'}
          </Text>
  
          <Text style={styles.adPrice}>
            قیمت: {item.price ? `${item.price} تومان` : 'تعیین نشده'}
          </Text>
  
          <Text style={styles.adStatus}>
            وضعیت: {statusLabels[item.status] || item.status}
          </Text>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#245B45" />
        <Text style={styles.loadingText}>در حال دریافت کاربران...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>مدیریت کاربران</Text>

      <Text style={styles.totalText}>
        تعداد کاربران: {customers.length}
      </Text>

      <TextInput
        style={styles.searchInput}
        placeholder="جست‌وجو نام، شماره یا شهر..."
        placeholderTextColor="#888"
        value={search}
        onChangeText={setSearch}
        textAlign="right"
      />

      <FlatList
        data={filteredCustomers}
        keyExtractor={(item) => item._id}
        renderItem={renderCustomer}
        contentContainerStyle={styles.listContent}
        refreshing={refreshing}
        onRefresh={() => {
          setRefreshing(true);
          fetchCustomers();
        }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            کاربری پیدا نشد.
          </Text>
        }
      />

      {/* جزئیات کاربر */}
      <Modal
        visible={detailsVisible}
        animationType="slide"
        onRequestClose={closeDetails}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>جزئیات کاربر</Text>

            <Pressable onPress={closeDetails}>
              <Text style={styles.closeButton}>بستن ×</Text>
            </Pressable>
          </View>

          {detailsLoading ? (
            <View style={styles.center}>
              <ActivityIndicator size="large" color="#245B45" />
              <Text style={styles.loadingText}>
                در حال دریافت اطلاعات...
              </Text>
            </View>
          ) : (
            <ScrollView contentContainerStyle={styles.modalContent}>
              {selectedCustomer && (
                <>
                  <Text style={styles.sectionTitle}>اطلاعات شخصی</Text>

                  <DetailRow
                    label="نام و نام خانوادگی"
                    value={`${selectedCustomer.firstName} ${selectedCustomer.lastName}`}
                  />

                  <DetailRow
                    label="شماره تماس"
                    value={selectedCustomer.phone}
                  />

                  <DetailRow
                    label="استان"
                    value={selectedCustomer.province || '-'}
                  />

                  <DetailRow
                    label="شهر"
                    value={selectedCustomer.city || '-'}
                  />

                  <Text style={styles.sectionTitle}>آمار آگهی‌ها</Text>

                  {stats && (
                    <View style={styles.statsGrid}>
                      <StatBox label="کل آگهی‌ها" value={stats.totalAds} />
                      <StatBox label="فعال" value={stats.activeAds} />
                      <StatBox label="در انتظار" value={stats.pendingAds} />
                      <StatBox label="رد شده" value={stats.rejectedAds} />
                      <StatBox label="فروخته شده" value={stats.soldAds} />
                    </View>
                  )}

                  <Pressable
                    style={styles.adsButton}
                    onPress={() => setAdsVisible(true)}
                  >
                    <Text style={styles.adsButtonText}>
                      مشاهده آگهی‌های این کاربر ({customerAds.length})
                    </Text>
                  </Pressable>
                </>
              )}
            </ScrollView>
          )}
        </View>
      </Modal>

      {/* آگهی‌های کاربر */}
      <Modal
        visible={adsVisible}
        animationType="slide"
        onRequestClose={() => setAdsVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>آگهی‌های کاربر</Text>

            <Pressable onPress={() => setAdsVisible(false)}>
              <Text style={styles.closeButton}>بازگشت ×</Text>
            </Pressable>
          </View>

          <FlatList
            data={customerAds}
            keyExtractor={(item) => item._id}
            renderItem={renderAd}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={
              <Text style={styles.emptyText}>
                این کاربر هنوز آگهی ثبت نکرده است.
              </Text>
            }
          />
        </View>
      </Modal>
    </View>
  );
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailValue}>{value}</Text>
      <Text style={styles.detailLabel}>{label}</Text>
    </View>
  );
}

function StatBox({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <View style={styles.statBox}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}
