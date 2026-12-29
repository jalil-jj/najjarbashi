
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1E8',
    padding: 16,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F1E8',
  },

  loadingText: {
    marginTop: 12,
    color: '#555',
    fontSize: 13,
  },

  pageTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginBottom: 8,
  },

  totalText: {
    fontSize: 13,
    color: '#666',
    textAlign: 'right',
    marginBottom: 12,
  },

  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#E1DED6',
    marginBottom: 14,
    color: '#252A27',
  },

  listContent: {
    paddingBottom: 30,
  },

  customerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8E4DA',
  },

  customerHeader: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E5EEE8',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: '#245B45',
    fontSize: 20,
    fontWeight: 'bold',
  },

  customerInfo: {
    flex: 1,
    marginRight: 12,
    alignItems: 'flex-end',
  },

  customerName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#252A27',
    marginBottom: 4,
  },

  customerPhone: {
    fontSize: 13,
    color: '#555',
    marginBottom: 4,
  },

  customerLocation: {
    fontSize: 12,
    color: '#777',
  },

  arrow: {
    fontSize: 28,
    color: '#245B45',
    marginLeft: 4,
  },

  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    marginTop: 12,
    paddingTop: 9,
    alignItems: 'flex-end',
  },

  viewDetailsText: {
    color: '#245B45',
    fontSize: 12,
    fontWeight: 'bold',
  },

  emptyText: {
    textAlign: 'center',
    color: '#777',
    marginTop: 40,
    fontSize: 14,
  },

  modalContainer: {
    flex: 1,
    backgroundColor: '#F5F1E8',
  },

  modalHeader: {
    backgroundColor: '#245B45',
    paddingHorizontal: 18,
    paddingVertical: 17,
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  modalTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  closeButton: {
    color: '#FFFFFF',
    fontSize: 14,
  },

  modalContent: {
    padding: 16,
    paddingBottom: 35,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginTop: 12,
    marginBottom: 12,
  },

  detailRow: {
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
    padding: 12,
    marginBottom: 8,
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  detailLabel: {
    color: '#777',
    fontSize: 13,
  },

  detailValue: {
    color: '#252A27',
    fontSize: 13,
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'left',
  },

  statsGrid: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  statBox: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    alignItems: 'center',
  },

  statValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#245B45',
  },

  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },

  adsButton: {
    backgroundColor: '#245B45',
    padding: 15,
    borderRadius: 12,
    marginTop: 18,
    alignItems: 'center',
  },

  adsButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

  adCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    margin: 12,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8E4DA',
  },

  adImagePlaceholder: {
    width: 85,
    height: 85,
    borderRadius: 9,
    backgroundColor: '#E5EEE8',
    justifyContent: 'center',
    alignItems: 'center',
  },

  adImageText: {
    color: '#245B45',
    fontSize: 11,
  },

  adInfo: {
    flex: 1,
    marginRight: 12,
    alignItems: 'flex-end',
  },

  adTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#252A27',
    marginBottom: 6,
    textAlign: 'right',
  },

  adDescription: {
    fontSize: 11,
    color: '#666',
    marginBottom: 5,
    textAlign: 'right',
  },

  adPrice: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#245B45',
    marginBottom: 5,
  },

  adStatus: {
    fontSize: 11,
    color: '#A36B20',
  },

  adImage: {
    width: 85,
    height: 85,
    borderRadius: 9,
    backgroundColor: '#E5EEE8',
  },
});


export default styles;
