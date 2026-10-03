import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Platform, StatusBar as NativeStatusBar, StyleSheet, View } from 'react-native';
import { COLORS } from './src/constants/theme';
import { VIEWS } from './src/constants/views';
import { SEED_COURSES } from './src/data/courses';
import { AddCourseView } from './src/views/AddCourseView';
import { CoursesView } from './src/views/CoursesView';
import { DashboardView } from './src/views/DashboardView';
import { WhatIfView } from './src/views/WhatIfView';

// ponytail: fixed iOS notch inset; use react-native-safe-area-context if devices without a notch look off.
const IOS_TOP_INSET = 50;
const TOP_INSET = Platform.OS === 'ios' ? IOS_TOP_INSET : NativeStatusBar.currentHeight ?? 0;

export const App = () => {
  const [view, setView] = useState(VIEWS.DASHBOARD);
  const [courses, setCourses] = useState(SEED_COURSES);

  const markClass = (id, present) =>
    setCourses((current) =>
      current.map((c) =>
        c.id === id ? { ...c, conducted: c.conducted + 1, attended: c.attended + (present ? 1 : 0) } : c,
      ),
    );

  const addCourse = (course) => setCourses((current) => [...current, course]);

  const deleteCourse = (id) => setCourses((current) => current.filter((c) => c.id !== id));

  const goHome = () => setView(VIEWS.DASHBOARD);

  const renderView = () => {
    switch (view) {
      case VIEWS.COURSES:
        return (
          <CoursesView
            courses={courses}
            onBack={goHome}
            onNavigate={setView}
            onMarkClass={markClass}
            onDeleteCourse={deleteCourse}
          />
        );
      case VIEWS.ADD_COURSE:
        return <AddCourseView courses={courses} onAddCourse={addCourse} onBack={goHome} onNavigate={setView} />;
      case VIEWS.WHAT_IF:
        return <WhatIfView courses={courses} onBack={goHome} onNavigate={setView} />;
      default:
        return <DashboardView courses={courses} onNavigate={setView} />;
    }
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      {renderView()}
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background, paddingTop: TOP_INSET },
});
