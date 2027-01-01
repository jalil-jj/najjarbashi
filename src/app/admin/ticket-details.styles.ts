import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1E8',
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
    color: '#252A27',
  },

  backText: {
    color: '#245B45',
    marginTop: 15,
    fontWeight: 'bold',
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 25,
  },

  pageTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginBottom: 18,
  },

  ticketInfo: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E0D6',
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#252A27',
    textAlign: 'right',
    marginBottom: 14,
  },

  infoText: {
    fontSize: 13,
    color: '#555555',
    textAlign: 'right',
    marginBottom: 8,
  },

  description: {
    fontSize: 14,
    color: '#252A27',
    textAlign: 'right',
    lineHeight: 24,
    marginTop: 12,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginTop: 22,
    marginBottom: 14,
  },

  messageBox: {
    maxWidth: '88%',
    padding: 13,
    borderRadius: 13,
    marginBottom: 12,
  },

  adminMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#DDEBE1',
    borderTopLeftRadius: 3,
  },

  customerMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#FFFFFF',
    borderTopRightRadius: 3,
    borderWidth: 1,
    borderColor: '#E5E0D6',
  },

  sender: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginBottom: 7,
  },

  messageText: {
    fontSize: 14,
    color: '#252A27',
    textAlign: 'right',
    lineHeight: 23,
  },

  messageDate: {
    fontSize: 10,
    color: '#888888',
    textAlign: 'left',
    marginTop: 8,
  },

  emptyMessages: {
    textAlign: 'center',
    color: '#888888',
    marginVertical: 20,
  },

  replyContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E0D6',
  },

  replyInput: {
    minHeight: 65,
    maxHeight: 110,
    backgroundColor: '#F8F7F3',
    borderWidth: 1,
    borderColor: '#DDD8CD',
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    color: '#252A27',
    textAlign: 'right',
    textAlignVertical: 'top',
    marginBottom: 10,
  },

  sendButton: {
    backgroundColor: '#245B45',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },

  disabledButton: {
    opacity: 0.6,
  },

  sendButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  closedBox: {
    padding: 16,
    backgroundColor: '#EEEEEE',
    alignItems: 'center',
  },

  closedText: {
    color: '#666666',
    fontWeight: 'bold',
  },
});