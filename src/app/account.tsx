
import {
  View,
  Text,
  ScrollView,
  Pressable,
  ActivityIndicator,
  TextInput,
  Modal,
  Alert,
} from 'react-native';

import { router } from 'expo-router';
import { useEffect, useState } from 'react';

import { getMyProfile, updateMyProfile } from '../services/profileService';
import { iranLocations, provinceList } from '../data/iranLocations';
import { styles } from './account.styles';

type Customer = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  province: string;
  city: string;
};

type PickerType = 'province' | 'city' | null;

export default function AccountScreen() {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [province, setProvince] = useState('');
  const [city, setCity] = useState('');

  const [picker, setPicker] = useState<PickerType>(null);

  const fetchProfile = async () => {
    try {
      const data = await getMyProfile();

      setCustomer(data);
      setFirstName(data.firstName || '');
      setLastName(data.lastName || '');
      setProvince(data.province || '');
      setCity(data.city || '');
    } catch (error) {
      console.log('ACCOUNT ERROR:', error);
      Alert.alert('خطا', 'دریافت اطلاعات حساب انجام نشد.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const startEditing = () => {
    if (!customer) return;

    setFirstName(customer.firstName);
    setLastName(customer.lastName);
    setProvince(customer.province);
    setCity(customer.city);
    setEditing(true);
  };

  const cancelEditing = () => {
    if (customer) {
      setFirstName(customer.firstName);
      setLastName(customer.lastName);
      setProvince(customer.province);
      setCity(customer.city);
    }

    setEditing(false);
    setPicker(null);
  };

  const saveChanges = async () => {
    if (!firstName.trim() || !lastName.trim()) {
      Alert.alert('اطلاعات ناقص', 'نام و نام خانوادگی را وارد کنید.');
      return;
    }

    if (!province || !city) {
      Alert.alert('اطلاعات ناقص', 'استان و شهر را انتخاب کنید.');
      return;
    }

    setSaving(true);

    try {
      await updateMyProfile({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        province,
        city,
      });

      const updatedCustomer: Customer = {
        ...customer!,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        province,
        city,
      };

      setCustomer(updatedCustomer);
      setEditing(false);

      Alert.alert('موفق', 'اطلاعات حساب با موفقیت ویرایش شد.');
    } catch (error: any) {
      console.log('UPDATE PROFILE ERROR:', error?.response?.data || error);
      Alert.alert(
        'خطا',
        error?.response?.data?.message || 'ویرایش اطلاعات انجام نشد.'
      );
    } finally {
      setSaving(false);
    }
  };

  const InfoRow = ({
    label,
    value,
  }: {
    label: string;
    value: string;
  }) => (
    <View style={styles.infoRow}>
      <Text style={styles.infoValue}>{value || 'ثبت نشده'}</Text>
      <Text style={styles.infoLabel}>{label}</Text>
    </View>
  );

  const renderPicker = () => {
    const options =
      picker === 'province'
        ? provinceList
        : picker === 'city'
          ? iranLocations[province] || []
          : [];

    return (
      <Modal
        visible={picker !== null}
        transparent
        animationType="slide"
        onRequestClose={() => setPicker(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              {picker === 'province' ? 'انتخاب استان' : 'انتخاب شهر'}
            </Text>

            <ScrollView>
              {options.map((item) => (
                <Pressable
                  key={item}
                  style={styles.option}
                  onPress={() => {
                    if (picker === 'province') {
                      setProvince(item);
                      setCity('');
                    } else {
                      setCity(item);
                    }

                    setPicker(null);
                  }}
                >
                  <Text style={styles.optionText}>{item}</Text>
                </Pressable>
              ))}
            </ScrollView>

            <Pressable
              style={styles.modalClose}
              onPress={() => setPicker(null)}
            >
              <Text style={styles.modalCloseText}>بستن</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    );
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backIcon}>›</Text>
        </Pressable>

        <Text style={styles.headerTitle}>اطلاعات حساب کاربری</Text>

        <View style={styles.headerSpace} />
      </View>

      {loading ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#245B45" />
          <Text style={styles.loadingText}>
            در حال دریافت اطلاعات...
          </Text>
        </View>
      ) : !customer ? (
        <View style={styles.errorCard}>
          <Text style={styles.errorText}>
            دریافت اطلاعات با مشکل مواجه شد.
          </Text>

          <Pressable onPress={fetchProfile}>
            <Text style={styles.backText}>تلاش مجدد</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarIcon}>👤</Text>
            </View>

            <Text style={styles.customerName}>
              {customer.firstName} {customer.lastName}
            </Text>

            <Text style={styles.customerPhone}>
              {customer.phone}
            </Text>

            <View style={styles.memberBadge}>
              <Text style={styles.memberText}>عضو نجارباشی</Text>
            </View>
          </View>

          {!editing ? (
            <>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>مشخصات فردی</Text>

                <View style={styles.infoCard}>
                  <InfoRow label="نام" value={customer.firstName} />
                  <View style={styles.separator} />

                  <InfoRow label="نام خانوادگی" value={customer.lastName} />
                  <View style={styles.separator} />

                  <InfoRow label="شماره موبایل" value={customer.phone} />
                  <View style={styles.separator} />

                  <InfoRow label="شناسه کاربری" value={customer.id} />
                </View>
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>محل فعالیت</Text>

                <View style={styles.infoCard}>
                  <InfoRow label="استان" value={customer.province} />
                  <View style={styles.separator} />

                  <InfoRow label="شهر" value={customer.city} />
                </View>
              </View>

              <Pressable
                style={styles.editButton}
                onPress={startEditing}
              >
                <Text style={styles.editButtonText}>ویرایش اطلاعات</Text>
              </Pressable>
            </>
          ) : (
            <>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>ویرایش مشخصات فردی</Text>

                <View style={styles.formCard}>
                  <Text style={styles.inputLabel}>نام</Text>
                  <TextInput
                    style={styles.input}
                    value={firstName}
                    onChangeText={setFirstName}
                    placeholder="نام خود را وارد کنید"
                    placeholderTextColor="#999"
                    textAlign="right"
                  />

                  <Text style={styles.inputLabel}>نام خانوادگی</Text>
                  <TextInput
                    style={styles.input}
                    value={lastName}
                    onChangeText={setLastName}
                    placeholder="نام خانوادگی خود را وارد کنید"
                    placeholderTextColor="#999"
                    textAlign="right"
                  />

                  <Text style={styles.inputLabel}>شماره موبایل</Text>
                  <View style={styles.readOnlyInput}>
                    <Text style={styles.readOnlyText}>{customer.phone}</Text>
                  </View>

                  <Text style={styles.inputLabel}>شناسه کاربری</Text>
                  <View style={styles.readOnlyInput}>
                    <Text style={styles.readOnlyText}>{customer.id}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>ویرایش محل فعالیت</Text>

                <View style={styles.formCard}>
                  <Text style={styles.inputLabel}>استان</Text>

                  <Pressable
                    style={styles.selectButton}
                    onPress={() => setPicker('province')}
                  >
                    <Text style={styles.selectText}>
                      {province || 'انتخاب استان'}
                    </Text>
                    <Text style={styles.selectArrow}>⌄</Text>
                  </Pressable>

                  <Text style={styles.inputLabel}>شهر</Text>

                  <Pressable
                    style={[
                      styles.selectButton,
                      !province && styles.disabledButton,
                    ]}
                    disabled={!province}
                    onPress={() => setPicker('city')}
                  >
                    <Text style={styles.selectText}>
                      {city || 'انتخاب شهر'}
                    </Text>
                    <Text style={styles.selectArrow}>⌄</Text>
                  </Pressable>
                </View>
              </View>

              <Pressable
                style={styles.saveButton}
                onPress={saveChanges}
                disabled={saving}
              >
                {saving ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.saveButtonText}>ذخیره تغییرات</Text>
                )}
              </Pressable>

              <Pressable
                style={styles.cancelButton}
                onPress={cancelEditing}
                disabled={saving}
              >
                <Text style={styles.cancelButtonText}>انصراف</Text>
              </Pressable>
            </>
          )}
        </>
      )}

      {renderPicker()}
    </ScrollView>
  );
}
