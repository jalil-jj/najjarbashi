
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
    marginBottom: 22,
  },

  infoCard: {
    backgroundColor: '#E5EEE8',
    borderRadius: 15,
    padding: 18,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    marginBottom: 25,
  },

  infoIcon: {
    fontSize: 28,
    marginLeft: 12,
  },

  infoText: {
    flex: 1,
    fontSize: 12,
    color: '#245B45',
    textAlign: 'right',
    lineHeight: 23,
  },

  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#252A27',
    textAlign: 'right',
    marginBottom: 10,
    marginTop: 15,
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    paddingHorizontal: 15,
    height: 52,
    fontSize: 13,
    color: '#252A27',
  },

  categoryButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    height: 52,
    paddingHorizontal: 15,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  categoryText: {
    fontSize: 13,
    color: '#555555',
  },

  arrow: {
    fontSize: 22,
    color: '#245B45',
  },

  categoryList: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginTop: 7,
    paddingHorizontal: 12,
  },

  categoryItem: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  categoryItemText: {
    fontSize: 13,
    color: '#252A27',
    textAlign: 'right',
  },

  descriptionInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    padding: 15,
    minHeight: 150,
    fontSize: 13,
    color: '#252A27',
  },

  counter: {
    fontSize: 11,
    color: '#999999',
    textAlign: 'left',
    marginTop: 7,
  },

  submitButton: {
    backgroundColor: '#245B45',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 25,
  },

  submitText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  cancelButton: {
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },

  cancelText: {
    fontSize: 13,
    color: '#777777',
  },
});

export default styles;
