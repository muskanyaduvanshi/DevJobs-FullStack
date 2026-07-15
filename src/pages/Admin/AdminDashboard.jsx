import React, { useEffect, useState } from "react";
import * as adminApi from "../../api/adminApi";
import EmptyState from "../../components/common/EmptyState";
import "../../styles/pages.css";

const STATUS_OPTIONS = ["Applied", "Under Review", "Interview Scheduled", "Rejected", "Selected"];
const TABS = ["overview", "users", "recruiters", "jobs", "applications"];

const AdminDashboard = ({ darkTheme }) => {
  const [tab, setTab] = useState("overview");
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [recruiters, setRecruiters] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [userSearch, setUserSearch] = useState("");
  const [recruiterSearch, setRecruiterSearch] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    adminApi.fetchAdminStats().then((res) => setStats(res.data)).catch((e) => setError(e.message));
  }, []);

  useEffect(() => {
    setError("");
    if (tab === "users") {
      setLoading(true);
      adminApi.fetchAllUsers(userSearch).then((res) => setUsers(res.data)).catch((e) => setError(e.message)).finally(() => setLoading(false));
    }
    if (tab === "recruiters") {
      setLoading(true);
      adminApi.fetchAllRecruiters(recruiterSearch).then((res) => setRecruiters(res.data)).catch((e) => setError(e.message)).finally(() => setLoading(false));
    }
    if (tab === "jobs") {
      setLoading(true);
      adminApi.fetchAllJobsAdmin().then((res) => setJobs(res.data)).catch((e) => setError(e.message)).finally(() => setLoading(false));
    }
    if (tab === "applications") {
      setLoading(true);
      adminApi.fetchAllApplicationsAdmin().then((res) => setApplications(res.data)).catch((e) => setError(e.message)).finally(() => setLoading(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const handleUserSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    adminApi.fetchAllUsers(userSearch).then((res) => setUsers(res.data)).finally(() => setLoading(false));
  };

  const handleRecruiterSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    adminApi.fetchAllRecruiters(recruiterSearch).then((res) => setRecruiters(res.data)).finally(() => setLoading(false));
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Delete this user account?")) return;
    await adminApi.deleteUserAdmin(id);
    setUsers((prev) => prev.filter((u) => u._id !== id));
  };

  const handleDeleteRecruiter = async (id) => {
    if (!window.confirm("Delete this recruiter account?")) return;
    await adminApi.deleteRecruiterAdmin(id);
    setRecruiters((prev) => prev.filter((r) => r._id !== id));
  };

  const handleStatusChange = async (id, status) => {
    await adminApi.updateApplicationStatusAdmin(id, status);
    setApplications((prev) => prev.map((a) => (a._id === id ? { ...a, status } : a)));
  };

  return (
    <div className="content-page">
      <h1 className="page-heading">Admin Dashboard</h1>

      {error && <div className="form-error-banner">{error}</div>}

      <div className="tabs-row">
        {TABS.map((t) => (
          <button key={t} className={`tab-btn ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {tab === "overview" && stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{stats.users}</div>
            <div className="stat-label">Total Users</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.recruiters}</div>
            <div className="stat-label">Total Recruiters</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.jobs}</div>
            <div className="stat-label">Total Jobs</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.applications}</div>
            <div className="stat-label">Total Applications</div>
          </div>
        </div>
      )}

      {tab === "users" && (
        <>
          <form className="toolbar" onSubmit={handleUserSearch}>
            <input type="text" placeholder="Search users by name/email..." value={userSearch} onChange={(e) => setUserSearch(e.target.value)} />
            <button type="submit" className="btn-secondary">Search</button>
          </form>
          {loading ? (
            <p className="profile-meta">Loading users...</p>
          ) : users.length === 0 ? (
            <EmptyState darkTheme={darkTheme} title="No Users Found" />
          ) : (
            <table className="data-table">
              <thead>
                <tr><th>Name</th><th>Email</th><th>Joined</th><th></th></tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td><button className="btn-danger" onClick={() => handleDeleteUser(u._id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}

      {tab === "recruiters" && (
        <>
          <form className="toolbar" onSubmit={handleRecruiterSearch}>
            <input type="text" placeholder="Search recruiters by name/company..." value={recruiterSearch} onChange={(e) => setRecruiterSearch(e.target.value)} />
            <button type="submit" className="btn-secondary">Search</button>
          </form>
          {loading ? (
            <p className="profile-meta">Loading recruiters...</p>
          ) : recruiters.length === 0 ? (
            <EmptyState darkTheme={darkTheme} title="No Recruiters Found" />
          ) : (
            <table className="data-table">
              <thead>
                <tr><th>Name</th><th>Company</th><th>Email</th><th></th></tr>
              </thead>
              <tbody>
                {recruiters.map((r) => (
                  <tr key={r._id}>
                    <td>{r.name}</td>
                    <td>{r.companyName}</td>
                    <td>{r.email}</td>
                    <td><button className="btn-danger" onClick={() => handleDeleteRecruiter(r._id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}

      {tab === "jobs" && (
        loading ? (
          <p className="profile-meta">Loading jobs...</p>
        ) : jobs.length === 0 ? (
          <EmptyState darkTheme={darkTheme} title="No Jobs Found" />
        ) : (
          <table className="data-table">
            <thead>
              <tr><th>Position</th><th>Company</th><th>Location</th><th>Posted</th></tr>
            </thead>
            <tbody>
              {jobs.map((j) => (
                <tr key={j._id}>
                  <td>{j.position}</td>
                  <td>{j.company}</td>
                  <td>{j.location}</td>
                  <td>{new Date(j.postedAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )
      )}

      {tab === "applications" && (
        loading ? (
          <p className="profile-meta">Loading applications...</p>
        ) : applications.length === 0 ? (
          <EmptyState darkTheme={darkTheme} title="No Applications Found" />
        ) : (
          <table className="data-table">
            <thead>
              <tr><th>Applicant</th><th>Job</th><th>Applied</th><th>Status</th></tr>
            </thead>
            <tbody>
              {applications.map((a) => (
                <tr key={a._id}>
                  <td>{a.userId?.name}</td>
                  <td>{a.jobId?.position}</td>
                  <td>{new Date(a.appliedDate).toLocaleDateString()}</td>
                  <td>
                    <select value={a.status} onChange={(e) => handleStatusChange(a._id, e.target.value)}>
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )
      )}
    </div>
  );
};

export default AdminDashboard;
