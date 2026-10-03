import { Pressable, StyleSheet, Text, View } from 'react-native';
import { FAIL_GRADE } from '../constants/rules';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { sgpa } from '../utils/transcript';

export const SemesterCard = ({ semester, expanded, onToggle }) => (
  <Pressable onPress={() => onToggle(semester.term)} style={styles.card}>
    <View style={styles.header}>
      <Text style={styles.term}>{semester.term}</Text>
      <Text style={styles.sgpa}>SGPA {sgpa(semester.courses).toFixed(2)}</Text>
      <Text style={styles.chevron}>{expanded ? '▲' : '▼'}</Text>
    </View>
    {expanded &&
      semester.courses.map((course) => (
        <View key={course.code + course.title} style={styles.row}>
          <Text style={styles.code}>{course.code}</Text>
          <Text style={styles.title} numberOfLines={1}>
            {course.title}
          </Text>
          <Text style={styles.credits}>{course.creditHours} cr</Text>
          <Text style={[styles.grade, course.grade === FAIL_GRADE && styles.fail]}>{course.grade}</Text>
        </View>
      ))}
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  header: { flexDirection: 'row', alignItems: 'center' },
  term: { flex: 1, fontSize: 16, fontWeight: '700', color: COLORS.text },
  sgpa: { fontSize: 14, fontWeight: '600', color: COLORS.primary, marginRight: SPACING.sm },
  chevron: { fontSize: 12, color: COLORS.muted },
  row: { flexDirection: 'row', alignItems: 'center', paddingTop: SPACING.sm },
  code: { width: 56, fontSize: 12, fontWeight: '700', color: COLORS.muted },
  title: { flex: 1, fontSize: 14, color: COLORS.text },
  credits: { width: 36, fontSize: 12, color: COLORS.muted, textAlign: 'right' },
  grade: { width: 32, fontSize: 14, fontWeight: '700', color: COLORS.text, textAlign: 'right' },
  fail: { color: COLORS.risk },
});
