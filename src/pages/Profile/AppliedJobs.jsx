import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import * as applicationsApi from "../../api/applicationsApi";
import { getFileUrl } from "../../api/apiClient";
import EmptyState from "../../components/common/EmptyState";
import "../../styles/pages.css";

const STATUS_OPTIONS = ["All", "Applied", "Under Review", "Interview Scheduled", "Rejected", "Selected"];

const AppliedJobs = ({ darkTheme }) => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    applicationsApi
      .fetchMyApplications()
      .then((res) => setApplications(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return applications.filter((app) => {
      const job = app.jobId;
      if (!job) return false;
      const matchesSearch =
        !search.trim() ||
        job.position?.toLowerCase().includes(search.toLowerCase()) ||
        job.company?.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "All" || app.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [applications, search, statusFilter]);

  return (
    <div className="content-page">
      <h1 className="page-heading">Applied Jobs</h1>

      {error && <div className="form-error-banner">{error}</div>}

      <div className="toolbar">
        <input
          type="text"
          placeholder="Search by job title or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="profile-meta">Loading applications...</p>
      ) : filtered.length === 0 ? (
        <EmptyState
          darkTheme={darkTheme}
          title="No Applications Found"
          subtitle="Jobs you apply to will show up here with their status."
        />
      ) : (
        filtered.map((app) => {
          const job = app.jobId;
          return (
            <div className="list-item-card" key={app._id}>
              <img
                className="list-item-logo"
                src={job.logo?.startsWith("/uploads") ? getFileUrl(job.logo) : job.logo}
                alt={job.company}
                style={{ background: job.logoBackground }}
              />
              <div className="list-item-main">
                <Link to={`/positions/${job._id}`} className="list-item-title" style={{ textDecoration: "none" }}>
                  {job.position}
                </Link>
                <div className="list-item-sub">
                  {job.company} · {job.location}
                </div>
                <div className="list-item-sub">Applied on {new Date(app.appliedDate).toLocaleDateString()}</div>
              </div>
              <span className={`status-pill status-${app.status.replace(/\s/g, "-")}`}>{app.status}</span>
            </div>
          );
        })
      )}
    </div>
  );
};

export default AppliedJobs;
