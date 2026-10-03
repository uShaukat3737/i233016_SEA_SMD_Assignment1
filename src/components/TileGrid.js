import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

// tiles: [{ key, icon, title, hint, alert }] rendered as a 2-column grid of buttons.
export const TileGrid = ({ tiles, onPress }) => (
  <View style={styles.grid}>
    {tiles.map((tile) => (
      <Pressable
        key={tile.key}
        onPress={() => onPress(tile.key)}
        accessibilityRole="button"
        style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
      >
        <Text style={styles.icon}>{tile.icon}</Text>
        <Text style={styles.title}>{tile.title}</Text>
        <Text style={[styles.hint, tile.alert && styles.alert]} numberOfLines={1}>
          {tile.hint}
        </Text>
      </Pressable>
    ))}
  </View>
);

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginBottom: SPACING.lg },
  tile: {
    flexBasis: '48%',
    flexGrow: 1,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderTopWidth: 3,
    borderTopColor: COLORS.accent,
  },
  pressed: { opacity: 0.7 },
  icon: { fontSize: 24 },
  title: { fontSize: 15, fontWeight: '700', color: COLORS.text, marginTop: SPACING.xs },
  hint: { fontSize: 13, color: COLORS.muted, marginTop: 2 },
  alert: { color: COLORS.risk, fontWeight: '600' },
});
