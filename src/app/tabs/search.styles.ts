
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
  red: '#D9534F',
  black: '#111111',
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    padding: 16,
    paddingBottom: 40,
  },

  pageHeader: {
    marginBottom: 20,
    alignItems: 'flex-end',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 13,
    color: COLORS.muted,
    textAlign: 'right',
    lineHeight: 22,
  },

  formCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  formTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.dark,
    textAlign: 'right',
    marginBottom: 15,
  },

  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },

  categoryCard: {
    width: '48%',
    minHeight: 58,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.input,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },

  categoryCardActive: {
    backgroundColor: COLORS.greenLight,
    borderColor: COLORS.green,
    borderWidth: 1.5,
  },

  categoryText: {
    fontSize: 13,
    color: COLORS.text,
    fontWeight: '600',
    textAlign: 'center',
  },

  categoryTextActive: {
    color: COLORS.green,
    fontWeight: 'bold',
  },

  separator: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 20,
  },

  inputGroup: {
    marginBottom: 15,
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'right',
    marginBottom: 8,
  },

  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    backgroundColor: COLORS.input,
    paddingHorizontal: 13,
    paddingVertical: 10,
    fontSize: 14,
    color: COLORS.dark,
  },

  customBrandInput: {
    marginTop: 10,
  },

  dropdown: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    backgroundColor: COLORS.input,
    paddingHorizontal: 13,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  dropdownText: {
    fontSize: 14,
    color: COLORS.dark,
    textAlign: 'right',
    flex: 1,
  },

  placeholderText: {
    color: COLORS.muted,
  },

  dropdownArrow: {
    fontSize: 20,
    color: COLORS.green,
    marginLeft: 8,
  },

  conditionOptions: {
    flexDirection: 'row-reverse',
    gap: 8,
  },

  conditionOption: {
    flex: 1,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    backgroundColor: COLORS.input,
  },

  conditionOptionActive: {
    backgroundColor: COLORS.greenLight,
    borderColor: COLORS.green,
  },

  conditionOptionText: {
    fontSize: 13,
    color: COLORS.text,
    fontWeight: '500',
  },

  conditionOptionTextActive: {
    color: COLORS.green,
    fontWeight: 'bold',
  },

  searchButton: {
    height: 52,
    backgroundColor: COLORS.green,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },

  disabledButton: {
    opacity: 0.6,
  },

  searchButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  resultsSection: {
    marginTop: 10,
  },

  resultsHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  resultsTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: COLORS.dark,
    textAlign: 'right',
  },

  resultsSubtitle: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 5,
    textAlign: 'right',
  },

  countBadge: {
    backgroundColor: COLORS.greenLight,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  resultsCount: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: 'bold',
  },

  emptyBox: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  emptyIcon: {
    fontSize: 38,
    color: COLORS.green,
    marginBottom: 10,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 8,
  },

  emptyDescription: {
    fontSize: 13,
    color: COLORS.muted,
    textAlign: 'center',
    lineHeight: 22,
  },

  adCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 14,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  adCardPressed: {
    opacity: 0.85,
    borderColor: COLORS.green,
  },

  cardDetailsHint: {
    color: COLORS.green,
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'left',
    marginTop: 12,
  },

  adHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  adType: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.green,
  },

  conditionBadge: {
    backgroundColor: COLORS.greenLight,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  condition: {
    fontSize: 11,
    color: COLORS.green,
    fontWeight: '600',
  },

  productInfo: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    marginBottom: 15,
  },

  productIconBox: {
    width: 105,
    height: 100,
    borderRadius: 12,
    backgroundColor: COLORS.background,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },

  imagePressable: {
    width: '100%',
    height: '100%',
  },

  productImage: {
    width: '100%',
    height: '100%',
  },

  productIcon: {
    fontSize: 36,
    color: COLORS.green,
  },

  imageCountBadge: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: 'rgba(0,0,0,0.65)',
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 8,
  },

  imageCountText: {
    color: '#FFFFFF',
    fontSize: 10,
  },

  productDetails: {
    flex: 1,
    marginRight: 13,
    alignItems: 'flex-end',
  },

  productName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 7,
    textAlign: 'right',
  },

  productBrand: {
    fontSize: 13,
    color: COLORS.text,
    marginBottom: 6,
    textAlign: 'right',
  },

  productCode: {
    fontSize: 12,
    color: COLORS.muted,
    marginBottom: 4,
    textAlign: 'right',
  },

  detailsContainer: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-around',
    backgroundColor: COLORS.input,
    borderRadius: 10,
    paddingVertical: 12,
    marginBottom: 12,
  },

  detailsRow: {
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 4,
  },

  detailValue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.dark,
    textAlign: 'center',
    marginBottom: 5,
  },

  detailLabel: {
    fontSize: 11,
    color: COLORS.muted,
  },

  priceSection: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  priceLabel: {
    fontSize: 13,
    color: COLORS.muted,
  },

  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.green,
  },

  sellerSection: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    flexWrap: 'wrap',
    gap: 5,
  },

  sellerName: {
    fontSize: 12,
    color: COLORS.text,
  },

  sellerPhone: {
    fontSize: 12,
    color: COLORS.green,
    fontWeight: '600',
  },

  description: {
    fontSize: 12,
    color: COLORS.muted,
    textAlign: 'right',
    lineHeight: 21,
    marginTop: 12,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },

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

  modalSearchInput: {
    minHeight: 45,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 10,
    color: COLORS.dark,
    textAlign: 'right',
  },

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

  galleryContainer: {
    flex: 1,
    backgroundColor: COLORS.black,
    justifyContent: 'center',
    alignItems: 'center',
  },

  galleryCloseButton: {
    position: 'absolute',
    top: 45,
    right: 20,
    zIndex: 10,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  galleryCloseText: {
    color: '#FFFFFF',
    fontSize: 22,
  },

  galleryCounter: {
    position: 'absolute',
    top: 55,
    color: '#FFFFFF',
    fontSize: 14,
    zIndex: 5,
  },

  galleryIndicators: {
    position: 'absolute',
    bottom: 35,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  galleryDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#777777',
  },

  galleryDotActive: {
    width: 20,
    backgroundColor: '#FFFFFF',
  },
});

export default styles;
