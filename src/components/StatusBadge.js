import { StyleSheet, Text, View } from 'react-native';
import { RADIUS, SPACING } from '../constants/theme';

const TINT_ALPHA = '22';

export const StatusBadge = ({ label, color }) => (
  <View style={[styles.badge, { backgroundColor: color + TINT_ALPHA }]}>
    <Text style={[styles.text, { color }]}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  badge: { paddingHorizontal: SPACING.sm, paddingVertical: 2, borderRadius: RADIUS.pill },
  text: { fontSize: 12, fontWeight: '700' },
});
