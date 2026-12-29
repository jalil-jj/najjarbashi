import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F1E8',
  },

  container: {
    padding: 20,
    paddingBottom: 40,
  },

  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginTop: 35,
  },

  subtitle: {
    fontSize: 13,
    color: '#777777',
    textAlign: 'right',
    marginTop: 10,
    lineHeight: 23,
  },

  section: {
    marginTop: 28,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#252A27',
    textAlign: 'right',
    marginBottom: 16,
  },

  categoryGrid: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: 12,
  },

  categoryCard: {
    width: '48%',
    minHeight: 150,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#E8E8E8',
  },

  selectedOption: {
    borderColor: '#245B45',
    backgroundColor: '#EAF1EB',
  },

  optionIcon: {
    fontSize: 30,
    color: '#245B45',
    marginBottom: 10,
  },

  optionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#252A27',
    textAlign: 'center',
  },

  optionDescription: {
    fontSize: 11,
    color: '#777777',
    marginTop: 7,
    textAlign: 'center',
  },

  selectedText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#245B45',
    marginTop: 10,
  },

  row: {
    flexDirection: 'row-reverse',
    gap: 12,
  },

  conditionCard: {
    flex: 1,
    minHeight: 85,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#E8E8E8',
  },

  inputGroup: {
    marginBottom: 17,
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#252A27',
    textAlign: 'right',
    marginBottom: 9,
  },

  input: {
    width: '100%',
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#252A27',
  },

  halfInput: {
    flex: 1,
  },

  descriptionInput: {
    height: 110,
    paddingTop: 14,
  },

  dropdown: {
    width: '100%',
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    paddingHorizontal: 14,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  dropdownText: {
    fontSize: 14,
    color: '#252A27',
  },

  placeholderText: {
    color: '#999999',
  },

  dropdownArrow: {
    fontSize: 20,
    color: '#245B45',
  },

  disabledDropdown: {
    backgroundColor: '#EEEEEE',
    borderColor: '#DDDDDD',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 25,
  },

  modalContent: {
    maxHeight: '75%',
    backgroundColor: '#F5F1E8',
    borderRadius: 18,
    padding: 18,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginBottom: 15,
  },

  modalOption: {
    minHeight: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },

  modalOptionText: {
    fontSize: 14,
    color: '#252A27',
  },

  modalCloseButton: {
    height: 48,
    backgroundColor: '#245B45',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },

  modalCloseText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

  // بخش انتخاب تصاویر
  imagePlaceholder: {
    minHeight: 125,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#245B45',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    padding: 15,
  },

  imageIcon: {
    fontSize: 30,
    color: '#245B45',
  },

  imageText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#245B45',
    marginTop: 5,
  },

  imageHint: {
    fontSize: 11,
    color: '#999999',
    marginTop: 5,
  },

  imageList: {
    flexDirection: 'row-reverse',
    paddingTop: 18,
    paddingBottom: 5,
    gap: 12,
  },

  imageItem: {
    width: 115,
    alignItems: 'center',
    position: 'relative',
  },

  previewImage: {
    width: 110,
    height: 110,
    borderRadius: 12,
    backgroundColor: '#E5E5E5',
  },

  removeImageButton: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 27,
    height: 27,
    borderRadius: 14,
    backgroundColor: '#D93636',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },

  removeImageText: {
    color: '#FFFFFF',
    fontSize: 22,
    lineHeight: 25,
    fontWeight: 'bold',
  },

  imageNumber: {
    fontSize: 11,
    color: '#777777',
    marginTop: 6,
  },

  submitButton: {
    height: 55,
    backgroundColor: '#245B45',
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
  },

  submitText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  footerText: {
    fontSize: 11,
    color: '#888888',
    textAlign: 'center',
    marginTop: 12,
  },

feeCard: {
  backgroundColor: '#FFFFFF',
  borderRadius: 16,
  padding: 18,
  marginBottom: 20,
  borderWidth: 1,
  borderColor: '#E5E8E3',
},

feeTitle: {
  fontSize: 14,
  fontWeight: 'bold',
  color: '#252A27',
  marginBottom: 10,
},

feeAmount: {
  fontSize: 23,
  fontWeight: 'bold',
  color: '#245B45',
  marginBottom: 8,
},

feeDescription: {
  fontSize: 12,
  color: '#747B75',
  lineHeight: 22,
},

});

export default styles;