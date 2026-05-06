import { type SQLiteDatabase } from 'expo-sqlite';

export type Habit = {
  id: number;
  name: string;
  icon: string;
  created_at: string;
  is_archived: number;
};

export async function getHabits(db: SQLiteDatabase): Promise<Habit[]> {
  return db.getAllAsync<Habit>(
    'SELECT * FROM habits WHERE is_archived = 0 ORDER BY created_at ASC'
  );
}

export async function insertHabit(db: SQLiteDatabase, name: string, icon: string): Promise<void> {
  await db.runAsync(
    'INSERT INTO habits (name, icon, created_at) VALUES (?, ?, ?)',
    [name, icon, new Date().toISOString()]
  );
}

export async function updateHabit(
  db: SQLiteDatabase,
  id: number,
  name: string,
  icon: string
): Promise<void> {
  await db.runAsync('UPDATE habits SET name = ?, icon = ? WHERE id = ?', [name, icon, id]);
}

export async function deleteHabit(db: SQLiteDatabase, id: number): Promise<void> {
  await db.runAsync('DELETE FROM habits WHERE id = ?', [id]);
}
