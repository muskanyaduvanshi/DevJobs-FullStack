import apiRequest from "./apiClient";

export const fetchSavedJobs = () => apiRequest("/saved-jobs");

export const saveJob = (jobId) => apiRequest(`/saved-jobs/${jobId}`, { method: "POST" });

export const unsaveJob = (jobId) => apiRequest(`/saved-jobs/${jobId}`, { method: "DELETE" });
