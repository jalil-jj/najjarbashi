
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F5F1E8',
    padding: 20,
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: '#F5F1E8',
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    fontSize: 14,
    color: '#245B45',
    marginTop: 12,
  },

  pageTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
    marginTop: 35,
    marginBottom: 25,
  },

  userCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 25,
    alignItems: 'center',
  },

  avatar: {
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: '#DCE9DF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarIcon: {
    fontSize: 32,
  },

  userName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#252A27',
    marginTop: 12,
  },

  userPhone: {
    fontSize: 13,
    color: '#777777',
    marginTop: 6,
  },

  menu: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginTop: 20,
    paddingHorizontal: 15,
  },

  menuItem: {
    height: 60,
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  menuRight: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 12,
  },

  menuIcon: {
    fontSize: 20,
  },

  menuText: {
    fontSize: 14,
    color: '#252A27',
  },

  arrow: {
    fontSize: 24,
    color: '#999999',
  },

  adminButton: {
    backgroundColor: '#E5EEE8',
    padding: 18,
    borderRadius: 14,
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  adminIcon: {
    fontSize: 20,
  },

  adminText: {
    flex: 1,
    marginRight: 12,
    fontSize: 15,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
  },

  logoutButton: {
    marginTop: 25,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8D5D5',
  },

  logoutText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#B54747',
  },
});

export default styles;
