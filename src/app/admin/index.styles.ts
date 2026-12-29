import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1E8',
    padding: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
  },

  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'right',
    marginTop: 8,
    marginBottom: 30,
  },

  card: {
    backgroundColor: '#fff',
    padding: 22,
    borderRadius: 16,
    marginBottom: 15,
    elevation: 2,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#245B45',
    textAlign: 'right',
  },

  cardDescription: {
    fontSize: 13,
    color: '#777',
    textAlign: 'right',
    marginTop: 8,
  },
});

export default styles;