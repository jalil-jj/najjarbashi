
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
  intro: {
    backgroundColor: '#245B45',
    borderRadius: 18,
    padding: 22,
    marginBottom: 25,
  },
  introTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    textAlign: 'right',
    marginBottom: 8,
  },
  introText: {
    color: '#E5EEE8',
    fontSize: 14,
    textAlign: 'right',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginBottom: 10,
  },
  item: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    padding: 17,
    marginBottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemText: {
    fontSize: 15,
    color: '#252A27',
  },
  itemArrow: {
    fontSize: 23,
    color: '#245B45',
  },
  version: {
    textAlign: 'center',
    color: '#888888',
    fontSize: 12,
    marginTop: 12,
  },
});
