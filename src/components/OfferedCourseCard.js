import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { AppButton } from './AppButton';

const formatSlot = ({ days, time }) => `${days.join('/')} · ${time}`;

// check: { ok, reason } from registrationCheck.
export const OfferedCourseCard = ({ course, check, onRegister }) => (
  <View style={styles.card}>
    <View style={styles.info}>
      <Text style={styles.code}>
        {course.code} · {course.creditHours} cr · {formatSlot(course.slot)}
      </Text>
      <Text style={styles.title}>{course.title}</Text>
      <Text style={styles.prereq}>Prerequisite: {course.prerequisite ?? 'none'}</Text>
      {!check.ok && <Text style={styles.reason}>{check.reason}</Text>}
    </View>
    <AppButton label="Register" onPress={() => onRegister(course)} disabled={!check.ok} />
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  info: { flex: 1 },
  code: { fontSize: 12, fontWeight: '700', color: COLORS.muted },
  title: { fontSize: 15, fontWeight: '600', color: COLORS.text, marginTop: 2 },
  prereq: { fontSize: 12, color: COLORS.muted, marginTop: 2 },
  reason: { fontSize: 12, fontWeight: '600', color: COLORS.risk, marginTop: SPACING.xs },
});
