import { Pressable, StyleSheet, Text } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export const AppButton = ({ label, onPress, variant = 'primary', disabled = false, style }) => (
  <Pressable
    onPress={onPress}
    disabled={disabled}
    accessibilityRole="button"
    style={({ pressed }) => [
      styles.base,
      styles[variant],
      disabled && styles.disabled,
      pressed && styles.pressed,
      style,
    ]}
  >
    <Text style={[styles.label, variant !== 'primary' && styles.labelSecondary]}>{label}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  base: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
  },
  primary: { backgroundColor: COLORS.primary },
  secondary: { backgroundColor: COLORS.accentSoft },
  disabled: { opacity: 0.4 },
  pressed: { opacity: 0.75 },
  label: { color: COLORS.onPrimary, fontWeight: '600', fontSize: 15 },
  labelSecondary: { color: COLORS.primary },
});
