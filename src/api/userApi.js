import apiRequest from "./apiClient";

export const fetchProfile = () => apiRequest("/users/profile");

export const updateProfile = (payload) => apiRequest("/users/profile", { method: "PUT", body: payload });

export const uploadProfilePicture = (file) => {
  const formData = new FormData();
  formData.append("profilePicture", file);
  return apiRequest("/users/profile-picture", { method: "POST", body: formData, isForm: true });
};

export const uploadResume = (file) => {
  const formData = new FormData();
  formData.append("resume", file);
  return apiRequest("/users/resume", { method: "POST", body: formData, isForm: true });
};

export const deleteResume = () => apiRequest("/users/resume", { method: "DELETE" });
