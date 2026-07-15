// Centralized fetch wrapper for talking to the DevJobs backend.
// Reads the base URL from Vite env (see .env.example at project root).
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const AUTH_STORAGE_KEY = "devjobs_auth";

export const getStoredAuth = () => {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const setStoredAuth = (auth) => {
  if (auth) {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
  } else {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }
};

// Core request helper. `body` may be a plain object (JSON-encoded) or a
// FormData instance (for file uploads), in which case we let the browser
// set the multipart Content-Type header itself.
export const apiRequest = async (path, { method = "GET", body, auth = true, isForm = false } = {}) => {
  const headers = {};
  if (!isForm) headers["Content-Type"] = "application/json";

  if (auth) {
    const stored = getStoredAuth();
    if (stored?.token) headers.Authorization = `Bearer ${stored.token}`;
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  });

  let data;
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    const message = data?.message || data?.errors?.[0]?.message || "Something went wrong";
    const error = new Error(message);
    error.status = response.status;
    error.details = data;
    throw error;
  }

  return data;
};

export const getFileUrl = (relativePath) => {
  if (!relativePath) return "";
  if (relativePath.startsWith("http")) return relativePath;
  const origin = BASE_URL.replace(/\/api\/?$/, "");
  return `${origin}${relativePath}`;
};

export default apiRequest;
