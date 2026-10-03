import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../components/AppButton';
import { DashboardCharts } from '../components/DashboardCharts';
import { EmptyState } from '../components/EmptyState';
import { Header } from '../components/Header';
import { StatCard } from '../components/StatCard';
import { MIN_ATTENDANCE, STATUS } from '../constants/rules';
import { COLORS, RADIUS, SPACING, STATUS_META } from '../constants/theme';
import { VIEWS } from '../constants/views';
import { attendanceAdvice, attendanceStatus } from '../utils/attendance';
import { projectedSgpa } from '../utils/grades';
import { overallAttendance, statusCounts } from '../utils/summary';

const MENU = [
  { label: '📚  My courses', view: VIEWS.COURSES },
  { label: '➕  Add a course', view: VIEWS.ADD_COURSE },
  { label: '🎯  What-if grade planner', view: VIEWS.WHAT_IF },
];

const RiskBanner = ({ courses }) => (
  <View style={styles.banner}>
    <Text style={styles.bannerTitle}>⚠️ {courses.length} course(s) below {MIN_ATTENDANCE}%</Text>
    {courses.map((c) => (
      <Text key={c.id} style={styles.bannerLine}>
        {c.code}: {attendanceAdvice(c)}
      </Text>
    ))}
  </View>
);

export const DashboardView = ({ courses, onNavigate }) => {
  const atRisk = courses.filter((c) => attendanceStatus(c) === STATUS.RISK);
  const counts = statusCounts(courses);
  const overall = overallAttendance(courses);
  const projected = projectedSgpa(courses);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Header title="Guardian" subtitle="Your attendance and grades at a glance" />

      {atRisk.length > 0 && <RiskBanner courses={atRisk} />}

      <View style={styles.stats}>
        <StatCard label="Overall attendance" value={overall === null ? '—' : `${overall}%`} />
        <StatCard
          label="Courses at risk"
          value={counts[STATUS.RISK]}
          color={counts[STATUS.RISK] > 0 ? STATUS_META[STATUS.RISK].color : COLORS.safe}
        />
        <StatCard label="Projected SGPA" value={projected === null ? '—' : projected.toFixed(2)} />
      </View>

      <View style={styles.menu}>
        {MENU.map((item) => (
          <AppButton
            key={item.view}
            label={item.label}
            variant="secondary"
            onPress={() => onNavigate(item.view)}
          />
        ))}
      </View>

      {courses.length === 0 ? (
        <EmptyState
          icon="📭"
          title="No courses yet"
          message="Add your courses to see attendance charts and warnings."
          actionLabel="Add your first course"
          onAction={() => onNavigate(VIEWS.ADD_COURSE)}
        />
      ) : (
        <DashboardCharts courses={courses} counts={counts} projected={projected} />
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: { padding: SPACING.lg },
  banner: {
    backgroundColor: COLORS.riskSoft,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.risk,
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },
  bannerTitle: { fontWeight: '700', color: COLORS.risk, marginBottom: SPACING.xs },
  bannerLine: { color: COLORS.text, fontSize: 14 },
  stats: { flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.lg },
  menu: { gap: SPACING.sm, marginBottom: SPACING.lg },
});
