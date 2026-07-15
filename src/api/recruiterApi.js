import apiRequest from "./apiClient";

export const fetchRecruiterProfile = () => apiRequest("/recruiters/profile");

export const updateRecruiterProfile = (payload) =>
  apiRequest("/recruiters/profile", { method: "PUT", body: payload });
