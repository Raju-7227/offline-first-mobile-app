import apiClient from './apiClient';
import uuid from 'react-native-uuid';


export const fetchJobsAPI = () => apiClient.get('/api/v1/jobs');

export const fetchJobDetailsAPI = (serverId) =>
  apiClient.get(`/api/v1/job-details/${serverId}`);


export const createJobAPI = (job) =>
  apiClient.post('/api/v1/jobs', {
    clientJobId: String(uuid.v4()),
    title: job.title,
    description: job.description,
    location: job.city,
    budget: job.budget,
  });


export const updateJobAPI = (serverId, job) =>
  apiClient.put(`/api/v1/jobs/${serverId}`, {
    title: job.title,
    description: job.description,
    location: job.city,
    budget: job.budget,
  });


export const deleteJobAPI = (serverId) =>
  apiClient.delete(`/api/v1/jobs/${serverId}`);