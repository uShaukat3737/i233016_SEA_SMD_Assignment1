# Guardian — Student Portal

An Expo (React Native, JavaScript) app that reimagines the FLEX student portal. It doesn't just show records: it tells students what to do next.

## The problem

FLEX shows raw numbers (*"15 / 20 classes"*, *"Mid 1: 27 / 50"*, *"Challan: Rs 198,000"*). The questions students actually have go unanswered:

- **Am I about to be short on attendance?** How many more classes can I miss, and how do I recover?
- **What do I need in the final to get a B?**
- **Can I take this course?** Have I passed its prerequisite? Does it clash with my timetable? Will it put me over the credit limit?
- **How much do I owe right now, including late fines?**
- **Which courses still need my feedback?**

Guardian brings everything into one place and works these answers out live from the app's data.

## Features

All modules open from the dashboard tile grid.

| Module | What it does |
| --- | --- |
| **Dashboard** (personalised) | Greets the student by name and shows roll number, programme and semester. Shows **attendance reminders**: a red banner for courses below 80% and an orange one for courses getting close, each with advice ("Attend the next 3 classes…", "Don't miss the next class"). Also has stat cards (overall attendance, courses at risk, projected SGPA). A **tile grid** shows live hints such as "2 at risk", "15/18 credits", "CGPA 2.98", "Rs 224,300 due" (on 3 Oct 2026; fines grow daily) and "6 pending". The `react-native-chart-kit` charts are a **bar** chart of attendance per course (coloured by status), a **pie** chart of the safe/caution/at-risk split, and a **line** chart of SGPA per semester (computed from the transcript) plus the projected current SGPA. |
| **Attendance & marks** | Search, filter chips with live counts, and sort chips. Each course card has an attendance bar with an 80% marker, a status badge, and advice such as *"You can miss 2 more classes"*. Attendance is **read-only**: instructors mark it, and the app only interprets it and reminds you. Tap a card to expand its **course-wise marks** breakdown. |
| **Course registration** | A credit meter (`MIN_CREDITS` to `MAX_CREDITS`) and a search over offered courses. Each offered course is checked live: *already registered*, *prerequisite not passed* (checked against the transcript), *over the credit limit*, or *timetable clash* (with the clashing course named). Blocked courses show the reason and a disabled button. You can drop registered courses. Registered courses go straight into attendance tracking. |
| **Transcript** | CGPA, credits earned, and semester cards that expand (newest first) showing course grades and SGPA. Failed courses are highlighted and don't count toward credits earned or prerequisites. |
| **Fee challans** | The outstanding total including late fines. Each challan is **Paid / Due / Overdue**, computed from today's date, with a fine of `FINE_PER_DAY` per day overdue capped at `MAX_FINE`. Filter chips (All / Unpaid / Paid) and a simulated **Mark as paid** button. |
| **Course feedback** (validated form) | Shows pending vs submitted feedback per registered course. The form has a **1–5 star rating** for each item in `FEEDBACK_CRITERIA` and a multiline comment with `maxLength` and a live counter. Validation messages: "3 left to rate", "Write at least 15 characters (9 so far)". Submit stays disabled until the form is valid, and a submitted course shows its average rating. |
| **What-if planner** | Pick a course and a target grade to see the % needed on everything still ungraded, per assessment (e.g. *"Final: at least 62/100"*). It also handles three other cases: target already secured, not reachable, and no assessments left. |

Views are switched with `useState` in `App.js` using the `VIEWS` constant. There's **no navigation library and no side or bottom bars**, as the brief requires. Every sub-view has a back arrow in the header. Every list has an empty state.

## Status rules

The attendance thresholds, and every other rule (credit limits, fines, the feedback criteria, the grade scale), are in `src/constants/rules.js`:
- **At risk:** below `MIN_ATTENDANCE` (80%).
- **Caution:** below `CAUTION_ATTENDANCE` (85%).
- **Safe:** everything else.

The grade letter comes from the `GRADE_SCALE` array.

## Project structure

```
App.js                    view switching + app state (courses, challans, feedback) and handlers
src/constants/            rules.js (all thresholds/limits), theme.js, views.js
src/data/                 student, courses, offeredCourses, transcript, challans
src/utils/                pure logic: attendance, grades, courseList, summary,
                          registration, transcript, fees, feedback, format
src/utils/__tests__/      Jest tests for all of the above
src/components/           reusable UI: CourseCard, OfferedCourseCard, SemesterCard,
                          ChallanCard, FeedbackForm, StarRating, TileGrid, ChipGroup,
                          SearchBar, ProgressMeter, StatusBadge, StatCard, ...
src/views/                Dashboard, Courses, Registration, Transcript, Fees,
                          Feedback, WhatIf
```

**Data flow:** `App.js` owns the shared state (`courses`, `challans`, `feedback`) and passes it down as props, along with the handlers `registerCourse`, `dropCourse`, `payChallan` and `submitFeedback`. Because state is shared, registering a course updates the courses list, the charts, the feedback list and the dashboard tiles together. Views keep their own UI state (search text, filters, sort, expanded card, form fields). All calculations are plain functions in `src/utils`, so they're tested separately from the UI.

## Run it

```bash
npm install
npx expo start        # scan the QR code with Expo Go (Android / iOS)
npm test              # unit tests for the logic layer
```

## Viva quick-change map

| Requested change | Where |
| --- | --- |
| Change the attendance threshold | `MIN_ATTENDANCE` / `CAUTION_ATTENDANCE` in `src/constants/rules.js` |
| Add a registered course | Add an object to `SEED_COURSES` in `src/data/courses.js` (or register one in the app) |
| Add an offered course | Add an object to `OFFERED_COURSES` in `src/data/offeredCourses.js` |
| Change the credit limits | `MIN_CREDITS` / `MAX_CREDITS` in `src/constants/rules.js` |
| Change the late fine | `FINE_PER_DAY` / `MAX_FINE` in `src/constants/rules.js` |
| Add a feedback criterion | Add `{ key, label }` to `FEEDBACK_CRITERIA` (the form and validation adapt) |
| Change the comment length rule | `MIN_COMMENT` / `MAX_COMMENT` |
| Add a transcript semester | Add an entry to `TRANSCRIPT` (CGPA and the line chart update) |
| Add a dashboard tile | Add an entry to `TILES` in `src/views/DashboardView.js` |
| Change a course's attendance | Edit `conducted` / `attended` in `SEED_COURSES` (instructor-marked data) |
| Show only low-attendance courses | Change the default filter in `CoursesView`: `useState(ALL)` to `useState(STATUS.RISK)` |
| Change sorting | Change the default `useState('attendance')`, or edit `SORTERS` in `src/utils/courseList.js` |
| Handle an empty list | Set `SEED_COURSES` (or `CHALLANS`) to `[]`. Every view has an empty state. |
| Change the grade scale | `GRADE_SCALE` in `src/constants/rules.js` |
| Change advice wording | `attendanceAdvice` in `src/utils/attendance.js` |

## Testing

The logic was written test-first with Jest (`jest-expo` preset). The tests cover:
- **Attendance:** the boundaries at 79.9 / 80 / 85%, zero classes held, and the "can miss" and "recover" counts.
- **Grades:** the secured / impossible / none-left cases.
- **Registration:** each rule and the order the rules are checked in.
- **Transcript:** SGPA and CGPA, including F grades.
- **Fees:** due on the due date itself, overdue, the fine cap, and paid challans.
- **Feedback:** each validation error.
- **Course list:** search and filter combinations, and sorting that doesn't mutate the input.

Check the UI by hand in Expo Go:
1. Change `attended` for a course in `src/data/courses.js` so it drops below 80%. The badge, advice, the red reminder banner, the bar colour, the pie chart and the dashboard tile should all update.
2. In Registration, CS307 should show a clash with CS318, and CS424 should show "Requires AI201". Register AI201, which brings you to 18 credits; SE310 should then be blocked by the credit limit. Drop a course and it should disappear from Courses and Feedback.
3. In Fees, the Fall 2026 tuition should be overdue with a fine. Mark it paid: the outstanding total and the dashboard tile should update.
4. In Feedback, leave a star unrated or write a short comment: the hints should show and submit should stay disabled. Submit valid feedback: the course should show "Submitted ★ x".
5. Drop every course. Each view should show its empty state.
