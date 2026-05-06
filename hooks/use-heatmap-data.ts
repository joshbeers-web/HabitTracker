import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';
import { getAllCompletedDates, getAllLogsPerHabit, getHeatmapLogs } from '@/db/habit-logs';
import { getHabits } from '@/db/habits';
import type { HabitStreak } from '@/components/heatmap/habit-streaks';

type DayLog = { date: string; completed: number };

function calcBestStreak(sortedDates: string[]): number {
  if (sortedDates.length === 0) return 0;
  let best = 1;
  let current = 1;
  for (let i = 1; i < sortedDates.length; i++) {
    const diffDays = localDaysDiff(sortedDates[i], sortedDates[i - 1]);
    current = diffDays === 1 ? current + 1 : 1;
    if (current > best) best = current;
  }
  return best;
}

function localDaysDiff(earlier: string, later: string): number {
  const [ey, em, ed] = earlier.split('-').map(Number);
  const [ly, lm, ld] = later.split('-').map(Number);
  const a = new Date(ey, em - 1, ed);
  const b = new Date(ly, lm - 1, ld);
  return (b.getTime() - a.getTime()) / 86_400_000;
}

function calcCurrentStreak(descDates: string[]): number {
  if (descDates.length === 0) return 0;

  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

  if (descDates[0] !== todayStr && descDates[0] !== yesterdayStr) return 0;

  let streak = 1;
  for (let i = 1; i < descDates.length; i++) {
    const diff = localDaysDiff(descDates[i], descDates[i - 1]);
    if (diff === 1) streak++;
    else break;
  }
  return streak;
}

export function useHeatmapData() {
  const db = useSQLiteContext();
  const [logs, setLogs] = useState<DayLog[]>([]);
  const [totalHabits, setTotalHabits] = useState(0);
  const [averageCompletion, setAverageCompletion] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [habitStreaks, setHabitStreaks] = useState<HabitStreak[]>([]);

  const refresh = useCallback(async () => {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 90);
    const startStr = `${startDate.getFullYear()}-${String(startDate.getMonth() + 1).padStart(2, '0')}-${String(startDate.getDate()).padStart(2, '0')}`;

    const [logData, totalRow, allDates, habits, perHabitLogs] = await Promise.all([
      getHeatmapLogs(db, startStr),
      db.getFirstAsync<{ count: number }>(
        'SELECT COUNT(*) as count FROM habits WHERE is_archived = 0'
      ),
      getAllCompletedDates(db),
      getHabits(db),
      getAllLogsPerHabit(db),
    ]);

    const total = totalRow?.count ?? 0;
    const totalCompleted = logData.reduce((sum, l) => sum + l.completed, 0);
    const avg = total > 0 ? Math.round((totalCompleted / (90 * total)) * 100) : 0;

    // Group logs by habit_id (already DESC order from DB)
    const logsByHabit = new Map<number, string[]>();
    for (const log of perHabitLogs) {
      if (!logsByHabit.has(log.habit_id)) logsByHabit.set(log.habit_id, []);
      logsByHabit.get(log.habit_id)!.push(log.completed_date);
    }

    const streaks: HabitStreak[] = habits.map((h) => ({
      id: h.id,
      name: h.name,
      icon: h.icon,
      currentStreak: calcCurrentStreak(logsByHabit.get(h.id) ?? []),
    }));

    setLogs(logData);
    setTotalHabits(total);
    setAverageCompletion(avg);
    setBestStreak(calcBestStreak(allDates));
    setHabitStreaks(streaks);
  }, [db]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { logs, totalHabits, averageCompletion, bestStreak, habitStreaks, refresh };
}
