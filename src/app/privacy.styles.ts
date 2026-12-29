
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
    marginBottom: 25,
  },
  backButton: {
    width: 40,
    height: 40,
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
    fontSize: 18,
    fontWeight: 'bold',
    color: '#252A27',
  },
  placeholder: {
    width: 40,
  },
  intro: {
    backgroundColor: '#245B45',
    borderRadius: 18,
    padding: 20,
    marginBottom: 18,
  },
  introTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'right',
    marginBottom: 10,
  },
  introText: {
    fontSize: 14,
    color: '#E5EFE8',
    lineHeight: 25,
    textAlign: 'right',
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 18,
    marginBottom: 13,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginBottom: 10,
  },
  sectionText: {
    fontSize: 14,
    lineHeight: 27,
    color: '#252A27',
    textAlign: 'right',
  },
  footer: {
    textAlign: 'center',
    color: '#777777',
    fontSize: 12,
    marginTop: 12,
  },
});
