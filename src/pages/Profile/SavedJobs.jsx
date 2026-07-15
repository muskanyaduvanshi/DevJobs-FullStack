import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import * as savedJobsApi from "../../api/savedJobsApi";
import { getFileUrl } from "../../api/apiClient";
import EmptyState from "../../components/common/EmptyState";
import "../../styles/pages.css";

const SavedJobs = ({ darkTheme }) => {
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    savedJobsApi
      .fetchSavedJobs()
      .then((res) => setSavedJobs(res.data.filter((s) => s.jobId)))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleRemove = async (jobId) => {
    try {
      await savedJobsApi.unsaveJob(jobId);
      setSavedJobs((prev) => prev.filter((s) => s.jobId._id !== jobId));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="content-page">
      <h1 className="page-heading">Saved Jobs</h1>

      {error && <div className="form-error-banner">{error}</div>}

      {loading ? (
        <p className="profile-meta">Loading saved jobs...</p>
      ) : savedJobs.length === 0 ? (
        <EmptyState
          darkTheme={darkTheme}
          title="No Saved Jobs"
          subtitle="Tap the heart icon on any job to save it for later."
        />
      ) : (
        savedJobs.map((saved) => {
          const job = saved.jobId;
          return (
            <div className="list-item-card" key={saved._id}>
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
              </div>
              <button className="btn-danger" onClick={() => handleRemove(job._id)}>
                Remove
              </button>
            </div>
          );
        })
      )}
    </div>
  );
};

export default SavedJobs;
