import apiClient from './apiClient';

export const uploadVideoAPI = (jobServerId, localVideoId, fileUri, mimeType = 'video/mp4', fileName = 'site_video.mp4') => {
  const formData = new FormData();

  formData.append('image', {
    uri: fileUri,
    type: mimeType,
    name: fileName,
  });

  formData.append('clientVideoId', String(localVideoId));

  return apiClient.post(`/api/v1/jobs/${jobServerId}/site-video`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};