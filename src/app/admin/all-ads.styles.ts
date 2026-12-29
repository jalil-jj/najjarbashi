import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1E8',
  },

  pageTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginHorizontal: 15,
    marginTop: 18,
    marginBottom: 12,
  },

  // Filters
  filtersContainer: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    gap: 6,
  },
  
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDDDD',
  },

  filterButtonActive: {
    backgroundColor: '#245B45',
    borderColor: '#245B45',
  },

  filterText: {
    fontSize: 11,
    color: '#555555',
    fontWeight: '500',
  },

  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  // List
  listContent: {
    padding: 12,
    paddingBottom: 30,
  },

  emptyContainer: {
    padding: 35,
    alignItems: 'center',
  },

  emptyText: {
    fontSize: 14,
    color: '#777777',
    textAlign: 'center',
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: '#F5F1E8',
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    marginTop: 12,
    color: '#252A27',
    fontSize: 14,
  },

  // Compact Card
  adCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    marginBottom: 12,
    padding: 11,
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },

  cardMain: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
  },

  productImage: {
    width: 95,
    height: 95,
    borderRadius: 9,
    backgroundColor: '#EEEEEE',
  },

  noImage: {
    width: 95,
    height: 95,
    borderRadius: 9,
    backgroundColor: '#EEEEEE',
    justifyContent: 'center',
    alignItems: 'center',
  },

  noImageText: {
    fontSize: 11,
    color: '#777777',
  },

  cardInfo: {
    flex: 1,
    marginRight: 12,
    alignItems: 'flex-end',
  },

  adTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#252A27',
    marginBottom: 5,
  },

  adSubtitle: {
    fontSize: 12,
    color: '#777777',
    marginBottom: 6,
  },

  smallInfo: {
    fontSize: 11,
    color: '#777777',
    marginBottom: 7,
  },

  priceText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#245B45',
  },

  // Footer
  cardFooter: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 11,
    paddingTop: 9,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },

  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    backgroundColor: '#EEEEEE',
  },

  activeBadge: {
    backgroundColor: '#E2F2E7',
  },

  pendingBadge: {
    backgroundColor: '#FFF0D5',
  },

  rejectedBadge: {
    backgroundColor: '#FBE5E3',
  },

  soldBadge: {
    backgroundColor: '#E5EAF5',
  },

  inactiveBadge: {
    backgroundColor: '#EEEEEE',
  },

  statusText: {
    fontSize: 10,
    color: '#333333',
    fontWeight: 'bold',
  },

  sellerText: {
    flex: 1,
    textAlign: 'left',
    marginRight: 8,
    fontSize: 11,
    color: '#777777',
  },

  // Card Actions
  cardActions: {
    flexDirection: 'row-reverse',
    gap: 7,
    marginTop: 11,
  },

  detailButton: {
    flex: 1,
    backgroundColor: '#EDF4EF',
    paddingVertical: 9,
    borderRadius: 8,
    alignItems: 'center',
  },

  detailButtonText: {
    color: '#245B45',
    fontSize: 11,
    fontWeight: 'bold',
  },

  statusButton: {
    flex: 1,
    backgroundColor: '#245B45',
    paddingVertical: 9,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },

  deleteButton: {
    minWidth: 55,
    backgroundColor: '#C0392B',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  deleteButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },

  // Detail Modal
  detailModal: {
    flex: 1,
    backgroundColor: '#F5F1E8',
  },

  detailHeader: {
    height: 58,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  detailHeaderTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#245B45',
  },

  closeText: {
    fontSize: 25,
    color: '#252A27',
    paddingHorizontal: 5,
  },

  detailContent: {
    padding: 15,
    paddingBottom: 35,
  },

  detailImage: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    backgroundColor: '#EEEEEE',
  },

  detailNoImage: {
    height: 180,
    backgroundColor: '#EEEEEE',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  galleryHint: {
    textAlign: 'center',
    color: '#245B45',
    fontSize: 12,
    marginTop: 8,
  },

  detailTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginTop: 17,
    marginBottom: 12,
  },

  detailSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginBottom: 13,
  },

  detailRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },

  detailLabel: {
    fontSize: 13,
    color: '#777777',
  },

  detailValue: {
    flex: 1,
    fontSize: 13,
    color: '#252A27',
    textAlign: 'left',
    marginRight: 12,
  },

  descriptionText: {
    fontSize: 13,
    color: '#252A27',
    textAlign: 'right',
    lineHeight: 23,
  },

  detailActions: {
    flexDirection: 'row-reverse',
    gap: 10,
    marginTop: 5,
  },

  deleteDetailButton: {
    flex: 1,
    backgroundColor: '#C0392B',
    paddingVertical: 12,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Gallery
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
});

export default styles;