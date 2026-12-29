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
  TextInput,
  useWindowDimensions,
} from 'react-native';

import {
  getPendingAds,
  approveAd,
  rejectAd,
} from '../../services/adminService';

import styles from './pending-ads.styles';

const IMAGE_BASE_URL =
  'https://mdf-market-images.s3.ir-central1.arvanstorage.ir/';

type Seller = {
  firstName?: string;
  lastName?: string;
  phone?: string;
  province?: string;
  city?: string;
};

type PendingAd = {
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
  seller?: Seller;
};

export default function PendingAdsScreen() {
  const { width, height } = useWindowDimensions();

  const [ads, setAds] = useState<PendingAd[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Gallery
  const [galleryVisible, setGalleryVisible] = useState(false);
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [galleryIndex, setGalleryIndex] = useState(0);

  // Reject modal
  const [rejectModalVisible, setRejectModalVisible] = useState(false);
  const [selectedAdId, setSelectedAdId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [rejectLoading, setRejectLoading] = useState(false);

  // دریافت آگهی‌های در انتظار تأیید
  const fetchPendingAds = useCallback(async () => {
    try {
      const response = await getPendingAds();

      setAds(response?.ads || []);
    } catch (error) {
      console.log('GET PENDING ADS ERROR:', error);

      Alert.alert(
        'خطا',
        'دریافت آگهی‌های در انتظار تأیید با مشکل مواجه شد.',
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchPendingAds();
  }, [fetchPendingAds]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchPendingAds();
  };

  // ساخت آدرس تصویر
  const getImageUrl = (imagePath: string) => {
    if (!imagePath) return '';

    if (imagePath.startsWith('http')) {
      return imagePath;
    }

    return `${IMAGE_BASE_URL}${imagePath.replace(/^\/+/, '')}`;
  };

  // باز کردن گالری
  const openGallery = (images: string[]) => {
    if (!images || images.length === 0) return;

    setSelectedImages(images);
    setGalleryIndex(0);
    setGalleryVisible(true);
  };

  // بستن گالری
  const closeGallery = () => {
    setGalleryVisible(false);
    setSelectedImages([]);
    setGalleryIndex(0);
  };

  // تأیید آگهی
  const handleApprove = (id: string) => {
    Alert.alert(
      'تأیید آگهی',
      'آیا از تأیید این آگهی اطمینان داری؟',
      [
        {
          text: 'انصراف',
          style: 'cancel',
        },
        {
          text: 'تأیید',
          onPress: async () => {
            try {
              await approveAd(id);

              setAds(prev => prev.filter(ad => ad._id !== id));

              Alert.alert('موفقیت', 'آگهی با موفقیت تأیید شد.');
            } catch (error) {
              console.log('APPROVE ERROR:', error);

              Alert.alert('خطا', 'تأیید آگهی انجام نشد.');
            }
          },
        },
      ],
    );
  };

  // باز کردن پنجره رد آگهی
  const openRejectModal = (id: string) => {
    setSelectedAdId(id);
    setRejectionReason('');
    setRejectModalVisible(true);
  };

  // رد آگهی
  const handleReject = async () => {
    if (!selectedAdId) return;

    if (!rejectionReason.trim()) {
      Alert.alert('توجه', 'لطفاً دلیل رد آگهی را وارد کن.');
      return;
    }

    try {
      setRejectLoading(true);

      await rejectAd(selectedAdId, rejectionReason.trim());

      setAds(prev =>
        prev.filter(ad => ad._id !== selectedAdId),
      );

      setRejectModalVisible(false);
      setSelectedAdId(null);
      setRejectionReason('');

      Alert.alert('موفقیت', 'آگهی با موفقیت رد شد.');
    } catch (error) {
      console.log('REJECT ERROR:', error);

      Alert.alert('خطا', 'رد آگهی انجام نشد.');
    } finally {
      setRejectLoading(false);
    }
  };

  // کارت هر آگهی
  const renderAd = ({ item }: { item: PendingAd }) => {
    const sellerName = item.seller
      ? `${item.seller.firstName || ''} ${item.seller.lastName || ''}`.trim()
      : 'نامشخص';

    const firstImage = item.images?.[0];

    return (
      <View style={styles.adCard}>
        <Pressable
          onPress={() => openGallery(item.images || [])}
          disabled={!item.images || item.images.length === 0}
        >
          {firstImage ? (
            <Image
              source={{ uri: getImageUrl(firstImage) }}
              style={styles.productImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.noImage}>
              <Text style={styles.noImageText}>
                تصویری ثبت نشده است
              </Text>
            </View>
          )}

          {item.images && item.images.length > 1 && (
            <View style={styles.imageCount}>
              <Text style={styles.imageCountText}>
                {item.images.length.toLocaleString('fa-IR')} تصویر
              </Text>
            </View>
          )}
        </Pressable>

        <View style={styles.adContent}>
          <Text style={styles.adTitle}>
            {item.material || 'مواد اولیه'}
          </Text>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>نوع چوب:</Text>
            <Text style={styles.infoValue}>
              {item.woodType === 'NATURAL'
                ? 'طبیعی'
                : item.woodType === 'ARTIFICIAL'
                  ? 'مصنوعی'
                  : 'نامشخص'}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>وضعیت:</Text>
            <Text style={styles.infoValue}>
              {item.condition === 'NEW'
                ? 'نو'
                : item.condition === 'USED'
                  ? 'دست دوم'
                  : 'نامشخص'}
            </Text>
          </View>

          {item.brand ? (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>برند:</Text>
              <Text style={styles.infoValue}>{item.brand}</Text>
            </View>
          ) : null}

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>کد رنگ:</Text>
            <Text style={styles.infoValue}>
              {item.color?.code || '---'}
              {item.color?.name ? ` - ${item.color.name}` : ''}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>طرح:</Text>
            <Text style={styles.infoValue}>
              {item.design || '---'}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>ضخامت:</Text>
            <Text style={styles.infoValue}>
              {item.thickness ?? '---'}
            </Text>
          </View>

          <View style={styles.dimensionsContainer}>
            <Text style={styles.sectionTitle}>ابعاد و مقدار</Text>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>طول:</Text>
              <Text style={styles.infoValue}>
                {item.length ?? '---'}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>عرض:</Text>
              <Text style={styles.infoValue}>
                {item.width ?? '---'}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>تعداد:</Text>
              <Text style={styles.infoValue}>
                {item.quantity ?? '---'}
              </Text>
            </View>
          </View>

          {item.description ? (
            <View style={styles.descriptionContainer}>
              <Text style={styles.sectionTitle}>توضیحات فروشنده</Text>
              <Text style={styles.descriptionText}>
                {item.description}
              </Text>
            </View>
          ) : null}

          <View style={styles.priceContainer}>
            <Text style={styles.priceLabel}>قیمت:</Text>
            <Text style={styles.priceValue}>
              {item.price != null
                ? `${Number(item.price).toLocaleString('fa-IR')} تومان`
                : 'تعیین نشده'}
            </Text>
          </View>

          <View style={styles.sellerContainer}>
            <Text style={styles.sectionTitle}>اطلاعات فروشنده</Text>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>نام:</Text>
              <Text style={styles.infoValue}>{sellerName}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>تلفن:</Text>
              <Text style={styles.infoValue}>
                {item.seller?.phone || '---'}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>استان:</Text>
              <Text style={styles.infoValue}>
                {item.seller?.province || '---'}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>شهر:</Text>
              <Text style={styles.infoValue}>
                {item.seller?.city || '---'}
              </Text>
            </View>
          </View>

          <View style={styles.actionsContainer}>
            <Pressable
              style={styles.approveButton}
              onPress={() => handleApprove(item._id)}
            >
              <Text style={styles.actionButtonText}>
                تأیید آگهی
              </Text>
            </Pressable>

            <Pressable
              style={styles.rejectButton}
              onPress={() => openRejectModal(item._id)}
            >
              <Text style={styles.actionButtonText}>
                رد آگهی
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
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
      <FlatList
        data={ads}
        keyExtractor={item => item._id}
        renderItem={renderAd}
        contentContainerStyle={styles.content}
        refreshing={refreshing}
        onRefresh={onRefresh}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              در حال حاضر آگهی در انتظاری وجود ندارد.
            </Text>
          </View>
        }
      />

      {/* گالری تصاویر */}
      <Modal
        visible={galleryVisible}
        transparent={false}
        animationType="fade"
        onRequestClose={closeGallery}
        statusBarTranslucent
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
            initialNumToRender={1}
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

      {/* پنجره دلیل رد آگهی */}
      <Modal
        visible={rejectModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setRejectModalVisible(false)}
      >
        <View style={styles.rejectModalOverlay}>
          <View style={styles.rejectModalContainer}>
            <Text style={styles.rejectModalTitle}>
              دلیل رد آگهی
            </Text>

            <TextInput
              style={styles.rejectInput}
              placeholder="دلیل رد آگهی را بنویس..."
              placeholderTextColor="#888888"
              value={rejectionReason}
              onChangeText={setRejectionReason}
              multiline
              textAlignVertical="top"
            />

            <View style={styles.rejectModalActions}>
              <Pressable
                style={styles.cancelButton}
                onPress={() => setRejectModalVisible(false)}
                disabled={rejectLoading}
              >
                <Text style={styles.modalButtonText}>
                  انصراف
                </Text>
              </Pressable>

              <Pressable
                style={styles.confirmRejectButton}
                onPress={handleReject}
                disabled={rejectLoading}
              >
                {rejectLoading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.modalButtonText}>
                    ثبت رد آگهی
                  </Text>
                )}
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}