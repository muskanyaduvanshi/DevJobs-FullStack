import apiRequest from "./apiClient";

export const fetchAdminStats = () => apiRequest("/admin/stats");

export const fetchAllUsers = (search = "") =>
  apiRequest(`/admin/users${search ? `?search=${encodeURIComponent(search)}` : ""}`);

export const deleteUserAdmin = (id) => apiRequest(`/admin/users/${id}`, { method: "DELETE" });

export const fetchAllRecruiters = (search = "") =>
  apiRequest(`/admin/recruiters${search ? `?search=${encodeURIComponent(search)}` : ""}`);

export const deleteRecruiterAdmin = (id) => apiRequest(`/admin/recruiters/${id}`, { method: "DELETE" });

export const fetchAllJobsAdmin = () => apiRequest("/admin/jobs");

export const fetchAllApplicationsAdmin = () => apiRequest("/admin/applications");

export const updateApplicationStatusAdmin = (id, status) =>
  apiRequest(`/admin/applications/${id}/status`, { method: "PUT", body: { status } });
