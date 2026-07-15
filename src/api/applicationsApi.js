import apiRequest from "./apiClient";

export const applyToJob = (jobId) => apiRequest(`/applications/${jobId}`, { method: "POST" });

export const fetchMyApplications = () => apiRequest("/applications/mine");

export const fetchApplicationStatus = (jobId) => apiRequest(`/applications/status/${jobId}`);

export const fetchApplicantsForJob = (jobId) => apiRequest(`/applications/job/${jobId}`);

export const updateApplicationStatus = (id, status) =>
  apiRequest(`/applications/${id}/status`, { method: "PUT", body: { status } });
