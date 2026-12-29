import { StyleSheet } from 'react-native';

const COLORS = {
  background: '#F5F1E8',
  card: '#FFFFFF',
  green: '#245B45',
  greenLight: '#E8F0EA',
  dark: '#252A27',
  text: '#454B46',
  muted: '#8B918B',
  border: '#E5E8E3',
  input: '#FAFBF9',
};

export const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  container: {
    flexGrow: 1,
    padding: 22,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 35,
  },

  // لوگو
  logoBox: {
    width: 65,
    height: 65,
    backgroundColor: COLORS.green,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoIcon: {
    fontSize: 35,
    color: '#FFFFFF',
  },

  appName: {
    fontSize: 23,
    fontWeight: 'bold',
    color: COLORS.green,
    marginTop: 12,
  },

  subtitle: {
    fontSize: 13,
    color: '#777777',
    marginTop: 7,
    marginBottom: 25,
  },

  // کارت فرم
  formCard: {
    width: '100%',
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
  },

  title: {
    fontSize: 21,
    fontWeight: 'bold',
    color: COLORS.dark,
    textAlign: 'right',
  },

  description: {
    fontSize: 12,
    color: COLORS.muted,
    textAlign: 'right',
    marginTop: 9,
    marginBottom: 25,
  },

  // ورودی‌ها
  inputGroup: {
    marginBottom: 18,
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.dark,
    textAlign: 'right',
    marginBottom: 9,
  },

  input: {
    height: 52,
    backgroundColor: COLORS.input,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 11,
    paddingHorizontal: 13,
    fontSize: 14,
    color: COLORS.dark,
    textAlign: 'right',
  },

  // انتخاب استان و شهر
  locationSelector: {
    minHeight: 52,
    backgroundColor: COLORS.input,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 11,
    paddingHorizontal: 13,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  locationSelectorText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.dark,
    textAlign: 'right',
  },

  locationPlaceholder: {
    color: COLORS.muted,
  },

  locationSelectorDisabled: {
    opacity: 0.5,
  },

  dropdownArrow: {
    fontSize: 20,
    color: COLORS.green,
    marginLeft: 8,
  },

  // رمز عبور
  passwordContainer: {
    height: 52,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: COLORS.input,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 11,
    paddingHorizontal: 12,
  },

  passwordInput: {
    flex: 1,
    height: '100%',
    fontSize: 14,
    color: COLORS.dark,
    textAlign: 'right',
  },

  showPassword: {
    fontSize: 11,
    color: COLORS.green,
    fontWeight: 'bold',
    paddingHorizontal: 5,
  },

  // دکمه ثبت‌نام
  registerButton: {
    height: 54,
    backgroundColor: COLORS.green,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },

  disabledButton: {
    opacity: 0.6,
  },

  registerButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // ورود به حساب
  loginRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
    gap: 5,
  },

  loginText: {
    fontSize: 12,
    color: '#777777',
  },

  loginLink: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.green,
  },

  // توضیحات پایین صفحه
  footer: {
    fontSize: 11,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 22,
    lineHeight: 20,
  },

  // پس‌زمینه مودال
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },

  modalBackdrop: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },

  // پنجره انتخاب
  modalContent: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    padding: 18,
    maxHeight: '80%',
  },

  modalTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.dark,
    textAlign: 'center',
    marginBottom: 15,
  },

  modalSubtitle: {
    fontSize: 12,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: -7,
    marginBottom: 12,
  },

  modalList: {
    flexGrow: 0,
    flexShrink: 1,
  },

  // گزینه‌های استان و شهر
  modalOption: {
    minHeight: 48,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },

  modalOptionText: {
    fontSize: 14,
    color: COLORS.text,
    textAlign: 'right',
  },

  selectedMark: {
    color: COLORS.green,
    fontSize: 18,
    fontWeight: 'bold',
  },

  // دکمه بستن مودال
  modalCloseButton: {
    height: 46,
    backgroundColor: COLORS.green,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },

  modalCloseText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});