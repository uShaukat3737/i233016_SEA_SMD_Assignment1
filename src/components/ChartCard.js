import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export const ChartCard = ({ title, caption, children }) => (
  <View style={styles.card}>
    <Text style={styles.title}>{title}</Text>
    {caption ? <Text style={styles.caption}>{caption}</Text> : null}
    {children}
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.md,
    marginBottom: SPACING.lg,
    overflow: 'hidden',
  },
  title: { fontSize: 16, fontWeight: '700', color: COLORS.text, paddingHorizontal: SPACING.md },
  caption: {
    fontSize: 13,
    color: COLORS.muted,
    paddingHorizontal: SPACING.md,
    marginTop: 2,
    marginBottom: SPACING.sm,
  },
});
