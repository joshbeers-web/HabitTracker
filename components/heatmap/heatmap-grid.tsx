import { ScrollView, View, Text } from 'react-native';
import { useRef, useEffect } from 'react';
import { HeatmapCell } from './heatmap-cell';
import { Colors } from '@/constants/colors';

const CELL_SIZE = 13;
const CELL_GAP = 3;
const TOTAL_CELL = CELL_SIZE + CELL_GAP;
const DAY_LABELS = ['', 'M', '', 'W', '', 'F', ''];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

type DayLog = { date: string; completed: number };
type DayCell = { date: string; intensity: number } | null;

function toLocalDateString(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getIntensity(completed: number, total: number): number {
  if (total === 0 || completed === 0) return 0;
  const ratio = completed / total;
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

function buildGrid(
  logs: DayLog[],
  totalHabits: number
): { weeks: DayCell[][]; monthLabels: { label: string; x: number }[] } {
  const completionMap = new Map(logs.map((l) => [l.date, l.completed]));

  const today = new Date();
  const startDate = new Date(today);
  startDate.setDate(startDate.getDate() - 90);
  // Align to the Sunday that starts that week
  startDate.setDate(startDate.getDate() - startDate.getDay());

  const weeks: DayCell[][] = [];
  const monthLabels: { label: string; x: number }[] = [];
  let lastMonth = -1;

  const cursor = new Date(startDate);

  while (cursor <= today) {
    const weekIndex = weeks.length;
    const week: DayCell[] = [];

    for (let dow = 0; dow < 7; dow++) {
      const d = new Date(cursor);
      d.setDate(d.getDate() + dow);

      if (d > today) {
        week.push(null);
        continue;
      }

      const dateStr = toLocalDateString(d);
      const completed = completionMap.get(dateStr) ?? 0;
      week.push({ date: dateStr, intensity: getIntensity(completed, totalHabits) });

      if (dow === 0 && d.getMonth() !== lastMonth) {
        lastMonth = d.getMonth();
        monthLabels.push({ label: MONTHS[d.getMonth()], x: weekIndex * TOTAL_CELL });
      }
    }

    weeks.push(week);
    cursor.setDate(cursor.getDate() + 7);
  }

  return { weeks, monthLabels };
}

type Props = {
  logs: DayLog[];
  totalHabits: number;
};

export function HeatmapGrid({ logs, totalHabits }: Props) {
  const scrollRef = useRef<ScrollView>(null);
  const { weeks, monthLabels } = buildGrid(logs, totalHabits);

  useEffect(() => {
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: false }), 80);
  }, []);

  return (
    <ScrollView
      ref={scrollRef}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 8 }}
    >
      <View>
        {/* Month labels */}
        <View style={{ height: 18, position: 'relative', marginBottom: 4, marginLeft: 16 }}>
          {monthLabels.map((ml, i) => (
            <Text
              key={i}
              style={{
                position: 'absolute',
                left: ml.x,
                fontSize: 10,
                color: Colors.textMuted,
                fontWeight: '500',
              }}
            >
              {ml.label}
            </Text>
          ))}
        </View>

        {/* Grid */}
        <View style={{ flexDirection: 'row', gap: CELL_GAP }}>
          {/* Day of week labels */}
          <View style={{ gap: CELL_GAP }}>
            {DAY_LABELS.map((label, i) => (
              <View key={i} style={{ width: 12, height: CELL_SIZE, justifyContent: 'center' }}>
                <Text style={{ fontSize: 9, color: Colors.textMuted, textAlign: 'right' }}>
                  {label}
                </Text>
              </View>
            ))}
          </View>

          {/* Week columns */}
          {weeks.map((week, wi) => (
            <View key={wi} style={{ gap: CELL_GAP }}>
              {week.map((day, di) =>
                day ? (
                  <HeatmapCell key={di} intensity={day.intensity} size={CELL_SIZE} />
                ) : (
                  <View key={di} style={{ width: CELL_SIZE, height: CELL_SIZE }} />
                )
              )}
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
