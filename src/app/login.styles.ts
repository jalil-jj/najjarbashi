import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F1E8',
  },
  container: {
    flexGrow: 1,
    padding: 22,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 35,
  },
  logoBox: {
    width: 65,
    height: 65,
    backgroundColor: '#245B45',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoIcon: {
    fontSize: 35,
    color: '#FFFFFF',
  },
  appName: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#245B45',
    marginTop: 12,
  },
  subtitle: {
    fontSize: 13,
    color: '#777777',
    marginTop: 7,
    marginBottom: 25,
  },
  formCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
  },
  title: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#252A27',
    textAlign: 'right',
  },
  description: {
    fontSize: 12,
    color: '#888888',
    textAlign: 'right',
    marginTop: 9,
    marginBottom: 25,
    lineHeight: 21,
  },
  inputGroup: {
    marginBottom: 18,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#252A27',
    textAlign: 'right',
    marginBottom: 9,
  },
  input: {
    height: 52,
    backgroundColor: '#F9F9F7',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 11,
    paddingHorizontal: 13,
    fontSize: 14,
    color: '#252A27',
  },
  passwordContainer: {
    height: 52,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: '#F9F9F7',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 11,
    paddingHorizontal: 12,
  },
  passwordInput: {
    flex: 1,
    height: '100%',
    fontSize: 14,
    color: '#252A27',
  },
  showPassword: {
    fontSize: 11,
    color: '#245B45',
    fontWeight: 'bold',
    paddingHorizontal: 5,
  },
  forgotPassword: {
    alignSelf: 'flex-start',
    marginTop: -5,
    marginBottom: 20,
  },
  forgotPasswordText: {
    fontSize: 12,
    color: '#245B45',
  },
  loginButton: {
    height: 54,
    backgroundColor: '#245B45',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  disabledButton: {
    opacity: 0.6,
  },
  registerRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
    gap: 5,
  },
  registerText: {
    fontSize: 12,
    color: '#777777',
  },
  registerLink: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#245B45',
  },
  homeButton: {
    marginTop: 22,
    padding: 10,
  },
  homeButtonText: {
    fontSize: 12,
    color: '#777777',
  },
});