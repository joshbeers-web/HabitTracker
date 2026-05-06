import { type SQLiteDatabase } from 'expo-sqlite';

export type HabitLog = {
  id: number;
  habit_id: number;
  completed_date: string;
};

export function todayDateString(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export async function getLogsForDate(db: SQLiteDatabase, date: string): Promise<HabitLog[]> {
  return db.getAllAsync<HabitLog>(
    'SELECT * FROM habit_logs WHERE completed_date = ?',
    [date]
  );
}

export async function toggleHabitLog(
  db: SQLiteDatabase,
  habitId: number,
  date: string
): Promise<void> {
  const existing = await db.getFirstAsync<{ id: number }>(
    'SELECT id FROM habit_logs WHERE habit_id = ? AND completed_date = ?',
    [habitId, date]
  );
  if (existing) {
    await db.runAsync(
      'DELETE FROM habit_logs WHERE habit_id = ? AND completed_date = ?',
      [habitId, date]
    );
  } else {
    await db.runAsync(
      'INSERT INTO habit_logs (habit_id, completed_date) VALUES (?, ?)',
      [habitId, date]
    );
  }
}

export async function getAllLogsPerHabit(
  db: SQLiteDatabase
): Promise<{ habit_id: number; completed_date: string }[]> {
  return db.getAllAsync(
    'SELECT habit_id, completed_date FROM habit_logs ORDER BY habit_id, completed_date DESC'
  );
}

export async function getAllCompletedDates(db: SQLiteDatabase): Promise<string[]> {
  const rows = await db.getAllAsync<{ date: string }>(
    'SELECT DISTINCT completed_date as date FROM habit_logs ORDER BY completed_date ASC'
  );
  return rows.map((r) => r.date);
}

export async function getHeatmapLogs(
  db: SQLiteDatabase,
  startDate: string
): Promise<{ date: string; completed: number }[]> {
  return db.getAllAsync<{ date: string; completed: number }>(
    `SELECT completed_date as date, COUNT(*) as completed
     FROM habit_logs
     WHERE completed_date >= ?
     GROUP BY completed_date`,
    [startDate]
  );
}
