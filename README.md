# Guardian — Attendance & Grade Planner

An Expo (React Native, JavaScript) app that reimagines the FLEX student portal around the questions students actually ask.

## The problem

FLEX shows raw numbers: *"15 / 20 classes"*, *"Mid 1: 27 / 50"*. It never answers:

- **Am I about to be short on attendance?** How many more classes can I miss?
- **I'm already below 80%. How many classes in a row do I need to recover?**
- **What do I need in my remaining assessments to get a B?**

Students work these out by hand, often too late. Guardian does the maths live. Every time you mark a class or add a course, the warnings, charts and advice update.

## Features

| View | What it does |
| --- | --- |
| **Dashboard** | At-risk warning banner, three stat cards (overall attendance, courses at risk, projected SGPA), and three `react-native-chart-kit` charts: **bar** (attendance per course, coloured by status), **pie** (safe / caution / at-risk split), **line** (SGPA trend plus the projected current SGPA). Shows an empty state when there are no courses. |
| **My courses** | Search by code or title, filter chips (All / At risk / Caution / Safe, with live counts), and sort chips (lowest attendance, name, credit hours). Each card has an attendance bar with an 80% marker, a status badge, advice such as *"You can miss 2 more classes"*, and **Present / Absent** buttons. Tap a card to expand its marks breakdown (animated with `LayoutAnimation`). There are separate empty states for "no courses" and "no matches". |
| **Add a course** | A form generated from a `FIELDS` array. It uses built-in `TextInput` props (`keyboardType="number-pad"`, `maxLength`, `autoCapitalize="characters"`) and shows inline errors after you leave a field: required fields, code format, duplicate code, credits 1–4, whole numbers, and attended ≤ held. A live status preview appears before you submit. The submit button is disabled until the form is valid, and a success message shows afterwards. |
| **What-if planner** | Pick a course and a target grade to see the % you need on everything still ungraded, broken down per assessment (e.g. *"Final: at least 62/100"*). It also handles three other cases: target already secured, target impossible (>100% needed), and no assessments left. |

Views are switched with `useState` in `App.js` (`VIEWS` constant). There's **no navigation library and no side or bottom bars**, as the brief requires. Sub-views have a back arrow in the header.

## Status rules

Both thresholds are in `src/constants/rules.js`:
- **At risk:** below `MIN_ATTENDANCE` (80%).
- **Caution:** below `CAUTION_ATTENDANCE` (85%).
- **Safe:** everything else.

The grade letter comes from the `GRADE_SCALE` array.

## Project structure

```
App.js                    view switching + the single `courses` state and its handlers
src/constants/            rules.js (thresholds, grade scale), theme.js, views.js
src/data/                 courses.js (seed data + assessment template), semesters.js
src/utils/                pure logic: attendance, grades, courseList, summary, validation
src/utils/__tests__/      Jest tests for all of the above
src/components/           reusable UI: CourseCard, ChipGroup, FormField, StatCard, ...
src/views/                DashboardView, CoursesView, AddCourseView, WhatIfView
```

**Data flow:** `App.js` owns the `courses` state and passes it down as props, along with `markClass`, `addCourse` and `deleteCourse`. Views keep their own UI state (search text, filter, sort, expanded card, form fields). All calculations are plain functions in `src/utils`, so they're tested separately from the UI.

## Run it

```bash
npm install
npx expo start        # scan the QR code with Expo Go (Android / iOS)
npm test              # 47 unit tests for the logic layer
```

## Viva quick-change map

| Requested change | Where |
| --- | --- |
| Change the attendance threshold | `MIN_ATTENDANCE` / `CAUTION_ATTENDANCE` in `src/constants/rules.js` |
| Add a course | Add an object to `SEED_COURSES` in `src/data/courses.js` (or use the form) |
| Show only low-attendance courses | Change the default filter in `CoursesView`: `useState(ALL)` to `useState(STATUS.RISK)` |
| Change sorting | Change the default `useState('attendance')`, or edit `SORTERS` in `src/utils/courseList.js` |
| Handle an empty list | Set `SEED_COURSES` to `[]`. Every view has an empty state. |
| Change the grade scale | `GRADE_SCALE` in `src/constants/rules.js` |
| Change advice wording | `attendanceAdvice` in `src/utils/attendance.js` |

## Testing

The logic was written test-first with Jest (`jest-expo` preset). There are 47 tests, covering:
- the boundaries at 79.9 / 80 / 85%
- zero classes held
- the "can miss" and "recover" counts
- the secured / impossible / none-left what-if cases
- search and filter combinations, and sorting that doesn't mutate the input
- every validation error

Check the UI by hand in Expo Go:
1. Mark Absent on a course until it drops below 80%. The badge, advice, banner, bar colour and pie chart should all update.
2. Submit the form with bad input (`attended > held`, duplicate code). You should see inline errors, and the button should stay disabled.
3. Remove every course. Each view should show its empty state.
4. In the what-if planner, pick A on a weak course. It should say the target is not reachable.
