import React, { useEffect, useState } from "react";
import * as jobsApi from "../../api/jobsApi";
import * as applicationsApi from "../../api/applicationsApi";
import { useAuth } from "../../context/AuthContext";
import JobForm from "./JobForm";
import EmptyState from "../../components/common/EmptyState";
import "../../styles/pages.css";

const STATUS_OPTIONS = ["Applied", "Under Review", "Interview Scheduled", "Rejected", "Selected"];

const RecruiterDashboard = ({ darkTheme }) => {
  const { account } = useAuth();
  const [tab, setTab] = useState("jobs"); // jobs | applicants
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [applicantsLoading, setApplicantsLoading] = useState(false);

  const loadJobs = () => {
    setLoading(true);
    jobsApi
      .fetchMyJobs()
      .then((res) => setJobs(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(loadJobs, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this job posting?")) return;
    try {
      await jobsApi.deleteJob(id);
      setJobs((prev) => prev.filter((j) => j._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSaved = (job) => {
    setShowForm(false);
    setEditingJob(null);
    setJobs((prev) => {
      const exists = prev.some((j) => j._id === job._id);
      return exists ? prev.map((j) => (j._id === job._id ? job : j)) : [job, ...prev];
    });
  };

  const openApplicants = (jobId) => {
    setTab("applicants");
    setSelectedJobId(jobId);
    setApplicantsLoading(true);
    applicationsApi
      .fetchApplicantsForJob(jobId)
      .then((res) => setApplicants(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setApplicantsLoading(false));
  };

  const handleStatusChange = async (applicationId, status) => {
    try {
      await applicationsApi.updateApplicationStatus(applicationId, status);
      setApplicants((prev) => prev.map((a) => (a._id === applicationId ? { ...a, status } : a)));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="content-page">
      <h1 className="page-heading">Recruiter Dashboard</h1>
      <p className="profile-meta" style={{ marginBottom: "24px" }}>
        {account?.companyName}
      </p>

      {error && <div className="form-error-banner">{error}</div>}

      <div className="tabs-row">
        <button className={`tab-btn ${tab === "jobs" ? "active" : ""}`} onClick={() => setTab("jobs")}>
          My Jobs
        </button>
        <button className={`tab-btn ${tab === "applicants" ? "active" : ""}`} onClick={() => setTab("applicants")}>
          Applicants
        </button>
      </div>

      {tab === "jobs" && (
        <>
          {!showForm ? (
            <button
              className="button-violet"
              style={{ width: "auto", padding: "0 24px", marginBottom: "20px" }}
              onClick={() => {
                setEditingJob(null);
                setShowForm(true);
              }}>
              + Post New Job
            </button>
          ) : (
            <JobForm
              initialJob={editingJob}
              onSaved={handleSaved}
              onCancel={() => {
                setShowForm(false);
                setEditingJob(null);
              }}
            />
          )}

          {loading ? (
            <p className="profile-meta">Loading your jobs...</p>
          ) : jobs.length === 0 ? (
            <EmptyState darkTheme={darkTheme} title="No Jobs Posted Yet" subtitle="Post your first job to start receiving applicants." />
          ) : (
            jobs.map((job) => (
              <div className="list-item-card" key={job._id}>
                <div className="list-item-main">
                  <div className="list-item-title">{job.position}</div>
                  <div className="list-item-sub">
                    {job.location} · {job.contract} · {job.workMode}
                  </div>
                </div>
                <div className="job-actions-row">
                  <button className="btn-secondary" onClick={() => openApplicants(job._id)}>
                    View Applicants
                  </button>
                  <button
                    className="btn-secondary"
                    onClick={() => {
                      setEditingJob(job);
                      setShowForm(true);
                    }}>
                    Edit
                  </button>
                  <button className="btn-danger" onClick={() => handleDelete(job._id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </>
      )}

      {tab === "applicants" && (
        <>
          <div className="toolbar">
            <select value={selectedJobId || ""} onChange={(e) => openApplicants(e.target.value)}>
              <option value="" disabled>
                Select a job to view applicants
              </option>
              {jobs.map((job) => (
                <option key={job._id} value={job._id}>
                  {job.position}
                </option>
              ))}
            </select>
          </div>

          {!selectedJobId ? (
            <EmptyState darkTheme={darkTheme} title="Select a job" subtitle="Choose a job above to see who applied." />
          ) : applicantsLoading ? (
            <p className="profile-meta">Loading applicants...</p>
          ) : applicants.length === 0 ? (
            <EmptyState darkTheme={darkTheme} title="No Applicants Yet" subtitle="Check back later." />
          ) : (
            applicants.map((app) => (
              <div className="list-item-card" key={app._id}>
                <div className="list-item-main">
                  <div className="list-item-title">{app.userId?.name}</div>
                  <div className="list-item-sub">{app.userId?.email}</div>
                  <div className="list-item-sub">Applied {new Date(app.appliedDate).toLocaleDateString()}</div>
                </div>
                <select value={app.status} onChange={(e) => handleStatusChange(app._id, e.target.value)}>
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            ))
          )}
        </>
      )}
    </div>
  );
};

export default RecruiterDashboard;
