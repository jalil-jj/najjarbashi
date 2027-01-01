import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1E8',
  },

  scroll: {
    flex: 1,
  },

  content: {
    padding: 16,
    paddingBottom: 25,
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

  backText: {
    marginTop: 20,
    color: '#245B45',
    fontSize: 15,
    fontWeight: 'bold',
  },

  pageTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginBottom: 20,
  },

  ticketInfo: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E0D6',
    marginBottom: 25,
  },

  ticketTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#252A27',
    textAlign: 'right',
    marginBottom: 12,
  },

  category: {
    fontSize: 13,
    color: '#777777',
    textAlign: 'right',
    marginBottom: 15,
  },

  statusContainer: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    marginBottom: 18,
  },

  statusLabel: {
    fontSize: 13,
    color: '#555555',
    marginLeft: 8,
  },

  status: {
    fontSize: 12,
    color: '#245B45',
    backgroundColor: '#E8F0EB',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    overflow: 'hidden',
  },

  descriptionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#252A27',
    textAlign: 'right',
    marginBottom: 8,
  },

  description: {
    fontSize: 14,
    color: '#555555',
    textAlign: 'right',
    lineHeight: 25,
  },

  date: {
    fontSize: 11,
    color: '#999999',
    textAlign: 'left',
    marginTop: 15,
  },

  messagesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginBottom: 15,
  },

  emptyMessages: {
    textAlign: 'center',
    color: '#888888',
    fontSize: 13,
    marginVertical: 25,
  },

  messageBox: {
    maxWidth: '88%',
    padding: 14,
    borderRadius: 14,
    marginBottom: 14,
  },

  adminMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE6DF',
    borderTopLeftRadius: 3,
  },

  customerMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#E4EFE7',
    borderTopRightRadius: 3,
  },

  sender: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginBottom: 8,
  },

  messageText: {
    fontSize: 14,
    color: '#252A27',
    textAlign: 'right',
    lineHeight: 24,
  },

  messageDate: {
    fontSize: 10,
    color: '#888888',
    textAlign: 'left',
    marginTop: 10,
  },

  closedNotice: {
    backgroundColor: '#F3E5E2',
    borderRadius: 12,
    padding: 14,
    marginTop: 15,
  },

  closedText: {
    color: '#9B4438',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 23,
  },

  replyContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E0D6',
  },

  messageInput: {
    minHeight: 65,
    maxHeight: 110,
    backgroundColor: '#F8F7F3',
    borderWidth: 1,
    borderColor: '#DDD8CE',
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    color: '#252A27',
    textAlign: 'right',
    marginBottom: 10,
  },

  sendButton: {
    backgroundColor: '#245B45',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },

  disabledButton: {
    opacity: 0.6,
  },

  sendButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default styles;