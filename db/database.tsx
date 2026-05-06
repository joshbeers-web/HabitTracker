import { SQLiteProvider, type SQLiteDatabase } from 'expo-sqlite';
import React from 'react';

const DB_NAME = 'habits.db';

async function migrateDatabase(db: SQLiteDatabase) {
  await db.execAsync('PRAGMA journal_mode = WAL;');
  await db.execAsync('PRAGMA foreign_keys = ON;');
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS habits (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT    NOT NULL,
      icon        TEXT    NOT NULL DEFAULT 'star.fill',
      created_at  TEXT    NOT NULL,
      is_archived INTEGER NOT NULL DEFAULT 0
    );
  `);
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS habit_logs (
      id             INTEGER PRIMARY KEY AUTOINCREMENT,
      habit_id       INTEGER NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
      completed_date TEXT    NOT NULL,
      UNIQUE(habit_id, completed_date)
    );
  `);
}

export function DatabaseProvider({ children }: { children: React.ReactNode }) {
  return (
    <SQLiteProvider databaseName={DB_NAME} onInit={migrateDatabase}>
      {children}
    </SQLiteProvider>
  );
}
