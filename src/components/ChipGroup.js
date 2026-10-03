import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

// options: [{ value, label }]; renders a horizontally scrollable single-select row.
export const ChipGroup = ({ options, selected, onSelect }) => (
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    style={styles.scroll}
    contentContainerStyle={styles.row}
  >
    {options.map((option) => {
      const active = option.value === selected;
      return (
        <Pressable
          key={option.value}
          onPress={() => onSelect(option.value)}
          accessibilityState={{ selected: active }}
          style={[styles.chip, active && styles.chipActive]}
        >
          <Text style={[styles.text, active && styles.textActive]}>{option.label}</Text>
        </Pressable>
      );
    })}
  </ScrollView>
);

const styles = StyleSheet.create({
  // A horizontal ScrollView grows/shrinks with its flex parent by default; pin it to its content height.
  scroll: { flexGrow: 0, flexShrink: 0 },
  row: { gap: SPACING.sm, paddingVertical: SPACING.xs, alignItems: 'center' },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  text: { fontSize: 13, color: COLORS.text },
  textActive: { color: COLORS.onPrimary, fontWeight: '600' },
});
