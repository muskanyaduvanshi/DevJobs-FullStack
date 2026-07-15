import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getFileUrl } from "../../api/apiClient";
import * as userApi from "../../api/userApi";
import "../../styles/pages.css";

const listToText = (arr) => (Array.isArray(arr) ? arr.join(", ") : "");
const textToList = (text) =>
  text
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

const Profile = ({ darkTheme }) => {
  const { account, updateAccount } = useAuth();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState({
    name: account?.name || "",
    location: account?.location || "",
    about: account?.about || "",
    skills: listToText(account?.skills),
    education: listToText(account?.education),
    experience: listToText(account?.experience),
  });

  if (!account) return null;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const payload = {
        name: form.name,
        location: form.location,
        about: form.about,
        skills: textToList(form.skills),
        education: textToList(form.education),
        experience: textToList(form.experience),
      };
      const res = await userApi.updateProfile(payload);
      updateAccount(res.user);
      setSuccess("Profile updated successfully.");
      setEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handlePictureChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setError("");
    try {
      const res = await userApi.uploadProfilePicture(file);
      updateAccount(res.user);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleResumeChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.type !== "application/pdf") {
      setError("Resume must be a PDF file.");
      return;
    }
    setError("");
    try {
      const res = await userApi.uploadResume(file);
      updateAccount(res.user);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleResumeDelete = async () => {
    setError("");
    try {
      const res = await userApi.deleteResume();
      updateAccount(res.user);
    } catch (err) {
      setError(err.message);
    }
  };

  const joinedDate = account.createdAt
    ? new Date(account.createdAt).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <div className="content-page">
      <h1 className="page-heading">My Profile</h1>

      {error && <div className="form-error-banner">{error}</div>}
      {success && <div className="form-success-banner">{success}</div>}

      <div className="section-card">
        <div className="profile-header">
          <img
            className="profile-avatar"
            src={account.profilePicture ? getFileUrl(account.profilePicture) : "https://api.dicebear.com/7.x/initials/svg?seed=" + encodeURIComponent(account.name)}
            alt={account.name}
          />
          <div style={{ flex: 1 }}>
            <div className="profile-name">{account.name}</div>
            <div className="profile-meta">{account.email}</div>
            {joinedDate && <div className="profile-meta">Joined {joinedDate}</div>}
            <label className="btn-secondary" style={{ display: "inline-block", marginTop: "10px", cursor: "pointer" }}>
              Change Photo
              <input type="file" accept="image/*" onChange={handlePictureChange} style={{ display: "none" }} />
            </label>
          </div>
        </div>
      </div>

      <div className="section-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <h2 style={{ color: darkTheme ? "var(--white)" : "var(--midnight)" }}>Details</h2>
          {!editing && (
            <button className="btn-secondary" onClick={() => setEditing(true)}>
              Edit Profile
            </button>
          )}
        </div>

        {!editing ? (
          <>
            <p className="profile-meta" style={{ marginBottom: "10px" }}>
              <strong style={{ color: darkTheme ? "var(--white)" : "var(--midnight)" }}>Location: </strong>
              {account.location || "Not specified"}
            </p>
            <p className="profile-meta" style={{ marginBottom: "10px" }}>
              <strong style={{ color: darkTheme ? "var(--white)" : "var(--midnight)" }}>About: </strong>
              {account.about || "No bio yet."}
            </p>
            <div>
              <strong style={{ color: darkTheme ? "var(--white)" : "var(--midnight)" }}>Skills</strong>
              <div className="chip-list">
                {account.skills?.length ? (
                  account.skills.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))
                ) : (
                  <span className="profile-meta">No skills added yet.</span>
                )}
              </div>
            </div>
            <div style={{ marginTop: "16px" }}>
              <strong style={{ color: darkTheme ? "var(--white)" : "var(--midnight)" }}>Education</strong>
              <div className="chip-list">
                {account.education?.length ? (
                  account.education.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))
                ) : (
                  <span className="profile-meta">No education added yet.</span>
                )}
              </div>
            </div>
            <div style={{ marginTop: "16px" }}>
              <strong style={{ color: darkTheme ? "var(--white)" : "var(--midnight)" }}>Experience</strong>
              <div className="chip-list">
                {account.experience?.length ? (
                  account.experience.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))
                ) : (
                  <span className="profile-meta">No experience added yet.</span>
                )}
              </div>
            </div>
          </>
        ) : (
          <form onSubmit={handleSave}>
            <div className="form-field">
              <label>Full Name</label>
              <input name="name" value={form.name} onChange={handleChange} />
            </div>
            <div className="form-field">
              <label>Location</label>
              <input name="location" value={form.location} onChange={handleChange} placeholder="City, Country" />
            </div>
            <div className="form-field">
              <label>About Me</label>
              <textarea name="about" value={form.about} onChange={handleChange} />
            </div>
            <div className="form-field">
              <label>Skills (comma separated)</label>
              <input name="skills" value={form.skills} onChange={handleChange} placeholder="React, Node.js, MongoDB" />
            </div>
            <div className="form-field">
              <label>Education (comma separated)</label>
              <input name="education" value={form.education} onChange={handleChange} placeholder="B.Sc Computer Science - XYZ University" />
            </div>
            <div className="form-field">
              <label>Experience (comma separated)</label>
              <input name="experience" value={form.experience} onChange={handleChange} placeholder="Frontend Intern at ABC Corp" />
            </div>
            <div className="job-actions-row">
              <button type="submit" className="button-violet" disabled={saving} style={{ width: "auto", padding: "0 24px" }}>
                {saving ? "Saving..." : "Save Changes"}
              </button>
              <button type="button" className="btn-secondary" onClick={() => setEditing(false)}>
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      <div className="section-card">
        <h2 style={{ color: darkTheme ? "var(--white)" : "var(--midnight)", marginBottom: "12px" }}>Resume</h2>
        {account.resume?.fileName ? (
          <div className="file-row">
            <span className="file-name-pill">{account.resume.fileName}</span>
            <a href={getFileUrl(account.resume.filePath)} target="_blank" rel="noreferrer" className="btn-secondary">
              View
            </a>
            <label className="btn-secondary" style={{ cursor: "pointer" }}>
              Replace
              <input type="file" accept="application/pdf" onChange={handleResumeChange} style={{ display: "none" }} />
            </label>
            <button className="btn-danger" onClick={handleResumeDelete}>
              Delete
            </button>
          </div>
        ) : (
          <label className="button-violet" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "auto", padding: "0 20px", cursor: "pointer" }}>
            Upload Resume (PDF)
            <input type="file" accept="application/pdf" onChange={handleResumeChange} style={{ display: "none" }} />
          </label>
        )}
      </div>
    </div>
  );
};

export default Profile;
