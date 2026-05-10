import { DatabaseSync } from 'node:sqlite'

export const db = new DatabaseSync('trustgate.db')

export function initDB() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS pr_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL,
      repo TEXT NOT NULL,
      pr_number INTEGER NOT NULL,
      pr_title TEXT,
      commit_sha TEXT NOT NULL,
      trust_score INTEGER NOT NULL,
      trust_label TEXT NOT NULL,
      did_verified INTEGER NOT NULL,
      did_string TEXT,
      score_breakdown TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)
  console.log('[DB] Schema initialized')
}
