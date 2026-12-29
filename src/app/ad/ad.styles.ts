
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1E8',
  },

  centerContainer: {
    flex: 1,
    backgroundColor: '#F5F1E8',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  loadingText: {
    marginTop: 14,
    fontSize: 14,
    color: '#555',
  },

  errorText: {
    fontSize: 17,
    color: '#252A27',
    fontWeight: 'bold',
    marginBottom: 20,
  },

  backButton: {
    backgroundColor: '#245B45',
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 10,
  },

  backButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 18,
  },

  headerTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#252A27',
  },

  headerButton: {
    fontSize: 14,
    color: '#245B45',
    fontWeight: 'bold',
  },

  galleryContainer: {
    paddingHorizontal: 16,
  },

  mainImage: {
    width: '100%',
    height: 270,
    borderRadius: 16,
    backgroundColor: '#E6E1D7',
  },

  thumbnailList: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    paddingVertical: 12,
  },

  thumbnail: {
    width: 65,
    height: 65,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: 'transparent',
  },

  selectedThumbnail: {
    borderColor: '#245B45',
  },

  noImage: {
    height: 230,
    borderRadius: 16,
    backgroundColor: '#E6E1D7',
    justifyContent: 'center',
    alignItems: 'center',
  },

  noImageText: {
    color: '#777',
    fontSize: 14,
  },

  section: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 14,
    padding: 18,
    borderRadius: 14,
  },

  badgesRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    marginBottom: 16,
  },

  categoryBadge: {
    backgroundColor: '#E5EFE8',
    color: '#245B45',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 7,
    fontSize: 12,
    overflow: 'hidden',
  },

  conditionBadge: {
    backgroundColor: '#F1EDE3',
    color: '#75613D',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 7,
    fontSize: 12,
    overflow: 'hidden',
  },

  price: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginBottom: 12,
  },

  location: {
    fontSize: 13,
    color: '#777',
    textAlign: 'right',
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#252A27',
    textAlign: 'right',
    marginBottom: 18,
  },

  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#F0EEE8',
  },

  detailTitle: {
    fontSize: 13,
    color: '#777',
  },

  detailValue: {
    flex: 1,
    fontSize: 14,
    color: '#252A27',
    fontWeight: '600',
    textAlign: 'left',
    marginRight: 12,
  },

  description: {
    fontSize: 14,
    lineHeight: 27,
    color: '#555',
    textAlign: 'right',
  },

  sellerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#252A27',
    textAlign: 'right',
    marginBottom: 10,
  },

  sellerLocation: {
    fontSize: 13,
    color: '#777',
    textAlign: 'right',
    marginBottom: 10,
  },

  sellerPhone: {
    fontSize: 14,
    color: '#245B45',
    textAlign: 'right',
    fontWeight: 'bold',
  },
});

export default styles;
