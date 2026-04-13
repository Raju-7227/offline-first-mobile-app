import getDB from '../database/db'; // ✅ FIXED: correct path

const now = () => new Date().toISOString();
const getRows = (result) => result?.rows?._array ?? [];


export const createVideoLocal = (
  jobId,
  filePath,
  mimeType = 'video/mp4',
  fileName = 'site_video.mp4',
) => {
  const db = getDB();
  const result = db.execute(
    `INSERT INTO videos (job_id, file_path, mime_type, file_name, sync_status, updated_at)
     VALUES (?, ?, ?, ?, 'pending', ?)`,
    [jobId, filePath, mimeType, fileName, now()],
  );
  console.log('✅ Video saved locally, id:', result?.insertId);
  return result?.insertId;
};


export const getVideosByJobId = (jobId) => {
  const db = getDB();
  const result = db.execute(
    `SELECT * FROM videos WHERE job_id = ? ORDER BY updated_at DESC`,
    [jobId],
  );
  return getRows(result);
};


export const getPendingVideos = () => {
  const db = getDB();
  const result = db.execute(
    `SELECT * FROM videos
     WHERE sync_status = 'pending' OR sync_status = 'failed'
     ORDER BY updated_at ASC`,
  );
  return getRows(result);
};


export const markVideoSynced = (localId, serverId) => {
  const db = getDB();
  db.execute(
    `UPDATE videos SET sync_status = 'synced', server_id = ?, updated_at = ? WHERE id = ?`,
    [serverId ?? null, now(), localId],
  );
};

export const markVideoFailed = (localId) => {
  const db = getDB();
  db.execute(
    `UPDATE videos SET sync_status = 'failed', updated_at = ? WHERE id = ?`,
    [now(), localId],
  );
};

export const deleteVideoLocal = (id) => {
  const db = getDB();
  db.execute(`DELETE FROM videos WHERE id = ?`, [id]);
};