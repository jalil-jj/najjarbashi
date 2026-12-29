
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1E8',
  },

  contentContainer: {
    padding: 20,
    paddingBottom: 30,
  },

  // Header
  header: {
    width: '100%',
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 25,
  },

  logoSection: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
  },

  logoBox: {
    width: 48,
    height: 48,
    backgroundColor: '#245B45',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoIcon: {
    fontSize: 28,
    color: '#FFFFFF',
  },

  logo: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
  },

  welcome: {
    fontSize: 11,
    color: '#777777',
    marginTop: 4,
    textAlign: 'right',
  },

  authButton: {
    backgroundColor: '#245B45',
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderRadius: 10,
  },

  authButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },

  // Search
  searchBox: {
    width: '100%',
    height: 55,
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    marginTop: 28,
    paddingHorizontal: 16,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#DCE9DF',
  },

  searchText: {
    fontSize: 13,
    color: '#999999',
    textAlign: 'right',
  },

  searchIcon: {
    fontSize: 30,
    color: '#245B45',
  },

  // Banner
  banner: {
    width: '100%',
    minHeight: 175,
    backgroundColor: '#245B45',
    borderRadius: 17,
    marginTop: 22,
    padding: 17,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
  },

  bannerContent: {
    flex: 1,
    alignItems: 'flex-end',
    paddingLeft: 8,
  },

  bannerTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'right',
    lineHeight: 27,
  },

  bannerDescription: {
    fontSize: 11,
    color: '#E4EEE7',
    textAlign: 'right',
    lineHeight: 21,
    marginTop: 8,
  },

  bannerButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 9,
    marginTop: 13,
  },

  bannerButtonText: {
    color: '#245B45',
    fontSize: 12,
    fontWeight: 'bold',
  },

  bannerIcon: {
    fontSize: 47,
    marginLeft: 5,
  },

  // Sections
  section: {
    width: '100%',
    marginTop: 27,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#252A27',
    textAlign: 'right',
  },

  sectionHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  seeAll: {
    fontSize: 12,
    color: '#245B45',
    fontWeight: 'bold',
  },

  // Categories
  categoriesGrid: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 14,
    gap: 10,
  },

  categoryCard: {
    width: '48%',
    minHeight: 105,
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#E9E5DC',
  },

  categoryIcon: {
    fontSize: 30,
    marginBottom: 8,
  },

  categoryTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#252A27',
  },

  // Ads
  adsGrid: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },

  adCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E9E5DC',
  },

  adImageContainer: {
    width: '100%',
    height: 125,
    backgroundColor: '#ECE9E1',
    position: 'relative',
  },

  adImage: {
    width: '100%',
    height: '100%',
  },

  imagePlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  placeholderIcon: {
    fontSize: 30,
  },

  placeholderText: {
    fontSize: 10,
    color: '#888888',
    marginTop: 5,
  },

  conditionBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#245B45',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 6,
  },

  conditionText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },

  adInfo: {
    padding: 10,
    alignItems: 'flex-end',
  },

  adCategory: {
    fontSize: 10,
    color: '#888888',
    marginBottom: 5,
    textAlign: 'right',
  },

  adTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#252A27',
    textAlign: 'right',
    minHeight: 34,
    lineHeight: 19,
  },

  adDetail: {
    fontSize: 10,
    color: '#777777',
    marginTop: 5,
    textAlign: 'right',
  },

  adPrice: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#245B45',
    marginTop: 10,
    textAlign: 'right',
  },

  locationRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    marginTop: 9,
  },

  locationIcon: {
    fontSize: 11,
  },

  locationText: {
    fontSize: 10,
    color: '#888888',
    marginRight: 4,
  },

  // Loading and Empty
  loadingContainer: {
    paddingVertical: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },

  loadingText: {
    fontSize: 12,
    color: '#777777',
    marginTop: 12,
  },

  emptyContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    padding: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
  },

  emptyIcon: {
    fontSize: 35,
    marginBottom: 10,
  },

  emptyText: {
    fontSize: 12,
    color: '#777777',
    textAlign: 'center',
    lineHeight: 22,
  },

  retryButton: {
    backgroundColor: '#245B45',
    paddingHorizontal: 20,
    paddingVertical: 9,
    borderRadius: 8,
    marginTop: 14,
  },

  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

  // Add Banner
  addBanner: {
    backgroundColor: '#E6EDE5',
    borderRadius: 15,
    padding: 18,
    marginTop: 28,
    alignItems: 'flex-end',
    borderWidth: 1,
    borderColor: '#D5E1D5',
  },

  addBannerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
  },

  addBannerDescription: {
    fontSize: 12,
    color: '#666666',
    marginTop: 8,
    lineHeight: 22,
    textAlign: 'right',
  },

  addButton: {
    backgroundColor: '#245B45',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 9,
    marginTop: 15,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

  footerSpace: {
    height: 20,
  },
});

export default styles;
