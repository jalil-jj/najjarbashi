
import { StyleSheet } from 'react-native';

const COLORS = {
  background: '#F5F1E8',
  card: '#FFFFFF',
  green: '#245B45',
  greenLight: '#E8F0EA',
  dark: '#252A27',
  text: '#454B46',
  muted: '#8B918B',
  border: '#E5E8E3',
  red: '#C65353',
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.background,
    padding: 18,
    paddingBottom: 35,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },

  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: COLORS.text,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
  },

  backButton: {
    fontSize: 28,
    color: COLORS.green,
    paddingHorizontal: 8,
  },

  pageTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.dark,
  },

  headerSpace: {
    width: 35,
  },

  balanceCard: {
    backgroundColor: COLORS.green,
    borderRadius: 22,
    padding: 24,
    alignItems: 'center',
    marginBottom: 30,
  },

  balanceLabel: {
    color: '#E4EEE7',
    fontSize: 14,
    marginBottom: 12,
  },

  balanceAmount: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 24,
  },

  chargeButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 12,
  },

  chargeButtonText: {
    color: COLORS.green,
    fontSize: 15,
    fontWeight: 'bold',
  },

  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  historyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.dark,
  },

  historyCount: {
    fontSize: 12,
    color: COLORS.muted,
  },

  emptyContainer: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 30,
    alignItems: 'center',
    marginTop: 5,
  },

  emptyIcon: {
    fontSize: 38,
    marginBottom: 15,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 8,
  },

  emptyDescription: {
    fontSize: 13,
    color: COLORS.muted,
    textAlign: 'center',
    lineHeight: 23,
  },

  transactionCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  transactionRight: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  transactionIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.greenLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },

  transactionInfo: {
    flex: 1,
  },

  transactionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 6,
  },

  transactionDescription: {
    fontSize: 11,
    color: COLORS.muted,
  },

  transactionLeft: {
    alignItems: 'flex-end',
    marginRight: 8,
  },

  transactionAmount: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  incomeAmount: {
    color: COLORS.green,
  },

  expenseAmount: {
    color: COLORS.red,
  },

  transactionDate: {
    fontSize: 10,
    color: COLORS.muted,
  },

freeAdsCard: {
  backgroundColor: '#FFFFFF',
  borderRadius: 18,
  padding: 18,
  marginBottom: 25,
  borderWidth: 1,
  borderColor: '#E5E8E3',
},

freeAdsTitle: {
  fontSize: 15,
  fontWeight: 'bold',
  color: '#252A27',
  marginBottom: 10,
},

freeAdsCount: {
  fontSize: 23,
  fontWeight: 'bold',
  color: '#245B45',
  marginBottom: 8,
},

freeAdsDescription: {
  fontSize: 12,
  color: '#8B918B',
},

});

export default styles;
