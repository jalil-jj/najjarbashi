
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
  red: '#C0392B',
  redLight: '#FCEAE8',
  orange: '#B7791F',
  orangeLight: '#FFF3D9',
  blue: '#3478A5',
  blueLight: '#E8F2F8',
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  centerContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: COLORS.muted,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 22,
    paddingBottom: 35,
  },

  pageTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: COLORS.dark,
    textAlign: 'right',
    marginBottom: 20,
  },

  summaryContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 22,
  },

  summaryCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  summaryNumber: {
    fontSize: 23,
    fontWeight: 'bold',
    color: COLORS.green,
  },

  summaryLabel: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 5,
  },

  emptyContainer: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 25,
    alignItems: 'center',
    marginTop: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 10,
  },

  emptyText: {
    fontSize: 13,
    color: COLORS.muted,
    textAlign: 'center',
    lineHeight: 23,
  },

  adCard: {
    backgroundColor: COLORS.card,
    borderRadius: 17,
    padding: 15,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  adHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  categoryText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.dark,
  },

  statusBadge: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
  },

  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
  },

  activeStatus: {
    backgroundColor: COLORS.greenLight,
  },

  pendingStatus: {
    backgroundColor: COLORS.orangeLight,
  },

  rejectedStatus: {
    backgroundColor: COLORS.redLight,
  },

  soldStatus: {
    backgroundColor: COLORS.blueLight,
  },

  inactiveStatus: {
    backgroundColor: '#EEEEEE',
  },

  adContent: {
    flexDirection: 'row-reverse',
    alignItems: 'flex-start',
    gap: 13,
  },

  adImage: {
    width: 112,
    height: 112,
    borderRadius: 12,
    backgroundColor: COLORS.background,
  },

  imagePlaceholder: {
    width: 112,
    height: 112,
    borderRadius: 12,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },

  placeholderText: {
    fontSize: 11,
    color: COLORS.muted,
  },

  adInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },

  adTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 9,
    textAlign: 'right',
  },

  detailText: {
    fontSize: 12,
    color: COLORS.text,
    marginBottom: 7,
    textAlign: 'right',
  },

  extraInfo: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginTop: 14,
    paddingTop: 12,
  },

  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.greenLight,
    padding: 12,
    borderRadius: 11,
    marginTop: 9,
  },

  priceLabel: {
    fontSize: 13,
    color: COLORS.text,
  },

  priceText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.green,
  },

  rejectionBox: {
    backgroundColor: COLORS.redLight,
    borderRadius: 10,
    padding: 12,
    marginTop: 12,
  },

  rejectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.red,
    textAlign: 'right',
    marginBottom: 6,
  },

  rejectionText: {
    fontSize: 12,
    color: COLORS.dark,
    textAlign: 'right',
    lineHeight: 21,
  },


  editButton: {
    backgroundColor: '#245B45',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 14,
  },

  editButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },


  deleteButton: {
    backgroundColor: COLORS.redLight,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 14,
  },

  deleteButtonText: {
    color: COLORS.red,
    fontSize: 13,
    fontWeight: 'bold',
  },
});

export default styles;
