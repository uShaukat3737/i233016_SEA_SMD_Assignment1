import { StyleSheet, Text, View } from 'react-native';
import { COLORS, SPACING } from '../constants/theme';

export const AssessmentRow = ({ assessment }) => {
  const { name, weight, obtained, total, done } = assessment;
  return (
    <View style={styles.row}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.weight}>{weight}%</Text>
      <Text style={[styles.score, !done && styles.pending]}>
        {done ? `${obtained}/${total}` : 'Pending'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', paddingVertical: SPACING.xs },
  name: { flex: 1, fontSize: 14, color: COLORS.text },
  weight: { width: 50, fontSize: 13, color: COLORS.muted, textAlign: 'right' },
  score: { width: 70, fontSize: 14, fontWeight: '600', color: COLORS.text, textAlign: 'right' },
  pending: { color: COLORS.muted, fontWeight: '400' },
});
