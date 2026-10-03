# Guardian — Student Portal

An Expo (React Native, JavaScript) app that reimagines the FLEX student portal. It doesn't just show records: it tells students what to do next.

<p align="center">
  <img src="screenshots/01-dashboard.png" width="220" alt="Dashboard">
  <img src="screenshots/03-courses.png" width="220" alt="Attendance and marks">
  <img src="screenshots/12-what-if.png" width="220" alt="What-if planner">
</p>

## The problem

FLEX shows raw numbers (*"15 / 20 classes"*, *"Mid 1: 27 / 50"*, *"Challan: Rs 198,000"*). The questions students actually have go unanswered:

- **Am I about to be short on attendance?** How many more classes can I miss, and how do I recover?
- **What do I need in the final to get a B?**
- **Can I take this course?** Have I passed its prerequisite? Does it clash with my timetable? Will it put me over the credit limit?
- **How much do I owe right now, including late fines?**
- **Which courses still need my feedback?**

Guardian brings everything into one place and works these answers out live from the app's data.

## Demo

Screenshots from an iPhone running the app in Expo Go. The blue ⚙️ button in the corner is Expo Go's developer menu, not part of the app.

### 1. Dashboard: one screen that answers "am I OK?"

<table>
  <tr>
    <td width="50%" align="center"><img src="screenshots/01-dashboard.png" width="260" alt="**Personalised and proactive"></td>
    <td width="50%" align="center"><img src="screenshots/02-dashboard-charts.png" width="260" alt="**Three `react-native-chart-kit` charts"></td>
  </tr>
  <tr>
    <td valign="top">**Personalised and proactive.** The greeting comes from the `STUDENT` object. Reminder banners are generated from course data: red for the 2 courses below 80% (with how many classes it takes to recover), orange for the 1 course close to the limit. Each tile shows a live hint computed from app state: "2 at risk", "15/18 credits", "CGPA 2.98", "Rs 224,300 due", "6 pending".</td>
    <td valign="top">**Three `react-native-chart-kit` charts.** The **bar** chart shows attendance per course, with each bar coloured by its status. The **pie** chart shows the safe / caution / at-risk split. The **line** chart shows SGPA per semester, computed from the transcript, with the projected current SGPA as "Now*".</td>
  </tr>
</table>

### 2. Attendance & marks: read-only, with advice

<table>
  <tr>
    <td width="33%" align="center"><img src="screenshots/03-courses.png" width="240" alt="Courses list"></td>
    <td width="33%" align="center"><img src="screenshots/14-course-marks.png" width="240" alt="Course-wise marks"></td>
    <td width="33%" align="center"><img src="screenshots/04-courses-at-risk-filter.png" width="240" alt="At-risk filter"></td>
  </tr>
  <tr>
    <td valign="top">**Every card is generated from `SEED_COURSES`.** Each one has an attendance bar with a black marker at 80%, a status badge, and specific advice: *"Attend the next 5 classes to get back to 80%"*. Instructors mark attendance; the app only interprets it.</td>
    <td valign="top">**Tap a card to see its course-wise marks.** CS301 expands with an animation (`LayoutAnimation`): marks so far are 57.4% of what has been graded, with each assessment's weight and score, and *Pending* for Mid 2 and the Final.</td>
    <td valign="top">**Search, filter and sort together.** *At risk (2)* combined with the *Credit hours* sort. Filter counts update live from the data, and the list shows an empty state when nothing matches.</td>
  </tr>
</table>

### 3. Course registration: rules checked before you tap

<table>
  <tr>
    <td width="50%" align="center"><img src="screenshots/05-registration.png" width="260" alt="**Credit meter and registered courses"></td>
    <td width="50%" align="center"><img src="screenshots/06-registration-checks.png" width="260" alt="**Each offered course is validated live by `registrationCheck`"></td>
  </tr>
  <tr>
    <td valign="top">**Credit meter and registered courses.** 15 / 18 credit hours, with a full-time load check against `MIN_CREDITS`. Any registered course can be dropped, which removes it from attendance, feedback and the charts at once (shared state in `App.js`).</td>
    <td valign="top">**Each offered course is validated live by `registrationCheck`.** CS424 shows *Requires AI201* (prerequisite not on the transcript). CS307 shows *Clashes with CS318 (Mon 08:30)*. Both Register buttons are disabled, while AI201 and SE310 can be registered.</td>
  </tr>
</table>

### 4. Transcript: CGPA computed, not stored

<table>
  <tr>
    <td width="50%" align="center"><img src="screenshots/07-transcript.png" width="260" alt="**CGPA 2"></td>
    <td width="50%" align="center"><img src="screenshots/08-transcript-failed-course.png" width="260" alt="**Failed courses are handled"></td>
  </tr>
  <tr>
    <td valign="top">**CGPA 2.98, 55 credits earned, 5 semesters.** All three are calculated from the `TRANSCRIPT` array. Semester cards are newest first and expand with an animation to show grades. Each SGPA is credit-weighted.</td>
    <td valign="top">**Failed courses are handled.** MT206 has an **F** (shown in red) in Spring 2025. It counts as 0 points toward that SGPA and gives no earned credits, and an F never satisfies a prerequisite. The course was repeated in Fall 2025 with a B, and that pass is what counts.</td>
  </tr>
</table>

### 5. Fee challans: what you actually owe today

<table>
  <tr>
    <td width="50%" align="center"><img src="screenshots/09-fees-unpaid.png" width="260" alt="**Status and fines from the due date"></td>
    <td width="50%" align="center"><img src="screenshots/10-fees-paid.png" width="260" alt="**Payment history"></td>
  </tr>
  <tr>
    <td valign="top">**Status and fines from the due date.** Fall 2026 Tuition is *Overdue*, and its total includes a Rs 800 late fine (Rs 100/day, capped at Rs 3,000). The others are *Due*. The outstanding total adds them all up. *Mark as paid* updates the total and the dashboard tile.</td>
    <td valign="top">**Payment history.** The *Paid* filter shows earlier challans with their payment dates. Filters reuse the same `ChipGroup` component as the Courses view.</td>
  </tr>
</table>

### 6. Feedback and the what-if planner

<table>
  <tr>
    <td width="33%" align="center"><img src="screenshots/13-feedback-form.png" width="240" alt="Feedback form"></td>
    <td width="33%" align="center"><img src="screenshots/11-feedback.png" width="240" alt="Feedback submitted"></td>
    <td width="33%" align="center"><img src="screenshots/12-what-if.png" width="240" alt="What-if planner"></td>
  </tr>
  <tr>
    <td valign="top">**The validated form.** Four 1–5 star criteria (from `FEEDBACK_CRITERIA`) and a multiline comment with `maxLength` and a live counter (17/300). Submit stays disabled until `validateFeedback` passes: every criterion rated and at least 15 characters.</td>
    <td valign="top">**After submitting.** CS302 now shows *Submitted ★ 2.8*, the average of the 3, 3, 2, 3 ratings in the form, and the header count drops to "5 of 6 pending". Each course can only be reviewed once.</td>
    <td valign="top">**"What do I need for a B?"** CS318: 29.3 of 35 graded marks so far (83.7%), and B needs 74%. That means **68.8% on everything left**: at least 35/50 in Mid 2 and 69/100 in the final. Unreachable and already-secured targets get their own messages.</td>
  </tr>
</table>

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

## AI usage

Built with Claude (via Claude Code) as a development assistant. See the [AI Usage Report](AI_Usage_Report.pdf) for the prompts used, what I changed, and how everything was verified.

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
