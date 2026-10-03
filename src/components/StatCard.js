import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export const StatCard = ({ label, value, color = COLORS.text }) => (
  <View style={styles.card}>
    <Text style={[styles.value, { color }]}>{value}</Text>
    <Text style={styles.label}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
  },
  value: { fontSize: 22, fontWeight: '700' },
  label: { fontSize: 12, color: COLORS.muted, marginTop: SPACING.xs, textAlign: 'center' },
});
