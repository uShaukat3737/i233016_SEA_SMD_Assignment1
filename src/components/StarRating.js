import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MAX_STARS } from '../constants/rules';
import { COLORS, SPACING } from '../constants/theme';

const STARS = Array.from({ length: MAX_STARS }, (_, i) => i + 1);

export const StarRating = ({ label, value, onChange }) => (
  <View style={styles.row}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.stars}>
      {STARS.map((star) => (
        <Pressable
          key={star}
          onPress={() => onChange(star)}
          hitSlop={6}
          accessibilityLabel={`${label}: ${star} of ${MAX_STARS}`}
        >
          <Text style={[styles.star, star <= value && styles.filled]}>★</Text>
        </Pressable>
      ))}
    </View>
  </View>
);

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: SPACING.xs },
  label: { flex: 1, fontSize: 14, color: COLORS.text },
  stars: { flexDirection: 'row', gap: SPACING.xs },
  star: { fontSize: 26, color: COLORS.border },
  filled: { color: COLORS.star },
});
