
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
    marginBottom: 25,
  },
  infoTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'right',
    marginBottom: 10,
  },
  infoText: {
    color: '#E5EEE8',
    fontSize: 14,
    lineHeight: 24,
    textAlign: 'right',
  },
  form: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#252A27',
    textAlign: 'right',
    marginBottom: 9,
    marginTop: 14,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: '#E3E3E3',
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#252A27',
    backgroundColor: '#FAFAFA',
  },
  submitButton: {
    height: 54,
    backgroundColor: '#245B45',
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  disabledButton: {
    opacity: 0.6,
  },
});
