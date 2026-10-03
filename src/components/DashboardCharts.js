import { useWindowDimensions } from 'react-native';
import { BarChart, LineChart, PieChart } from 'react-native-chart-kit';
import { MIN_ATTENDANCE } from '../constants/rules';
import { COLORS, PRIMARY_RGB, SPACING, STATUS_META } from '../constants/theme';
import { TRANSCRIPT } from '../data/transcript';
import { attendancePercent, attendanceStatus } from '../utils/attendance';
import { sgpa } from '../utils/transcript';
import { ChartCard } from './ChartCard';

const CHART_HEIGHT = 220;
const PIE_HEIGHT = 180;
const LEGEND_FONT_SIZE = 13;

const chartConfig = {
  backgroundGradientFrom: COLORS.card,
  backgroundGradientTo: COLORS.card,
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(${PRIMARY_RGB}, ${opacity})`,
  labelColor: () => COLORS.muted,
  barPercentage: 0.6,
  propsForDots: { r: '5', fill: COLORS.accent, stroke: COLORS.primary, strokeWidth: '1' },
};

const sgpaConfig = { ...chartConfig, decimalPlaces: 2 };

// 'Fall 2023' -> 'F23' so labels fit on a phone.
const shortTerm = (term) => {
  const [season, year] = term.split(' ');
  return season[0] + year.slice(-2);
};

const PAST_SEMESTERS = TRANSCRIPT.map((s) => ({ term: shortTerm(s.term), sgpa: sgpa(s.courses) }));

export const DashboardCharts = ({ courses, counts, projected }) => {
  const { width } = useWindowDimensions();
  const chartWidth = width - SPACING.lg * 2;

  const attendanceData = {
    labels: courses.map((c) => c.code),
    datasets: [
      {
        data: courses.map(attendancePercent),
        colors: courses.map((c) => () => STATUS_META[attendanceStatus(c)].color),
      },
    ],
  };

  const pieData = Object.entries(counts)
    .filter(([, count]) => count > 0)
    .map(([status, count]) => ({
      name: STATUS_META[status].label,
      count,
      color: STATUS_META[status].color,
      legendFontColor: COLORS.text,
      legendFontSize: LEGEND_FONT_SIZE,
    }));

  const semesters = projected === null ? PAST_SEMESTERS : [...PAST_SEMESTERS, { term: 'Now*', sgpa: projected }];
  const sgpaData = {
    labels: semesters.map((s) => s.term),
    datasets: [{ data: semesters.map((s) => s.sgpa) }],
  };

  return (
    <>
      <ChartCard title="Attendance by course" caption={`Bars are coloured by status · minimum ${MIN_ATTENDANCE}%`}>
        <BarChart
          data={attendanceData}
          width={chartWidth}
          height={CHART_HEIGHT}
          chartConfig={chartConfig}
          yAxisSuffix="%"
          fromZero
          showValuesOnTopOfBars
          withCustomBarColorFromData
          flatColor
        />
      </ChartCard>

      <ChartCard title="Course status" caption="How many courses are safe, close, or at risk">
        <PieChart
          data={pieData}
          width={chartWidth}
          height={PIE_HEIGHT}
          chartConfig={chartConfig}
          accessor="count"
          backgroundColor="transparent"
          paddingLeft={String(SPACING.lg)}
          absolute
        />
      </ChartCard>

      <ChartCard title="SGPA trend" caption="*Now = projected from marks so far">
        <LineChart
          data={sgpaData}
          width={chartWidth}
          height={CHART_HEIGHT}
          chartConfig={sgpaConfig}
          bezier
        />
      </ChartCard>
    </>
  );
};
