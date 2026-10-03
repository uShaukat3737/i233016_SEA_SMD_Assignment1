import { StyleSheet, Text, View } from 'react-native';
import { FEE_STATUS } from '../constants/rules';
import { COLORS, FEE_STATUS_META, RADIUS, SPACING } from '../constants/theme';
import { challanStatus, lateFine } from '../utils/fees';
import { formatRupees } from '../utils/format';
import { AppButton } from './AppButton';
import { StatusBadge } from './StatusBadge';

export const ChallanCard = ({ challan, today, onPay }) => {
  const status = challanStatus(challan, today);
  const fine = lateFine(challan, today);

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <Text style={styles.title}>{challan.title}</Text>
        <StatusBadge {...FEE_STATUS_META[status]} />
      </View>
      <Text style={styles.amount}>{formatRupees(challan.amount + fine)}</Text>
      <Text style={styles.meta}>
        {status === FEE_STATUS.PAID ? `Paid on ${challan.paidOn}` : `Due ${challan.dueDate}`}
      </Text>
      {fine > 0 && (
        <Text style={styles.fine}>Includes {formatRupees(fine)} late fine</Text>
      )}
      {status !== FEE_STATUS.PAID && (
        <AppButton label="Mark as paid" onPress={() => onPay(challan.id)} style={styles.pay} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { flex: 1, fontSize: 15, fontWeight: '600', color: COLORS.text },
  amount: { fontSize: 22, fontWeight: '800', color: COLORS.text, marginTop: SPACING.sm },
  meta: { fontSize: 13, color: COLORS.muted, marginTop: 2 },
  fine: { fontSize: 13, fontWeight: '600', color: COLORS.risk, marginTop: SPACING.xs },
  pay: { marginTop: SPACING.md },
});
