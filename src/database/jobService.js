import getDB from './db';
import uuid from 'react-native-uuid';

const now = () => new Date().toISOString();
const getRows = (result) => result?.rows?._array ?? [];


export const createJobLocal = (job) => {
  const db = getDB();
  const clientUUID = uuid.v4();
  const createdAt  = now(); 

  const result = db.execute(
    `INSERT INTO jobs
      (client_uuid, title, description, client_name, city, budget,
       start_date, status, job_status, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?)`,
    [
      clientUUID,
      job.title        ?? '',
      job.description  ?? '',
      job.clientName   ?? '',
      job.city         ?? '',
      job.budget       ?? '',
      job.startDate    ?? '',
      job.jobStatus    ?? 'pending',
      createdAt,   
      createdAt,   
    ],
  );
  console.log('✅ Job saved locally, id:', result?.insertId);
  return result?.insertId;
};


export const getAllJobs = () => {
  const db = getDB();
  const result = db.execute(`SELECT * FROM jobs ORDER BY created_at DESC`);
  return getRows(result);
};

export const getJobById = (id) => {
  const db = getDB();
  const result = db.execute(`SELECT * FROM jobs WHERE id = ?`, [id]);
  return getRows(result)[0] ?? null;
};

export const getJobByServerId = (serverId) => {
  const db = getDB();
  const result = db.execute(`SELECT * FROM jobs WHERE server_id = ?`, [String(serverId)]);
  return getRows(result)[0] ?? null;
};

export const getPendingJobs = () => {
  const db = getDB();
  const result = db.execute(
    `SELECT * FROM jobs
     WHERE status = 'pending'
        OR status = 'failed'
        OR (status = 'synced' AND (server_id IS NULL OR server_id = ''))
     ORDER BY created_at ASC`,
  );
  return getRows(result);
};


export const updateJobLocal = (id, job) => {
  const db = getDB();
  db.execute(
    `UPDATE jobs SET
       title = ?, description = ?, client_name = ?, city = ?,
       budget = ?, start_date = ?, job_status = ?,
       status = 'pending', updated_at = ?
     WHERE id = ?`,
    [
      job.title        ?? '',
      job.description  ?? '',
      job.clientName   ?? '',
      job.city         ?? '',
      job.budget       ?? '',
      job.startDate    ?? '',
      job.jobStatus    ?? 'pending',
      now(),
      id,
    ],
  );
  console.log('✅ Job updated locally, id:', id);
};


export const markJobSynced = (localId, serverId) => {
  const db = getDB();
  if (serverId) {
    db.execute(
      `UPDATE jobs SET status = 'synced', server_id = ? WHERE id = ?`,
      [String(serverId), localId],
    );
    console.log(`✅ Job ${localId} marked synced, server_id = ${serverId}`);
  } else {
    db.execute(
      `UPDATE jobs SET status = 'failed', updated_at = ? WHERE id = ?`,
      [now(), localId],
    );
    console.warn(`⚠️  Job ${localId} API returned no server_id — marked failed`);
  }
};

export const markJobFailed = (localId) => {
  const db = getDB();
  db.execute(
    `UPDATE jobs SET status = 'failed', updated_at = ? WHERE id = ?`,
    [now(), localId],
  );
};


export const deleteJobLocal = (id) => {
  const db = getDB();
  db.execute(`DELETE FROM jobs WHERE id = ?`, [id]);
  console.log('✅ Job deleted locally, id:', id);
};


const mapServerJobToLocal = (serverJob) => ({
  serverId:    String(serverJob._id   ?? serverJob.id         ?? ''),
  title:       serverJob.title        ?? '',
  description: serverJob.description  ?? '',
  city:        serverJob.location     ?? serverJob.city       ?? '',
  budget:      String(serverJob.budget ?? ''),
  createdAt:   serverJob.createdAt    ?? serverJob.created_at ?? now(),
  startDate:   serverJob.createdAt    ?? serverJob.start_date ?? '',
  clientName:  serverJob.client_name  ?? serverJob.clientName ?? '',
});

export const upsertJobFromServer = (serverJob) => {
  const db     = getDB();
  const mapped = mapServerJobToLocal(serverJob);

  if (!mapped.serverId) {
    console.warn('⚠️  upsertJobFromServer: skipping — no id:', serverJob);
    return;
  }

  const existing = getRows(
    db.execute(
      `SELECT id, status, job_status, client_name, created_at FROM jobs WHERE server_id = ?`,
      [mapped.serverId],
    ),
  );

  if (existing.length > 0) {
    const local = existing[0];

    if (local.status === 'pending' || local.status === 'failed') {
      console.log(`⏭️  Skipping server overwrite — server_id=${mapped.serverId} has local edits`);
      return;
    }

    const preservedJobStatus  = local.job_status  ?? 'pending';
    const preservedClientName = local.client_name ?? '';
    const preservedCreatedAt  = local.created_at  ?? mapped.createdAt;

    db.execute(
      `UPDATE jobs SET
         title        = ?,
         description  = ?,
         client_name  = ?,
         city         = ?,
         budget       = ?,
         start_date   = ?,
         job_status   = ?,
         status       = 'synced',
         updated_at   = ?
       WHERE server_id = ?`,
      [
        mapped.title,
        mapped.description,
        preservedClientName,
        mapped.city,
        mapped.budget,
        mapped.startDate,
        preservedJobStatus,
        now(),
        mapped.serverId,
      ],
      //  created_at intentionally NOT in the SET clause — never overwrite it
    );

  } else {
    // Case C — new job from server, use server's createdAt for correct ordering
    db.execute(
      `INSERT INTO jobs
         (server_id, title, description, client_name, city, budget,
          start_date, job_status, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', 'synced', ?, ?)`,
      [
        mapped.serverId,
        mapped.title,
        mapped.description,
        mapped.clientName,
        mapped.city,
        mapped.budget,
        mapped.startDate,
        mapped.createdAt,  // ← server's real creation time
        now(),
      ],
    );
    console.log(`➕ Inserted new job from server — server_id=${mapped.serverId}`);
  }
};