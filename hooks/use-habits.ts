import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';
import { deleteHabit, getHabits, insertHabit, updateHabit, type Habit } from '@/db/habits';

export function useHabits() {
  const db = useSQLiteContext();
  const [habits, setHabits] = useState<Habit[]>([]);

  const refresh = useCallback(async () => {
    setHabits(await getHabits(db));
  }, [db]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const add = useCallback(
    async (name: string, icon: string) => {
      await insertHabit(db, name, icon);
      await refresh();
    },
    [db, refresh]
  );

  const update = useCallback(
    async (id: number, name: string, icon: string) => {
      await updateHabit(db, id, name, icon);
      await refresh();
    },
    [db, refresh]
  );

  const remove = useCallback(
    async (id: number) => {
      await deleteHabit(db, id);
      await refresh();
    },
    [db, refresh]
  );

  return { habits, add, update, remove, refresh };
}
