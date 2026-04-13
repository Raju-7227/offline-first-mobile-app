import apiClient from './apiClient';

export const createNoteAPI = (jobServerId, localNoteId, text) =>
  apiClient.post(`/api/v1/jobs/${jobServerId}/notes`, {
    clientNoteId: String(localNoteId),
    text,
  });


export const updateNoteAPI = (jobServerId, noteServerId, text) =>
  apiClient.put(`/api/v1/jobs/${jobServerId}/notes/${noteServerId}`, { text });