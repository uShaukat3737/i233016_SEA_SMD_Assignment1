import { useState } from 'react';
import { FlatList, LayoutAnimation, StyleSheet, Text, View } from 'react-native';
import { ChipGroup } from '../components/ChipGroup';
import { CourseCard } from '../components/CourseCard';
import { EmptyState } from '../components/EmptyState';
import { Header } from '../components/Header';
import { SearchBar } from '../components/SearchBar';
import { STATUS } from '../constants/rules';
import { COLORS, SPACING, STATUS_META } from '../constants/theme';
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

export const CoursesView = ({ courses, onBack, onNavigate, onMarkClass }) => {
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
        message="Register for courses to start tracking attendance."
        actionLabel="Go to registration"
        onAction={() => onNavigate(VIEWS.REGISTRATION)}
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
      <SearchBar value={search} onChangeText={setSearch} placeholder="Search by code or title" />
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
  sortRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  sortLabel: { fontSize: 13, fontWeight: '600', color: COLORS.muted },
  sortChips: { flex: 1 },
  list: { paddingTop: SPACING.md, paddingBottom: SPACING.xl },
});
