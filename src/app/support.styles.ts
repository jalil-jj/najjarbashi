
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F1E8',
  },

  container: {
    flexGrow: 1,
    padding: 20,
    paddingBottom: 40,
  },

  pageTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginTop: 35,
    marginBottom: 25,
  },

  headerCard: {
    backgroundColor: '#245B45',
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
  },

  headerIcon: {
    fontSize: 38,
    marginBottom: 12,
  },

  headerTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  headerDescription: {
    fontSize: 13,
    color: '#E2EDE5',
    textAlign: 'center',
    lineHeight: 24,
    marginTop: 10,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#252A27',
    textAlign: 'right',
    marginTop: 28,
    marginBottom: 14,
  },

  actionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row-reverse',
    alignItems: 'center',
  },

  actionIcon: {
    fontSize: 25,
  },

  actionContent: {
    flex: 1,
    marginHorizontal: 12,
    alignItems: 'flex-start',
  },

  actionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#252A27',
  },

  actionDescription: {
    fontSize: 11,
    color: '#888888',
    marginTop: 6,
    textAlign: 'right',
  },

  arrow: {
    fontSize: 25,
    color: '#999999',
  },

  faqContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 15,
  },

  faqItem: {
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  lastFaqItem: {
    borderBottomWidth: 0,
  },

  faqQuestionRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  faqQuestion: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#252A27',
    textAlign: 'right',
  },

  faqArrow: {
    fontSize: 21,
    color: '#245B45',
    marginRight: 12,
  },

  faqAnswer: {
    fontSize: 12,
    color: '#777777',
    lineHeight: 24,
    textAlign: 'right',
    marginTop: 12,
  },

  footer: {
    backgroundColor: '#E5EEE8',
    borderRadius: 14,
    padding: 18,
    marginTop: 22,
  },

  footerTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
  },

  footerDescription: {
    fontSize: 12,
    color: '#555555',
    textAlign: 'right',
    lineHeight: 23,
    marginTop: 8,
  },
});

export default styles;
