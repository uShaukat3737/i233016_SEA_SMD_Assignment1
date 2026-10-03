import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Platform, StatusBar as NativeStatusBar, StyleSheet, View } from 'react-native';
import { COLORS } from './src/constants/theme';
import { VIEWS } from './src/constants/views';
import { CHALLANS } from './src/data/challans';
import { DEFAULT_ASSESSMENTS, SEED_COURSES } from './src/data/courses';
import { todayIso } from './src/utils/fees';
import { CoursesView } from './src/views/CoursesView';
import { DashboardView } from './src/views/DashboardView';
import { FeedbackView } from './src/views/FeedbackView';
import { FeesView } from './src/views/FeesView';
import { RegistrationView } from './src/views/RegistrationView';
import { TranscriptView } from './src/views/TranscriptView';
import { WhatIfView } from './src/views/WhatIfView';

// ponytail: fixed iOS notch inset; use react-native-safe-area-context if devices without a notch look off.
const IOS_TOP_INSET = 50;
const TOP_INSET = Platform.OS === 'ios' ? IOS_TOP_INSET : NativeStatusBar.currentHeight ?? 0;

// A newly registered course starts with no attendance and an ungraded assessment plan.
const toRegisteredCourse = (offered) => ({
  ...offered,
  id: offered.code,
  conducted: 0,
  attended: 0,
  assessments: DEFAULT_ASSESSMENTS.map((a) => ({ ...a })),
});

export const App = () => {
  const [view, setView] = useState(VIEWS.DASHBOARD);
  const [courses, setCourses] = useState(SEED_COURSES);
  const [challans, setChallans] = useState(CHALLANS);
  const [feedback, setFeedback] = useState({});
  const today = todayIso();

  const markClass = (id, present) =>
    setCourses((current) =>
      current.map((c) =>
        c.id === id ? { ...c, conducted: c.conducted + 1, attended: c.attended + (present ? 1 : 0) } : c,
      ),
    );

  const registerCourse = (offered) => setCourses((current) => [...current, toRegisteredCourse(offered)]);

  const dropCourse = (id) => setCourses((current) => current.filter((c) => c.id !== id));

  const payChallan = (id) =>
    setChallans((current) => current.map((c) => (c.id === id ? { ...c, paidOn: today } : c)));

  const submitFeedback = (courseId, entry) => setFeedback((current) => ({ ...current, [courseId]: entry }));

  const goHome = () => setView(VIEWS.DASHBOARD);

  const renderView = () => {
    switch (view) {
      case VIEWS.COURSES:
        return <CoursesView courses={courses} onBack={goHome} onNavigate={setView} onMarkClass={markClass} />;
      case VIEWS.REGISTRATION:
        return (
          <RegistrationView courses={courses} onRegister={registerCourse} onDrop={dropCourse} onBack={goHome} />
        );
      case VIEWS.TRANSCRIPT:
        return <TranscriptView onBack={goHome} />;
      case VIEWS.FEES:
        return <FeesView challans={challans} today={today} onPay={payChallan} onBack={goHome} />;
      case VIEWS.FEEDBACK:
        return (
          <FeedbackView
            courses={courses}
            feedback={feedback}
            onSubmit={submitFeedback}
            onBack={goHome}
            onNavigate={setView}
          />
        );
      case VIEWS.WHAT_IF:
        return <WhatIfView courses={courses} onBack={goHome} onNavigate={setView} />;
      default:
        return (
          <DashboardView
            courses={courses}
            challans={challans}
            feedback={feedback}
            today={today}
            onNavigate={setView}
          />
        );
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
