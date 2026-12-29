
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1E8',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: {
    fontSize: 25,
    color: '#245B45',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#252A27',
  },
  placeholder: {
    width: 42,
  },
  infoCard: {
    backgroundColor: '#245B45',
    borderRadius: 18,
    padding: 20,
    marginBottom: 24,
  },
  infoTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'right',
    marginBottom: 9,
  },
  infoText: {
    color: '#E5EEE8',
    fontSize: 14,
    lineHeight: 24,
    textAlign: 'right',
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 15,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 19,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    gap: 12,
  },
  itemInfo: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#252A27',
    textAlign: 'right',
    marginBottom: 6,
  },
  itemDescription: {
    fontSize: 12,
    color: '#777777',
    textAlign: 'right',
    lineHeight: 21,
  },
  note: {
    fontSize: 12,
    color: '#888888',
    textAlign: 'right',
    lineHeight: 22,
    marginTop: 18,
  },
});
