import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useAuth } from "./AuthContext";
import * as savedJobsApi from "../api/savedJobsApi";

const SavedJobsContext = createContext(null);

// Tracks which job ids the current job-seeker has saved, so the heart icon
// on cards / the details page can render correctly without an API call per
// card. Only relevant for role === "user"; stays empty otherwise.
export const SavedJobsProvider = ({ children }) => {
  const { isAuthenticated, role } = useAuth();
  const [savedIds, setSavedIds] = useState(new Set());

  const refresh = useCallback(() => {
    if (!isAuthenticated || role !== "user") {
      setSavedIds(new Set());
      return;
    }
    savedJobsApi
      .fetchSavedJobs()
      .then((res) => {
        const ids = new Set(res.data.filter((s) => s.jobId).map((s) => s.jobId._id));
        setSavedIds(ids);
      })
      .catch(() => {});
  }, [isAuthenticated, role]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const toggleSave = async (jobId) => {
    if (!isAuthenticated || role !== "user") return { requiresLogin: true };
    const isSaved = savedIds.has(jobId);
    // optimistic update
    setSavedIds((prev) => {
      const next = new Set(prev);
      isSaved ? next.delete(jobId) : next.add(jobId);
      return next;
    });
    try {
      if (isSaved) {
        await savedJobsApi.unsaveJob(jobId);
      } else {
        await savedJobsApi.saveJob(jobId);
      }
    } catch {
      refresh(); // revert on failure
    }
    return { requiresLogin: false };
  };

  return (
    <SavedJobsContext.Provider value={{ savedIds, toggleSave, isSaved: (id) => savedIds.has(id) }}>
      {children}
    </SavedJobsContext.Provider>
  );
};

export const useSavedJobs = () => {
  const ctx = useContext(SavedJobsContext);
  if (!ctx) throw new Error("useSavedJobs must be used within a SavedJobsProvider");
  return ctx;
};

export default SavedJobsContext;
