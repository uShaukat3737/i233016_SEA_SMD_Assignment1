import { StyleSheet, Text, View } from 'react-native';
import { MIN_ATTENDANCE, STATUS } from '../constants/rules';
import { COLORS, RADIUS, SPACING, STATUS_META } from '../constants/theme';
import { attendanceAdvice, attendanceStatus } from '../utils/attendance';

const TINT_ALPHA = '1A';

// One reminder banner per status, most urgent first. Safe courses never get a banner.
const ALERTS = [
  { status: STATUS.RISK, icon: '⚠️', title: (n) => `${n} course${n === 1 ? '' : 's'} below ${MIN_ATTENDANCE}%` },
  { status: STATUS.CAUTION, icon: '🔔', title: (n) => `${n} course${n === 1 ? '' : 's'} getting close to ${MIN_ATTENDANCE}%` },
];

export const AttendanceAlerts = ({ courses }) =>
  ALERTS.map(({ status, icon, title }) => {
    const matching = courses.filter((c) => attendanceStatus(c) === status);
    if (matching.length === 0) return null;
    const { color } = STATUS_META[status];
    return (
      <View key={status} style={[styles.banner, { borderLeftColor: color, backgroundColor: color + TINT_ALPHA }]}>
        <Text style={[styles.title, { color }]}>
          {icon} {title(matching.length)}
        </Text>
        {matching.map((c) => (
          <Text key={c.id} style={styles.line}>
            {c.code}: {attendanceAdvice(c)}
          </Text>
        ))}
      </View>
    );
  });

const styles = StyleSheet.create({
  banner: { borderLeftWidth: 4, borderRadius: RADIUS.sm, padding: SPACING.md, marginBottom: SPACING.md },
  title: { fontWeight: '700', marginBottom: SPACING.xs },
  line: { color: COLORS.text, fontSize: 14 },
});
