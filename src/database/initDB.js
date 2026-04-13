import getDB from './db';

export const initDB = () => {
  try {
    const db = getDB();

    db.execute(`
      CREATE TABLE IF NOT EXISTS jobs (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        client_uuid TEXT,
        server_id   TEXT,
        title       TEXT    NOT NULL,
        description TEXT,
        client_name TEXT,
        city        TEXT,
        budget      TEXT,
        start_date  TEXT,
        status      TEXT DEFAULT 'pending',
        job_status  TEXT DEFAULT 'pending',
        created_at  TEXT,
        updated_at  TEXT
      );
    `);

    try {
      db.execute(`ALTER TABLE jobs ADD COLUMN created_at TEXT;`);
      db.execute(`UPDATE jobs SET created_at = updated_at WHERE created_at IS NULL;`);
      console.log('✅ Migration: added created_at column to jobs');
    } catch (_) {
    }

    db.execute(`
      CREATE TABLE IF NOT EXISTS notes (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        server_id   TEXT,
        job_id      INTEGER NOT NULL,
        text        TEXT,
        sync_status TEXT DEFAULT 'pending',
        updated_at  TEXT,
        FOREIGN KEY(job_id) REFERENCES jobs(id) ON DELETE CASCADE
      );
    `);

    db.execute(`
      CREATE TABLE IF NOT EXISTS videos (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        server_id   TEXT,
        job_id      INTEGER NOT NULL,
        file_path   TEXT,
        mime_type   TEXT DEFAULT 'video/mp4',
        file_name   TEXT DEFAULT 'site_video.mp4',
        sync_status TEXT DEFAULT 'pending',
        updated_at  TEXT,
        FOREIGN KEY(job_id) REFERENCES jobs(id) ON DELETE CASCADE
      );
    `);

    db.execute(`
      CREATE TABLE IF NOT EXISTS profile (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        server_id   TEXT,
        name        TEXT,
        email       TEXT,
        phone       TEXT,
        avatar_url  TEXT,
        cached_at   TEXT
      );
    `);

    console.log('✅ DB tables ready');
  } catch (error) {
    console.error('initDB failed:', error);
    throw error;
  }
};