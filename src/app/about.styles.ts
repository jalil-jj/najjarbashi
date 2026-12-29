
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
    fontSize: 19,
    fontWeight: 'bold',
    color: '#252A27',
  },
  placeholder: {
    width: 40,
  },
  logoCard: {
    backgroundColor: '#245B45',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  slogan: {
    fontSize: 15,
    color: '#E5EFE8',
    marginTop: 10,
  },
  version: {
    fontSize: 12,
    color: '#D1E2D7',
    marginTop: 18,
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#245B45',
    marginBottom: 12,
    textAlign: 'right',
  },
  description: {
    fontSize: 14,
    lineHeight: 27,
    color: '#252A27',
    textAlign: 'right',
  },
  feature: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    marginBottom: 12,
  },
  bullet: {
    fontSize: 22,
    color: '#245B45',
    marginLeft: 9,
  },
  featureText: {
    fontSize: 14,
    color: '#252A27',
    flex: 1,
    textAlign: 'right',
  },
  footer: {
    textAlign: 'center',
    color: '#777777',
    fontSize: 13,
    marginTop: 12,
  },
});
