import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { EmptyState } from '../components/EmptyState';
import { FeedbackForm } from '../components/FeedbackForm';
import { Header } from '../components/Header';
import { StatusBadge } from '../components/StatusBadge';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { VIEWS } from '../constants/views';
import { averageRating, pendingFeedback } from '../utils/feedback';

const CourseRow = ({ course, entry, onOpen }) => (
  <Pressable onPress={() => onOpen(course.id)} disabled={Boolean(entry)} style={styles.row}>
    <View style={styles.rowText}>
      <Text style={styles.code}>{course.code}</Text>
      <Text style={styles.title} numberOfLines={1}>
        {course.title}
      </Text>
    </View>
    {entry ? (
      <StatusBadge label={`Submitted ★ ${averageRating(entry.ratings)}`} color={COLORS.safe} />
    ) : (
      <StatusBadge label="Give feedback ›" color={COLORS.primary} />
    )}
  </Pressable>
);

export const FeedbackView = ({ courses, feedback, onSubmit, onBack, onNavigate }) => {
  const [openId, setOpenId] = useState(null);
  const openCourse = courses.find((c) => c.id === openId);
  const pending = pendingFeedback(courses, feedback).length;

  const submit = (courseId, entry) => {
    onSubmit(courseId, entry);
    setOpenId(null);
  };

  if (courses.length === 0) {
    return (
      <View style={styles.content}>
        <Header title="Course feedback" onBack={onBack} />
        <EmptyState
          icon="📝"
          title="No courses to review"
          message="Feedback opens for the courses you are registered in."
          actionLabel="Go to registration"
          onAction={() => onNavigate(VIEWS.REGISTRATION)}
        />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Header
        title="Course feedback"
        subtitle={pending === 0 ? 'All done, thank you! 🎉' : `${pending} of ${courses.length} pending`}
        onBack={openCourse ? () => setOpenId(null) : onBack}
      />
      {openCourse ? (
        <FeedbackForm course={openCourse} onSubmit={submit} onCancel={() => setOpenId(null)} />
      ) : (
        courses.map((course) => (
          <CourseRow key={course.id} course={course} entry={feedback[course.id]} onOpen={setOpenId} />
        ))
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: { padding: SPACING.lg },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  rowText: { flex: 1 },
  code: { fontSize: 12, fontWeight: '700', color: COLORS.muted },
  title: { fontSize: 15, fontWeight: '600', color: COLORS.text, marginTop: 2 },
});
