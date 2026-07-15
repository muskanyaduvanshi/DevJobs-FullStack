import apiRequest from "./apiClient";

export const fetchJobs = (params = {}) => {
  const query = new URLSearchParams(
    Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== "")
  ).toString();
  return apiRequest(`/jobs${query ? `?${query}` : ""}`, { auth: false });
};

export const fetchJobById = (id) => apiRequest(`/jobs/${id}`, { auth: false });

export const createJob = (payload) => apiRequest("/jobs", { method: "POST", body: payload });

export const updateJob = (id, payload) => apiRequest(`/jobs/${id}`, { method: "PUT", body: payload });

export const deleteJob = (id) => apiRequest(`/jobs/${id}`, { method: "DELETE" });

export const fetchMyJobs = () => apiRequest("/jobs/recruiter/mine");
