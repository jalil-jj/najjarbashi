
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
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
    fontSize: 14,
    color: '#252A27',
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginBottom: 20,
  },
  listContent: {
    paddingBottom: 30,
  },
  ticketCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E0D6',
  },
  cardHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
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
    fontSize: 12,
    color: '#245B45',
    backgroundColor: '#E8F0EB',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
  },
  customerName: {
    fontSize: 14,
    color: '#252A27',
    textAlign: 'right',
    marginBottom: 7,
  },
  category: {
    fontSize: 13,
    color: '#666666',
    textAlign: 'right',
    marginBottom: 7,
  },
  description: {
    fontSize: 13,
    color: '#555555',
    textAlign: 'right',
    lineHeight: 21,
    marginTop: 5,
  },
  date: {
    fontSize: 11,
    color: '#999999',
    textAlign: 'left',
    marginTop: 12,
  },
  emptyText: {
    textAlign: 'center',
    color: '#777777',
    fontSize: 14,
    marginTop: 50,
  },
});
