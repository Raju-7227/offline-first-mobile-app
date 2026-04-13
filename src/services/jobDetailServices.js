import NetInfo from '@react-native-community/netinfo';
import { fetchJobDetailsAPI } from '../api/jobApi';
import { getJobById, upsertJobFromServer } from '../database/jobService';
import { upsertNoteFromServer } from '../services/noteservice';

export const getJobDetails = async (localId, serverId) => {


  let isOnline = false;
  try {
    const netState = await NetInfo.fetch();
    isOnline =
      netState.isConnected === true &&
      netState.isInternetReachable !== false;
  } catch {
    isOnline = false;
  }

  console.log(
    `getJobDetails — localId=${localId} | serverId=${serverId ?? 'none'} | online=${isOnline}`,
  );


  if (isOnline && serverId) {
    try {
      const response = await fetchJobDetailsAPI(serverId);

      console.log(
        'fetchJobDetailsAPI raw response:',
        JSON.stringify(response?.data ?? response, null, 2),
      );

      const payload = response?.data;
      let serverJob = null;

      if (payload && typeof payload === 'object' && !Array.isArray(payload)) {
        if (payload._id || payload.id) {
          serverJob = payload;                      // bare object
        } else if (payload.data?._id || payload.data?.id) {
          serverJob = payload.data;                 // { data: {...} }
        } else if (payload.job?._id || payload.job?.id) {
          serverJob = payload.job;                  // { job: {...} }
        } else {
          serverJob = payload?.data?.job ?? null;
        }
      }

      if (serverJob && (serverJob._id || serverJob.id)) {


        upsertJobFromServer(serverJob);
        console.log(`✅ Job saved to SQLite — server_id=${serverId}`);

     
        const notes =
          Array.isArray(serverJob.notes)     ? serverJob.notes     :
          Array.isArray(serverJob.notesList) ? serverJob.notesList :
          Array.isArray(serverJob.jobNotes)  ? serverJob.jobNotes  :
          [];

        if (notes.length > 0) {
          console.log(`Saving ${notes.length} note(s) from job detail API...`);
          for (const serverNote of notes) {
            try {
              upsertNoteFromServer(localId, serverNote);
            } catch (err) {
              console.warn('  upsertNoteFromServer failed:', serverNote, err?.message);
            }
          }
          console.log(`${notes.length} note(s) saved to SQLite`);
        } else {
          console.log(' No notes in job detail response (key: notes/notesList/jobNotes)');
        }

      } else {
        console.warn('⚠️  getJobDetails: unrecognised API shape:', payload);
      }

    } catch (error) {
      console.warn(
        '⚠️  getJobDetails: API call failed (using local cache):',
        error?.response?.status,
        error?.response?.data ?? error?.message,
      );
    }

  } else if (!isOnline) {
    console.log('📴 getJobDetails: offline — using local SQLite cache');
  } else {
    console.log('📴 getJobDetails: no server_id yet — using local SQLite');
  }

  const localJob = getJobById(localId);
  if (!localJob) {
    console.error(`❌ getJobDetails: localId=${localId} not found in SQLite`);
    return null;
  }
  return localJob;
};