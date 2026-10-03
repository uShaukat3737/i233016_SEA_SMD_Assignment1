import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../components/AppButton';
import { FormField } from '../components/FormField';
import { Header } from '../components/Header';
import { StatusBadge } from '../components/StatusBadge';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { VIEWS } from '../constants/views';
import { DEFAULT_ASSESSMENTS } from '../data/courses';
import { attendanceAdvice, attendanceStatus } from '../utils/attendance';
import { validateCourseForm } from '../utils/validation';

const FIELDS = [
  { key: 'code', label: 'Course code', placeholder: 'e.g. CS318', autoCapitalize: 'characters', maxLength: 8 },
  { key: 'title', label: 'Course title', placeholder: 'e.g. Software for Mobile Devices', maxLength: 50 },
  { key: 'creditHours', label: 'Credit hours (1–4)', placeholder: '3', keyboardType: 'number-pad', maxLength: 1 },
  { key: 'conducted', label: 'Classes held so far', placeholder: '0', keyboardType: 'number-pad', maxLength: 3 },
  { key: 'attended', label: 'Classes you attended', placeholder: '0', keyboardType: 'number-pad', maxLength: 3 },
];

const EMPTY_FORM = { code: '', title: '', creditHours: '', conducted: '', attended: '' };

const toCourse = (form) => ({
  id: `${Date.now()}`,
  code: form.code.trim().toUpperCase(),
  title: form.title.trim(),
  creditHours: Number(form.creditHours),
  conducted: Number(form.conducted),
  attended: Number(form.attended),
  assessments: DEFAULT_ASSESSMENTS.map((a) => ({ ...a })),
});

const AttendancePreview = ({ form }) => {
  const course = { conducted: Number(form.conducted), attended: Number(form.attended) };
  return (
    <View style={styles.preview}>
      <StatusBadge status={attendanceStatus(course)} />
      <Text style={styles.previewText}>{attendanceAdvice(course)}</Text>
    </View>
  );
};

export const AddCourseView = ({ courses, onAddCourse, onBack, onNavigate }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [touched, setTouched] = useState({});
  const [lastAdded, setLastAdded] = useState(null);

  const errors = validateCourseForm(form, courses.map((c) => c.code));
  const isValid = Object.keys(errors).length === 0;
  const showPreview = form.conducted !== '' && !errors.conducted && !errors.attended;

  const updateField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setLastAdded(null);
  };

  const submit = () => {
    const course = toCourse(form);
    onAddCourse(course);
    setLastAdded(course.code);
    setForm(EMPTY_FORM);
    setTouched({});
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Header title="Add a course" subtitle="Start tracking a new course" onBack={onBack} />

        {lastAdded && (
          <View style={styles.success}>
            <Text style={styles.successText}>✅ {lastAdded} added</Text>
            <AppButton label="View my courses" variant="secondary" onPress={() => onNavigate(VIEWS.COURSES)} />
          </View>
        )}

        {FIELDS.map(({ key, label, ...inputProps }) => (
          <FormField
            key={key}
            label={label}
            value={form[key]}
            onChangeText={(value) => updateField(key, value)}
            onBlur={() => setTouched((current) => ({ ...current, [key]: true }))}
            error={touched[key] ? errors[key] : null}
            returnKeyType="next"
            {...inputProps}
          />
        ))}

        {showPreview && <AttendancePreview form={form} />}

        <AppButton label="Add course" onPress={submit} disabled={!isValid} />
        {!isValid && <Text style={styles.hint}>Fill in every field correctly to continue</Text>}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: SPACING.lg },
  success: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
    gap: SPACING.sm,
  },
  successText: { fontSize: 15, fontWeight: '600', color: COLORS.safe },
  preview: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  previewText: { flex: 1, fontSize: 14, color: COLORS.text },
  hint: { fontSize: 12, color: COLORS.muted, textAlign: 'center', marginTop: SPACING.sm },
});
