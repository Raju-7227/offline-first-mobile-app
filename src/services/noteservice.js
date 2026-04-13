import getDB from '../database/db';

const now     = () => new Date().toISOString();
const getRows = (result) => result?.rows?._array ?? [];


export const createNoteLocal = (jobId, text) => {
  const db     = getDB();
  const result = db.execute(
    `INSERT INTO notes (job_id, text, sync_status, updated_at)
     VALUES (?, ?, 'pending', ?)`,
    [jobId, text ?? '', now()],
  );
  console.log('✅ Note saved locally, id:', result?.insertId);
  return result?.insertId;
};


export const getNotesByJobId = (jobId) => {
  const db     = getDB();
  const result = db.execute(
    `SELECT * FROM notes WHERE job_id = ? ORDER BY updated_at DESC`,
    [jobId],
  );
  return getRows(result);
};


export const getPendingNotes = () => {
  const db     = getDB();
  const result = db.execute(
    `SELECT * FROM notes
     WHERE sync_status = 'pending' OR sync_status = 'failed'
     ORDER BY updated_at ASC`,
  );
  return getRows(result);
};


export const updateNoteLocal = (id, text) => {
  const db = getDB();
  db.execute(
    `UPDATE notes
     SET text        = ?,
         sync_status = 'pending',
         updated_at  = ?
     WHERE id = ?`,
    [text ?? '', now(), id],
  );
  console.log('✅ Note updated locally, id:', id);
};

export const markNoteSynced = (localId, serverId) => {
  const db = getDB();
  db.execute(
    `UPDATE notes
     SET sync_status = 'synced',
         server_id   = ?,
         updated_at  = ?
     WHERE id = ?`,
    [serverId ?? null, now(), localId],
  );
};

export const markNoteFailed = (localId) => {
  const db = getDB();
  db.execute(
    `UPDATE notes
     SET sync_status = 'failed',
         updated_at  = ?
     WHERE id = ?`,
    [now(), localId],
  );
};


export const deleteNoteLocal = (id) => {
  const db = getDB();
  db.execute(`DELETE FROM notes WHERE id = ?`, [id]);
  console.log('✅ Note deleted locally, id:', id);
};


export const upsertNoteFromServer = (localJobId, serverNote) => {
  const db = getDB();

  const serverId  = String(serverNote._id ?? serverNote.id ?? '');
  const text      = serverNote.text ?? '';
  const updatedAt = serverNote.updatedAt ?? serverNote.createdAt ?? now();

  if (!serverId) {
    console.warn('⚠️  upsertNoteFromServer: skipping — no id in server note:', serverNote);
    return;
  }

  // Look for an existing local note with this server_id
  const existing = getRows(
    db.execute(
      `SELECT id, sync_status FROM notes WHERE server_id = ?`,
      [serverId],
    ),
  );

  if (existing.length > 0) {
    const local = existing[0];

    // Case B: local has unsent edits — never overwrite
    if (local.sync_status === 'pending' || local.sync_status === 'failed') {
      console.log(
        `⏭️  upsertNoteFromServer: skipping — server_id=${serverId}` +
        ` has local unsynced edits (status: ${local.sync_status})`,
      );
      return;
    }

    // Case A: clean synced note — update text from server
    db.execute(
      `UPDATE notes
       SET text        = ?,
           sync_status = 'synced',
           updated_at  = ?
       WHERE server_id = ?`,
      [text, updatedAt, serverId],
    );
    console.log(`🔄 Updated note from server — server_id=${serverId}`);

  } else {
    // Case C: new note from server — insert it
    db.execute(
      `INSERT INTO notes (job_id, server_id, text, sync_status, updated_at)
       VALUES (?, ?, ?, 'synced', ?)`,
      [localJobId, serverId, text, updatedAt],
    );
    console.log(`➕ Inserted new note from server — server_id=${serverId}`);
  }
};