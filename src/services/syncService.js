import {
  getPendingJobs,
  markJobSynced,
  markJobFailed,
  getJobById,
  upsertJobFromServer,
} from '../database/jobService';

import {
  getPendingNotes,
  markNoteSynced,
  markNoteFailed,
} from '../services/noteservice';

import {
  getPendingVideos,
  markVideoSynced,
  markVideoFailed,
} from '../services/videoService';

import { createJobAPI, updateJobAPI, fetchJobsAPI } from '../api/jobApi';

// ✅ FIX: import BOTH createNoteAPI and updateNoteAPI
import { createNoteAPI, updateNoteAPI } from '../api/noteapi';

import { uploadVideoAPI }  from '../api/videoApi';
import NetInfo             from '@react-native-community/netinfo';

let _isSyncing = false;


const extractId = (response) =>
  response?.data?.data?._id  ??
  response?.data?._id        ??
  response?.data?.data?.id   ??
  response?.data?.id         ??
  response?.data?.job?._id   ??
  response?.data?.job?.id    ??
  response?.id               ??
  null;


const pushPendingJobs = async () => {
  const jobs = getPendingJobs();

  if (!jobs.length) {
    console.log('✅ No pending jobs to sync');
    return;
  }

  console.log(`🔄 Pushing ${jobs.length} pending job(s)...`);

  for (const job of jobs) {
    try {
      let response;

      if (job.server_id) {
        // Already on server — UPDATE
        console.log(`📝 Updating job local_id=${job.id} server_id=${job.server_id}`);
        response         = await updateJobAPI(job.server_id, {
          title:       job.title,
          description: job.description,
          city:        job.city,
          budget:      job.budget,
        });
        const serverId   = extractId(response) ?? job.server_id;
        markJobSynced(job.id, serverId);
        console.log(`✅ Job ${job.id} updated → server_id=${serverId}`);
      } else {
        // Brand-new local job — CREATE
        console.log(`🆕 Creating job local_id=${job.id}`);
        response         = await createJobAPI({
          title:       job.title,
          description: job.description,
          clientName:  job.client_name,
          city:        job.city,
          budget:      job.budget,
        });
        const serverId   = extractId(response);
        if (serverId) {
          markJobSynced(job.id, serverId);
          console.log(` Job ${job.id} created → server_id=${serverId}`);
        } else {
          console.warn(` Job ${job.id} API returned no server_id — will retry`);
        }
      }
    } catch (error) {
      console.warn(
        `Job ${job.id} push failed (will retry):`,
        error?.response?.data ?? error?.message,
      );
    }
  }
};


const pullServerJobs = async () => {
  console.log('⬇️  Pulling jobs from server...');

  try {
    const response   = await fetchJobsAPI();
    const payload    = response?.data;
    const serverJobs =
      Array.isArray(payload)           ? payload          :
      Array.isArray(payload?.data)     ? payload.data     :
      Array.isArray(payload?.jobs)     ? payload.jobs     :
      Array.isArray(payload?.result)   ? payload.result   :
      null;

    if (!serverJobs) {
      console.warn('⚠️  pullServerJobs: unexpected response shape — skipping', payload);
      return;
    }

    console.log(`⬇️  Merging ${serverJobs.length} server job(s)...`);

    for (const serverJob of serverJobs) {
      try {
        upsertJobFromServer(serverJob);
      } catch (err) {
        console.warn('upsertJobFromServer failed for record:', serverJob, err?.message);
      }
    }

    console.log(` Pull complete — ${serverJobs.length} job(s) merged`);
  } catch (error) {
    console.warn(
      'pullServerJobs failed (non-fatal):',
      error?.response?.data ?? error?.message,
    );
  }
};


const pushPendingNotes = async () => {
  const notes = getPendingNotes();

  if (!notes.length) {
    console.log('No pending notes to push');
    return;
  }

  console.log(`Pushing ${notes.length} pending note(s)...`);

  for (const note of notes) {
    try {
      const parentJob = getJobById(note.job_id);

      if (!parentJob) {
        console.warn(`Note ${note.id} skipped — parent job ${note.job_id} not found`);
        continue;
      }

      if (!parentJob.server_id) {
        console.log(
          `Note ${note.id} skipped — parent job ${note.job_id} not synced yet`,
        );
        continue;
      }

      let response;

      if (note.server_id) {
        response = await updateNoteAPI(
          parentJob.server_id,   
          note.server_id,       
          note.text,
        );

        const noteServerId = extractId(response) ?? note.server_id;
        markNoteSynced(note.id, noteServerId);
        console.log(`✅ Note ${note.id} updated → server_id=${noteServerId}`);
      } else {
        console.log(`🆕 Creating note local_id=${note.id}`);
        response = await createNoteAPI(
          parentJob.server_id,   
          note.id,
          note.text,
        );
        const noteServerId = extractId(response);
        markNoteSynced(note.id, noteServerId);
        console.log(`Note ${note.id} created → server_id=${noteServerId}`);
      }

    } catch (error) {
      markNoteFailed(note.id);
      console.warn(
        `Note ${note.id} push failed:`,
        error?.response?.data ?? error?.message,
      );
    }
  }
};


const pushPendingVideos = async () => {
  const videos = getPendingVideos();

  if (!videos.length) {
    console.log('No pending videos to push');
    return;
  }

  console.log(`Pushing ${videos.length} pending video(s)...`);

  for (const video of videos) {
    try {
      const parentJob = getJobById(video.job_id);

      if (!parentJob) {
        console.warn(`Video ${video.id} skipped — parent job ${video.job_id} not found`);
        continue;
      }

      if (!parentJob.server_id) {
        console.log(`Video ${video.id} skipped — parent job not synced yet`);
        continue;
      }

      const response     = await uploadVideoAPI(
        parentJob.server_id,
        video.id,
        video.file_path,
        video.mime_type ?? 'video/mp4',
        video.file_name ?? 'site_video.mp4',
      );
      const videoServerId = extractId(response);
      markVideoSynced(video.id, videoServerId);
      console.log(`✅ Video ${video.id} → server_id=${videoServerId}`);
    } catch (error) {
      markVideoFailed(video.id);
      console.warn(
        `⚠️  Video ${video.id} push failed:`,
        error?.response?.data ?? error?.message,
      );
    }
  }
};


export const syncPendingJobs = async () => {
  if (_isSyncing) {
    console.log(' Sync already running — skipping concurrent call');
    return;
  }
  _isSyncing = true;

  try {
    await pushPendingJobs();    
    await pullServerJobs();     
    await pushPendingNotes();   
    await pushPendingVideos();  
  } catch (error) {
    console.error('syncPendingJobs outer crash:', error);
  } finally {
    _isSyncing = false;
  }
};