import { StyleSheet, Text, View } from 'react-native';
import { RADIUS, SPACING, STATUS_META } from '../constants/theme';

const TINT_ALPHA = '22';

export const StatusBadge = ({ status }) => {
  const { label, color } = STATUS_META[status];
  return (
    <View style={[styles.badge, { backgroundColor: color + TINT_ALPHA }]}>
      <Text style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: { paddingHorizontal: SPACING.sm, paddingVertical: 2, borderRadius: RADIUS.pill },
  text: { fontSize: 12, fontWeight: '700' },
});
