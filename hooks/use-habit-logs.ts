import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';
import {
  getLogsForDate,
  todayDateString,
  toggleHabitLog,
  type HabitLog,
} from '@/db/habit-logs';

export function useHabitLogs(date: string = todayDateString()) {
  const db = useSQLiteContext();
  const [logs, setLogs] = useState<HabitLog[]>([]);

  const refresh = useCallback(async () => {
    setLogs(await getLogsForDate(db, date));
  }, [db, date]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const toggle = useCallback(
    async (habitId: number) => {
      await toggleHabitLog(db, habitId, date);
      await refresh();
    },
    [db, date, refresh]
  );

  const isCompleted = useCallback(
    (habitId: number) => logs.some((l) => l.habit_id === habitId),
    [logs]
  );

  return { logs, toggle, isCompleted, refresh };
}
