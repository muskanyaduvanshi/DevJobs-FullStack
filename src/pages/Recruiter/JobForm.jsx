import React, { useState } from "react";
import * as jobsApi from "../../api/jobsApi";
import "../../styles/pages.css";

const emptyJob = {
  position: "",
  location: "",
  contract: "Full Time",
  workMode: "On Site",
  category: "",
  experience: "",
  salaryMin: "",
  salaryMax: "",
  description: "",
  requirementsContent: "",
  requirementsItems: "",
  roleContent: "",
  roleItems: "",
  skills: "",
  benefits: "",
  applicationDeadline: "",
};

const toList = (text) =>
  text
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

// Shared create/edit form used by the recruiter dashboard. Kept intentionally
// plain (no modal library) to match the app's existing lightweight UI style.
const JobForm = ({ initialJob, onSaved, onCancel }) => {
  const [form, setForm] = useState(() => {
    if (!initialJob) return emptyJob;
    return {
      position: initialJob.position || "",
      location: initialJob.location || "",
      contract: initialJob.contract || "Full Time",
      workMode: initialJob.workMode || "On Site",
      category: initialJob.category || "",
      experience: initialJob.experience || "",
      salaryMin: initialJob.salaryMin || "",
      salaryMax: initialJob.salaryMax || "",
      description: initialJob.description || "",
      requirementsContent: initialJob.requirements?.content || "",
      requirementsItems: (initialJob.requirements?.items || []).join(", "),
      roleContent: initialJob.role?.content || "",
      roleItems: (initialJob.role?.items || []).join(", "),
      skills: (initialJob.skills || []).join(", "),
      benefits: (initialJob.benefits || []).join(", "),
      applicationDeadline: initialJob.applicationDeadline
        ? new Date(initialJob.applicationDeadline).toISOString().slice(0, 10)
        : "",
    };
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const payload = {
        position: form.position,
        location: form.location,
        contract: form.contract,
        workMode: form.workMode,
        category: form.category,
        experience: form.experience,
        salaryMin: Number(form.salaryMin) || 0,
        salaryMax: Number(form.salaryMax) || 0,
        description: form.description,
        requirements: { content: form.requirementsContent, items: toList(form.requirementsItems) },
        role: { content: form.roleContent, items: toList(form.roleItems) },
        skills: toList(form.skills),
        benefits: toList(form.benefits),
        applicationDeadline: form.applicationDeadline || undefined,
      };

      const res = initialJob
        ? await jobsApi.updateJob(initialJob._id, payload)
        : await jobsApi.createJob(payload);
      onSaved(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="section-card">
      {error && <div className="form-error-banner">{error}</div>}

      <div className="form-field">
        <label>Job Title</label>
        <input name="position" required value={form.position} onChange={handleChange} />
      </div>
      <div className="form-field">
        <label>Location</label>
        <input name="location" required value={form.location} onChange={handleChange} />
      </div>
      <div style={{ display: "flex", gap: "16px" }}>
        <div className="form-field" style={{ flex: 1 }}>
          <label>Employment Type</label>
          <select name="contract" value={form.contract} onChange={handleChange}>
            <option>Full Time</option>
            <option>Part Time</option>
            <option>Contract</option>
            <option>Internship</option>
          </select>
        </div>
        <div className="form-field" style={{ flex: 1 }}>
          <label>Work Mode</label>
          <select name="workMode" value={form.workMode} onChange={handleChange}>
            <option>Remote</option>
            <option>Hybrid</option>
            <option>On Site</option>
          </select>
        </div>
      </div>
      <div style={{ display: "flex", gap: "16px" }}>
        <div className="form-field" style={{ flex: 1 }}>
          <label>Category</label>
          <input name="category" value={form.category} onChange={handleChange} placeholder="Frontend, Backend..." />
        </div>
        <div className="form-field" style={{ flex: 1 }}>
          <label>Experience Level</label>
          <input name="experience" value={form.experience} onChange={handleChange} placeholder="2-4 years" />
        </div>
      </div>
      <div style={{ display: "flex", gap: "16px" }}>
        <div className="form-field" style={{ flex: 1 }}>
          <label>Salary Min ($/yr)</label>
          <input name="salaryMin" type="number" value={form.salaryMin} onChange={handleChange} />
        </div>
        <div className="form-field" style={{ flex: 1 }}>
          <label>Salary Max ($/yr)</label>
          <input name="salaryMax" type="number" value={form.salaryMax} onChange={handleChange} />
        </div>
      </div>
      <div className="form-field">
        <label>Application Deadline</label>
        <input name="applicationDeadline" type="date" value={form.applicationDeadline} onChange={handleChange} />
      </div>
      <div className="form-field">
        <label>Description</label>
        <textarea name="description" required value={form.description} onChange={handleChange} />
      </div>
      <div className="form-field">
        <label>Requirements Summary</label>
        <textarea name="requirementsContent" value={form.requirementsContent} onChange={handleChange} />
      </div>
      <div className="form-field">
        <label>Requirements (comma separated bullet points)</label>
        <input name="requirementsItems" value={form.requirementsItems} onChange={handleChange} />
      </div>
      <div className="form-field">
        <label>Responsibilities Summary</label>
        <textarea name="roleContent" value={form.roleContent} onChange={handleChange} />
      </div>
      <div className="form-field">
        <label>Responsibilities (comma separated bullet points)</label>
        <input name="roleItems" value={form.roleItems} onChange={handleChange} />
      </div>
      <div className="form-field">
        <label>Skills (comma separated)</label>
        <input name="skills" value={form.skills} onChange={handleChange} />
      </div>
      <div className="form-field">
        <label>Benefits (comma separated)</label>
        <input name="benefits" value={form.benefits} onChange={handleChange} />
      </div>

      <div className="job-actions-row">
        <button type="submit" className="button-violet" disabled={saving} style={{ width: "auto", padding: "0 24px" }}>
          {saving ? "Saving..." : initialJob ? "Update Job" : "Post Job"}
        </button>
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default JobForm;
