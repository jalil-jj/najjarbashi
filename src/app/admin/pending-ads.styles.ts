import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  // Main
  container: {
    flex: 1,
    backgroundColor: '#F5F1E8',
  },

  content: {
    padding: 15,
    paddingBottom: 30,
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: '#F5F1E8',
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#252A27',
  },

  emptyContainer: {
    flex: 1,
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyText: {
    fontSize: 15,
    color: '#777777',
    textAlign: 'center',
  },

  // Ad Card
  adCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },

  productImage: {
    width: '100%',
    height: 220,
    backgroundColor: '#EEEEEE',
  },

  noImage: {
    width: '100%',
    height: 180,
    backgroundColor: '#EEEEEE',
    justifyContent: 'center',
    alignItems: 'center',
  },

  noImageText: {
    color: '#777777',
    fontSize: 14,
  },

  imageCount: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    backgroundColor: 'rgba(0,0,0,0.65)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  imageCountText: {
    color: '#FFFFFF',
    fontSize: 12,
  },

  adContent: {
    padding: 16,
  },

  adTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#245B45',
    marginBottom: 15,
    textAlign: 'right',
  },

  infoRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  infoLabel: {
    fontSize: 14,
    color: '#777777',
    fontWeight: '500',
  },

  infoValue: {
    flex: 1,
    fontSize: 14,
    color: '#252A27',
    textAlign: 'left',
    marginRight: 12,
  },

  // Dimensions
  dimensionsContainer: {
    backgroundColor: '#F7F7F4',
    padding: 12,
    borderRadius: 10,
    marginTop: 8,
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#245B45',
    marginBottom: 12,
    textAlign: 'right',
  },

  // Description
  descriptionContainer: {
    backgroundColor: '#F7F7F4',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },

  descriptionText: {
    fontSize: 14,
    lineHeight: 24,
    color: '#252A27',
    textAlign: 'right',
  },

  // Price
  priceContainer: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#EDF4EF',
    padding: 14,
    borderRadius: 10,
    marginBottom: 15,
  },

  priceLabel: {
    fontSize: 14,
    color: '#245B45',
    fontWeight: 'bold',
  },

  priceValue: {
    fontSize: 16,
    color: '#245B45',
    fontWeight: 'bold',
  },

  // Seller
  sellerContainer: {
    backgroundColor: '#F7F7F4',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },

  // Actions
  actionsContainer: {
    flexDirection: 'row-reverse',
    gap: 10,
    marginTop: 5,
  },

  approveButton: {
    flex: 1,
    backgroundColor: '#245B45',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },

  rejectButton: {
    flex: 1,
    backgroundColor: '#C0392B',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },

  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

  // Full Screen Gallery
  galleryContainer: {
    flex: 1,
    backgroundColor: '#111111',
    justifyContent: 'center',
    alignItems: 'center',
  },

  galleryCloseButton: {
    position: 'absolute',
    top: 55,
    right: 20,
    zIndex: 10,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#333333',
    alignItems: 'center',
    justifyContent: 'center',
  },

  galleryCloseText: {
    color: '#FFFFFF',
    fontSize: 22,
  },

  galleryCounter: {
    position: 'absolute',
    top: 67,
    alignSelf: 'center',
    zIndex: 10,
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  galleryIndicators: {
    position: 'absolute',
    bottom: 45,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  galleryDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#777777',
  },

  galleryDotActive: {
    width: 19,
    backgroundColor: '#FFFFFF',
  },

  // Reject Modal
  rejectModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  rejectModalContainer: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
  },

  rejectModalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#252A27',
    textAlign: 'right',
    marginBottom: 15,
  },

  rejectInput: {
    minHeight: 110,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    color: '#252A27',
    textAlign: 'right',
    marginBottom: 18,
  },

  rejectModalActions: {
    flexDirection: 'row-reverse',
    gap: 10,
  },

  cancelButton: {
    flex: 1,
    backgroundColor: '#777777',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },

  confirmRejectButton: {
    flex: 1,
    backgroundColor: '#C0392B',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  modalButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default styles;