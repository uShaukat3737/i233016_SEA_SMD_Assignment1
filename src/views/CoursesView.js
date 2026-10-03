import { useState } from 'react';
import { FlatList, LayoutAnimation, StyleSheet, Text, TextInput, View } from 'react-native';
import { ChipGroup } from '../components/ChipGroup';
import { CourseCard } from '../components/CourseCard';
import { EmptyState } from '../components/EmptyState';
import { Header } from '../components/Header';
import { STATUS } from '../constants/rules';
import { COLORS, RADIUS, SPACING, STATUS_META } from '../constants/theme';
import { VIEWS } from '../constants/views';
import { ALL, filterCourses, sortCourses } from '../utils/courseList';
import { statusCounts } from '../utils/summary';

const SORT_OPTIONS = [
  { value: 'attendance', label: 'Lowest attendance' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'credits', label: 'Credit hours' },
];

const FILTER_ORDER = [STATUS.RISK, STATUS.CAUTION, STATUS.SAFE];

const filterOptions = (courses) => {
  const counts = statusCounts(courses);
  return [
    { value: ALL, label: `All (${courses.length})` },
    ...FILTER_ORDER.map((status) => ({
      value: status,
      label: `${STATUS_META[status].label} (${counts[status]})`,
    })),
  ];
};

export const CoursesView = ({ courses, onBack, onNavigate, onMarkClass, onDeleteCourse }) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState(ALL);
  const [sortKey, setSortKey] = useState('attendance');
  const [expandedId, setExpandedId] = useState(null);

  const visible = sortCourses(filterCourses(courses, search, statusFilter), sortKey);

  const toggleExpanded = (id) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId((current) => (current === id ? null : id));
  };

  const emptyState =
    courses.length === 0 ? (
      <EmptyState
        icon="📭"
        title="No courses yet"
        message="Add a course to start tracking attendance."
        actionLabel="Add a course"
        onAction={() => onNavigate(VIEWS.ADD_COURSE)}
      />
    ) : (
      <EmptyState
        icon="🔍"
        title="No matching courses"
        message="Try a different search or filter."
        actionLabel="Clear filters"
        onAction={() => {
          setSearch('');
          setStatusFilter(ALL);
        }}
      />
    );

  return (
    <View style={styles.container}>
      <Header title="My courses" subtitle="Tap Present/Absent after each class" onBack={onBack} />
      <TextInput
        style={styles.search}
        value={search}
        onChangeText={setSearch}
        placeholder="Search by code or title"
        placeholderTextColor={COLORS.muted}
        autoCorrect={false}
        clearButtonMode="while-editing"
        returnKeyType="search"
      />
      <ChipGroup options={filterOptions(courses)} selected={statusFilter} onSelect={setStatusFilter} />
      <View style={styles.sortRow}>
        <Text style={styles.sortLabel}>Sort</Text>
        <View style={styles.sortChips}>
          <ChipGroup options={SORT_OPTIONS} selected={sortKey} onSelect={setSortKey} />
        </View>
      </View>
      <FlatList
        data={visible}
        keyExtractor={(course) => course.id}
        renderItem={({ item }) => (
          <CourseCard
            course={item}
            expanded={item.id === expandedId}
            onToggle={toggleExpanded}
            onMark={onMarkClass}
            onDelete={onDeleteCourse}
          />
        )}
        ListEmptyComponent={emptyState}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: SPACING.lg },
  search: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    fontSize: 15,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  sortRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  sortLabel: { fontSize: 13, fontWeight: '600', color: COLORS.muted },
  sortChips: { flex: 1 },
  list: { paddingTop: SPACING.md, paddingBottom: SPACING.xl },
});
