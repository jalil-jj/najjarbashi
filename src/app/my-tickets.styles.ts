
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
    padding: 20,
  },

  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#252A27',
  },

  pageTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginBottom: 20,
  },

  listContent: {
    paddingBottom: 30,
    flexGrow: 1,
  },

  ticketCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E5E0D6',
    elevation: 2,
  },

  cardHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },

  ticketTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#252A27',
    textAlign: 'right',
    marginLeft: 8,
  },

  status: {
    fontSize: 11,
    color: '#245B45',
    backgroundColor: '#E8F0EB',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 8,
    overflow: 'hidden',
  },

  category: {
    fontSize: 13,
    color: '#777777',
    textAlign: 'right',
    marginBottom: 8,
  },

  description: {
    fontSize: 14,
    color: '#555555',
    textAlign: 'right',
    lineHeight: 23,
    marginTop: 5,
  },

  date: {
    fontSize: 11,
    color: '#999999',
    textAlign: 'left',
    marginTop: 14,
  },

  viewDetails: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginTop: 14,
  },

  emptyText: {
    fontSize: 14,
    color: '#888888',
    textAlign: 'center',
    marginTop: 60,
  },
});

export default styles;
