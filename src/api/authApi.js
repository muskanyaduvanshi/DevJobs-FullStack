import apiRequest from "./apiClient";

export const registerUser = (payload) =>
  apiRequest("/auth/register", { method: "POST", body: payload, auth: false });

export const loginUser = (payload) =>
  apiRequest("/auth/login", { method: "POST", body: payload, auth: false });

export const registerRecruiter = (payload) =>
  apiRequest("/auth/recruiter/register", { method: "POST", body: payload, auth: false });

export const loginRecruiter = (payload) =>
  apiRequest("/auth/recruiter/login", { method: "POST", body: payload, auth: false });

export const loginAdmin = (payload) =>
  apiRequest("/auth/admin/login", { method: "POST", body: payload, auth: false });

export const fetchMe = () => apiRequest("/auth/me", { method: "GET" });
