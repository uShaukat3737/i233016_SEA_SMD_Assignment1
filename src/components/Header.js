import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, SPACING } from '../constants/theme';

export const Header = ({ title, subtitle, onBack }) => (
  <View style={styles.row}>
    {onBack && (
      <Pressable onPress={onBack} hitSlop={12} style={styles.back} accessibilityLabel="Go back">
        <Text style={styles.backText}>‹</Text>
      </Pressable>
    )}
    <View style={styles.titles}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  </View>
);

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: SPACING.md },
  back: { paddingRight: SPACING.md },
  backText: { fontSize: 34, lineHeight: 36, color: COLORS.primary },
  titles: { flex: 1 },
  title: { fontSize: 24, fontWeight: '700', color: COLORS.primary },
  subtitle: { fontSize: 14, color: COLORS.muted, marginTop: 2 },
});
