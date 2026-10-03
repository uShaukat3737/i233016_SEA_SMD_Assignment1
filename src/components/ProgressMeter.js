import { StyleSheet, View } from 'react-native';
import { COLORS, RADIUS } from '../constants/theme';

const FULL = 100;

// percent: 0–100 fill; markerAt: optional 0–100 position of a threshold line.
export const ProgressMeter = ({ percent, color, markerAt }) => (
  <View style={styles.track}>
    <View style={[styles.fill, { width: `${Math.min(percent, FULL)}%`, backgroundColor: color }]} />
    {markerAt !== undefined && <View style={[styles.marker, { left: `${markerAt}%` }]} />}
  </View>
);

const styles = StyleSheet.create({
  track: { height: 8, borderRadius: RADIUS.pill, backgroundColor: COLORS.border, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: RADIUS.pill },
  marker: { position: 'absolute', top: 0, bottom: 0, width: 2, backgroundColor: COLORS.text },
});
