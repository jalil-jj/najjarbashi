import { useCallback, useEffect, useState } from 'react';

import {
  View,
  Text,
  Image,
  Pressable,
  FlatList,
  ActivityIndicator,
  Alert,
  Modal,
  ScrollView,
  useWindowDimensions,
} from 'react-native';

import {
  getAllAds,
  deleteAdByAdmin,
  changeAdStatus,
} from '../../services/adminService';

import styles from './all-ads.styles';

const IMAGE_BASE_URL =
  'https://mdf-market-images.s3.ir-central1.arvanstorage.ir/';

type AdStatus =
  | 'PENDING'
  | 'ACTIVE'
  | 'REJECTED'
  | 'SOLD'
  | 'INACTIVE';

type FilterStatus = 'ALL' | AdStatus;

type Seller = {
  firstName?: string;
  lastName?: string;
  phone?: string;
  province?: string;
  city?: string;
};

type Ad = {
  _id: string;
  woodType?: string;
  condition?: string;
  material?: string;
  brand?: string;
  color?: {
    code?: string;
    name?: string;
  };
  design?: string;
  thickness?: string | number;
  length?: string | number;
  width?: string | number;
  quantity?: string | number;
  price?: string | number;
  description?: string;
  images?: string[];
  status?: AdStatus;
  rejectionReason?: string;
  seller?: Seller;
};

const FILTERS: { label: string; value: FilterStatus }[] = [
  { label: 'همه', value: 'ALL' },
  { label: 'در انتظار', value: 'PENDING' },
  { label: 'فعال', value: 'ACTIVE' },
  { label: 'رد شده', value: 'REJECTED' },
  { label: 'فروخته شده', value: 'SOLD' },
  { label: 'غیرفعال', value: 'INACTIVE' },
];

const getStatusLabel = (status?: AdStatus) => {
  switch (status) {
    case 'PENDING':
      return 'در انتظار تأیید';
    case 'ACTIVE':
      return 'فعال';
    case 'REJECTED':
      return 'رد شده';
    case 'SOLD':
      return 'فروخته شده';
    case 'INACTIVE':
      return 'غیرفعال';
    default:
      return 'نامشخص';
  }
};

export default function AllAdsScreen() {
  const { width, height } = useWindowDimensions();

  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [selectedFilter, setSelectedFilter] =
    useState<FilterStatus>('ALL');

  const [selectedAd, setSelectedAd] = useState<Ad | null>(null);
  const [detailVisible, setDetailVisible] = useState(false);

  const [galleryVisible, setGalleryVisible] = useState(false);
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const [processingId, setProcessingId] = useState<string | null>(null);

  // ساخت آدرس تصویر
  const getImageUrl = (imagePath: string) => {
    if (!imagePath) return '';

    if (imagePath.startsWith('http')) {
      return imagePath;
    }

    return `${IMAGE_BASE_URL}${imagePath.replace(/^\/+/, '')}`;
  };

  // دریافت آگهی‌ها
  const fetchAds = useCallback(async () => {
    try {
      const status =
        selectedFilter === 'ALL' ? undefined : selectedFilter;

      const response = await getAllAds(status);

      setAds(response?.ads || []);
    } catch (error) {
      console.log('GET ALL ADS ERROR:', error);

      Alert.alert(
        'خطا',
        'دریافت آگهی‌ها با مشکل مواجه شد.',
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [selectedFilter]);

  useEffect(() => {
    setLoading(true);
    fetchAds();
  }, [fetchAds]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchAds();
  };

  // باز کردن جزئیات آگهی
  const openDetails = (ad: Ad) => {
    setSelectedAd(ad);
    setDetailVisible(true);
  };

  const closeDetails = () => {
    setDetailVisible(false);
    setSelectedAd(null);
  };

  // باز کردن گالری تصاویر
  const openGallery = (images: string[]) => {
    if (!images || images.length === 0) return;

    setSelectedImages(images);
    setGalleryIndex(0);
    setGalleryVisible(true);
  };

  const closeGallery = () => {
    setGalleryVisible(false);
    setSelectedImages([]);
    setGalleryIndex(0);
  };

  // حذف آگهی
  const handleDelete = (id: string) => {
    Alert.alert(
      'حذف آگهی',
      'آیا از حذف این آگهی اطمینان داری؟',
      [
        {
          text: 'انصراف',
          style: 'cancel',
        },
        {
          text: 'حذف آگهی',
          style: 'destructive',
          onPress: async () => {
            try {
              setProcessingId(id);

              await deleteAdByAdmin(id);

              setAds(prev => prev.filter(ad => ad._id !== id));

              if (selectedAd?._id === id) {
                closeDetails();
              }

              Alert.alert('موفقیت', 'آگهی با موفقیت حذف شد.');
            } catch (error) {
              console.log('DELETE AD ERROR:', error);

              Alert.alert('خطا', 'حذف آگهی انجام نشد.');
            } finally {
              setProcessingId(null);
            }
          },
        },
      ],
    );
  };

  // تغییر وضعیت آگهی
  const handleStatusChange = (ad: Ad) => {
    if (ad.status !== 'ACTIVE' && ad.status !== 'INACTIVE') {
      return;
    }

    const newStatus: 'ACTIVE' | 'INACTIVE' =
      ad.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';

    const message =
      newStatus === 'ACTIVE'
        ? 'آیا می‌خواهی این آگهی فعال شود؟'
        : 'آیا می‌خواهی این آگهی غیرفعال شود؟';

    Alert.alert(
      'تغییر وضعیت آگهی',
      message,
      [
        {
          text: 'انصراف',
          style: 'cancel',
        },
        {
          text: 'تأیید',
          onPress: async () => {
            try {
              setProcessingId(ad._id);

              await changeAdStatus(ad._id, newStatus);

              setAds(prev =>
                prev.map(item =>
                  item._id === ad._id
                    ? { ...item, status: newStatus }
                    : item,
                ),
              );

              setSelectedAd(prev =>
                prev?._id === ad._id
                  ? { ...prev, status: newStatus }
                  : prev,
              );

              Alert.alert(
                'موفقیت',
                'وضعیت آگهی تغییر کرد.',
              );
            } catch (error) {
              console.log('CHANGE STATUS ERROR:', error);

              Alert.alert(
                'خطا',
                'تغییر وضعیت آگهی انجام نشد.',
              );
            } finally {
              setProcessingId(null);
            }
          },
        },
      ],
    );
  };

  // کارت خلاصه آگهی
  const renderAd = ({ item }: { item: Ad }) => {
    const sellerName = item.seller
      ? `${item.seller.firstName || ''} ${item.seller.lastName || ''}`.trim()
      : 'نامشخص';

    const firstImage = item.images?.[0];

    const canChangeStatus =
      item.status === 'ACTIVE' || item.status === 'INACTIVE';

    return (
      <Pressable
        style={styles.adCard}
        onPress={() => openDetails(item)}
      >
        <View style={styles.cardMain}>
          {firstImage ? (
            <Image
              source={{ uri: getImageUrl(firstImage) }}
              style={styles.productImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.noImage}>
              <Text style={styles.noImageText}>بدون تصویر</Text>
            </View>
          )}

          <View style={styles.cardInfo}>
            <Text style={styles.adTitle} numberOfLines={1}>
              {item.material || 'مواد اولیه'}
            </Text>

            <Text style={styles.adSubtitle} numberOfLines={1}>
              {item.woodType === 'NATURAL' ? 'چوب طبیعی' : 'چوب مصنوعی'}
              {' · '}
              {item.condition === 'NEW' ? 'نو' : 'دست دوم'}
            </Text>

            <Text style={styles.smallInfo}>
              کد رنگ: {item.color?.code || '---'}
              {' · '}
              ضخامت: {item.thickness ?? '---'}
            </Text>

            <Text style={styles.priceText}>
              {item.price != null
                ? `${Number(item.price).toLocaleString('fa-IR')} تومان`
                : 'قیمت تعیین نشده'}
            </Text>
          </View>
        </View>

        <View style={styles.cardFooter}>
          <View
            style={[
              styles.statusBadge,
              item.status === 'ACTIVE' && styles.activeBadge,
              item.status === 'PENDING' && styles.pendingBadge,
              item.status === 'REJECTED' && styles.rejectedBadge,
              item.status === 'SOLD' && styles.soldBadge,
              item.status === 'INACTIVE' && styles.inactiveBadge,
            ]}
          >
            <Text style={styles.statusText}>
              {getStatusLabel(item.status)}
            </Text>
          </View>

          <Text style={styles.sellerText} numberOfLines={1}>
            {item.seller?.city || '---'} · {sellerName}
          </Text>
        </View>

        <View style={styles.cardActions}>
          <Pressable
            style={styles.detailButton}
            onPress={() => openDetails(item)}
          >
            <Text style={styles.detailButtonText}>
              جزئیات
            </Text>
          </Pressable>

          {canChangeStatus && (
            <Pressable
              style={styles.statusButton}
              onPress={() => handleStatusChange(item)}
              disabled={processingId === item._id}
            >
              <Text style={styles.statusButtonText}>
                {item.status === 'ACTIVE' ? 'غیرفعال‌کردن' : 'فعال‌کردن'}
              </Text>
            </Pressable>
          )}

          <Pressable
            style={styles.deleteButton}
            onPress={() => handleDelete(item._id)}
            disabled={processingId === item._id}
          >
            {processingId === item._id ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <Text style={styles.deleteButtonText}>حذف</Text>
            )}
          </Pressable>
        </View>
      </Pressable>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#245B45" />
        <Text style={styles.loadingText}>
          در حال دریافت آگهی‌ها...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>مدیریت تمام آگهی‌ها</Text>

      {/* فیلتر وضعیت */}
      <FlatList
        horizontal
        data={FILTERS}
        keyExtractor={item => item.value}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filtersContainer}
        renderItem={({ item }) => (
          <Pressable
            style={[
              styles.filterButton,
              selectedFilter === item.value && styles.filterButtonActive,
            ]}
            onPress={() => setSelectedFilter(item.value)}
          >
            <Text
              style={[
                styles.filterText,
                selectedFilter === item.value && styles.filterTextActive,
              ]}
            >
              {item.label}
            </Text>
          </Pressable>
        )}
      />

      {/* فهرست آگهی‌ها */}
      <FlatList
        data={ads}
        keyExtractor={item => item._id}
        renderItem={renderAd}
        contentContainerStyle={styles.listContent}
        refreshing={refreshing}
        onRefresh={onRefresh}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              آگهی‌ای در این بخش وجود ندارد.
            </Text>
          </View>
        }
      />

      {/* پنجره جزئیات آگهی */}
      <Modal
        visible={detailVisible}
        animationType="slide"
        onRequestClose={closeDetails}
      >
        <View style={styles.detailModal}>
          <View style={styles.detailHeader}>
            <Text style={styles.detailHeaderTitle}>
              جزئیات آگهی
            </Text>

            <Pressable onPress={closeDetails}>
              <Text style={styles.closeText}>✕</Text>
            </Pressable>
          </View>

          {selectedAd && (
            <ScrollView
              contentContainerStyle={styles.detailContent}
              showsVerticalScrollIndicator={false}
            >
              <Pressable
                onPress={() => openGallery(selectedAd.images || [])}
              >
                {selectedAd.images?.[0] ? (
                  <Image
                    source={{
                      uri: getImageUrl(selectedAd.images[0]),
                    }}
                    style={styles.detailImage}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.detailNoImage}>
                    <Text style={styles.noImageText}>
                      تصویری ثبت نشده است
                    </Text>
                  </View>
                )}

                {selectedAd.images && selectedAd.images.length > 1 && (
                  <Text style={styles.galleryHint}>
                    مشاهده {selectedAd.images.length.toLocaleString('fa-IR')} تصویر
                  </Text>
                )}
              </Pressable>

              <Text style={styles.detailTitle}>
                {selectedAd.material || 'مواد اولیه'}
              </Text>

              <View style={styles.detailSection}>
                <Text style={styles.sectionTitle}>مشخصات آگهی</Text>

                <DetailRow label="نوع چوب" value={
                  selectedAd.woodType === 'NATURAL' ? 'طبیعی' : 'مصنوعی'
                } />

                <DetailRow label="وضعیت کالا" value={
                  selectedAd.condition === 'NEW' ? 'نو' : 'دست دوم'
                } />

                <DetailRow label="برند" value={selectedAd.brand || '---'} />
                <DetailRow
                  label="کد رنگ"
                  value={`${selectedAd.color?.code || '---'} ${selectedAd.color?.name ? `- ${selectedAd.color.name}` : ''}`}
                />
                <DetailRow label="طرح" value={selectedAd.design || '---'} />
                <DetailRow label="ضخامت" value={selectedAd.thickness ?? '---'} />
                <DetailRow label="طول" value={selectedAd.length ?? '---'} />
                <DetailRow label="عرض" value={selectedAd.width ?? '---'} />
                <DetailRow label="تعداد" value={selectedAd.quantity ?? '---'} />
                <DetailRow
                  label="قیمت"
                  value={
                    selectedAd.price != null
                      ? `${Number(selectedAd.price).toLocaleString('fa-IR')} تومان`
                      : 'تعیین نشده'
                  }
                />
                <DetailRow
                  label="وضعیت آگهی"
                  value={getStatusLabel(selectedAd.status)}
                />
              </View>

              {selectedAd.description ? (
                <View style={styles.detailSection}>
                  <Text style={styles.sectionTitle}>
                    توضیحات فروشنده
                  </Text>
                  <Text style={styles.descriptionText}>
                    {selectedAd.description}
                  </Text>
                </View>
              ) : null}

              {selectedAd.status === 'REJECTED' &&
                selectedAd.rejectionReason ? (
                  <View style={styles.detailSection}>
                    <Text style={styles.sectionTitle}>
                      دلیل رد آگهی
                    </Text>
                    <Text style={styles.descriptionText}>
                      {selectedAd.rejectionReason}
                    </Text>
                  </View>
                ) : null}

              <View style={styles.detailSection}>
                <Text style={styles.sectionTitle}>
                  اطلاعات فروشنده
                </Text>

                <DetailRow
                  label="نام"
                  value={`${selectedAd.seller?.firstName || ''} ${selectedAd.seller?.lastName || ''}`.trim() || '---'}
                />
                <DetailRow
                  label="تلفن"
                  value={selectedAd.seller?.phone || '---'}
                />
                <DetailRow
                  label="استان"
                  value={selectedAd.seller?.province || '---'}
                />
                <DetailRow
                  label="شهر"
                  value={selectedAd.seller?.city || '---'}
                />
              </View>

              <View style={styles.detailActions}>
                {(selectedAd.status === 'ACTIVE' ||
                  selectedAd.status === 'INACTIVE') && (
                  <Pressable
                    style={styles.statusButton}
                    onPress={() => handleStatusChange(selectedAd)}
                    disabled={processingId === selectedAd._id}
                  >
                    <Text style={styles.statusButtonText}>
                      {selectedAd.status === 'ACTIVE'
                        ? 'غیرفعال‌کردن آگهی'
                        : 'فعال‌کردن آگهی'}
                    </Text>
                  </Pressable>
                )}

                <Pressable
                  style={styles.deleteDetailButton}
                  onPress={() => handleDelete(selectedAd._id)}
                  disabled={processingId === selectedAd._id}
                >
                  <Text style={styles.deleteButtonText}>
                    حذف آگهی
                  </Text>
                </Pressable>
              </View>
            </ScrollView>
          )}
        </View>
      </Modal>

      {/* گالری تمام صفحه */}
      <Modal
        visible={galleryVisible}
        transparent={false}
        animationType="fade"
        statusBarTranslucent
        onRequestClose={closeGallery}
      >
        <View style={styles.galleryContainer}>
          <Pressable
            style={styles.galleryCloseButton}
            onPress={closeGallery}
          >
            <Text style={styles.galleryCloseText}>✕</Text>
          </Pressable>

          <Text style={styles.galleryCounter}>
            {(galleryIndex + 1).toLocaleString('fa-IR')}
            {' از '}
            {selectedImages.length.toLocaleString('fa-IR')}
          </Text>

          <FlatList
            data={selectedImages}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => `${item}-${index}`}
            getItemLayout={(_, index) => ({
              length: width,
              offset: width * index,
              index,
            })}
            onMomentumScrollEnd={event => {
              const index = Math.round(
                event.nativeEvent.contentOffset.x / width,
              );

              setGalleryIndex(index);
            }}
            renderItem={({ item }) => (
              <View
                style={{
                  width,
                  height,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Image
                  source={{ uri: getImageUrl(item) }}
                  style={{
                    width,
                    height: height * 0.75,
                  }}
                  resizeMode="contain"
                />
              </View>
            )}
          />

          <View style={styles.galleryIndicators}>
            {selectedImages.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.galleryDot,
                  galleryIndex === index && styles.galleryDotActive,
                ]}
              />
            ))}
          </View>
        </View>
      </Modal>
    </View>
  );
}

// ردیف نمایش مشخصات
function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{String(value)}</Text>
    </View>
  );
}