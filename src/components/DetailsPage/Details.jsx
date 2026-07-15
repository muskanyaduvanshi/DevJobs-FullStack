import React, { useRef, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import * as jobsApi from "../../api/jobsApi";
import * as applicationsApi from "../../api/applicationsApi";
import { useAuth } from "../../context/AuthContext";
import { useSavedJobs } from "../../context/SavedJobsContext";
import { getFileUrl } from "../../api/apiClient";
import { formatRelativeTime, formatSalaryRange } from "../../utils/formatDate";
import "../../styles/pages.css";

const resolveLogo = (logo) => (logo?.startsWith("/uploads") ? getFileUrl(logo) : logo);

// NOTE ON LAYOUT: everything inside <header>/<main>/<footer> below is kept
// byte-for-byte structurally identical to the original Details page (same
// classNames, same nesting, same element order). That markup is driven by
// fixed pixel offsets in index.css/Navbar.css/tablet-header.css/
// mobile-header.css that were hand-tuned for this exact shape - adding or
// removing anything inside that subtree throws the whole absolute-position
// system off and causes the overlap bugs seen before. All *new* content
// (save button, salary/experience/skills/benefits/company info) is
// rendered as a separate block AFTER that original subtree instead, in
// normal document flow, so it can never collide with it.
const Details = ({ darkTheme }) => {
  const deviceSize = useRef(window.innerWidth);
  const { positionId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, role } = useAuth();
  const { isSaved, toggleSave } = useSavedJobs();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [applied, setApplied] = useState(false);
  const [applying, setApplying] = useState(false);
  const [savingJob, setSavingJob] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError("");
    jobsApi
      .fetchJobById(positionId)
      .then((res) => setJob(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [positionId]);

  useEffect(() => {
    if (isAuthenticated && role === "user") {
      applicationsApi
        .fetchApplicationStatus(positionId)
        .then((res) => setApplied(res.applied))
        .catch(() => {});
    }
  }, [isAuthenticated, role, positionId]);

  const handleApply = async () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: { pathname: `/positions/${positionId}` } } });
      return;
    }
    if (role !== "user") return;
    setApplying(true);
    try {
      await applicationsApi.applyToJob(positionId);
      setApplied(true);
    } catch (err) {
      alert(err.message);
    } finally {
      setApplying(false);
    }
  };

  const handleSave = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    setSavingJob(true);
    await toggleSave(positionId);
    setSavingJob(false);
  };

  if (loading) {
    return (
      <div className="no-data-msg">
        <h1 style={{ color: darkTheme ? "var(--white)" : "var(--midnight)" }}>Loading job...</h1>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="no-data-msg">
        <h1 style={{ color: darkTheme ? "var(--white)" : "var(--midnight)" }}>
          {error || "Job not found"}
        </h1>
      </div>
    );
  }

  const {
    logo,
    logoBackground,
    position,
    postedAt,
    contract,
    company,
    location,
    website,
    description,
    requirements,
    role: jobRole,
    workMode,
    experience,
    salaryMin,
    salaryMax,
    skills,
    benefits,
    applicationDeadline,
    company_info,
  } = job;
  const { content: reqContents, items: reqItems } = requirements || { content: "", items: [] };
  const { content: rolesContents, items: rolesItems } = jobRole || { content: "", items: [] };

  const ApplyButton = () =>
    role === "recruiter" || role === "admin" ? null : (
      <button
        className="button-violet btn-applyNow"
        disabled={applied || applying}
        onClick={handleApply}
        style={applied ? { opacity: 0.7, cursor: "not-allowed" } : {}}>
        {applied ? "Applied ✓" : applying ? "Applying..." : "Apply Now"}
      </button>
    );

  return (
    <>
      {/* ================= ORIGINAL, UNMODIFIED LAYOUT ================= */}
      <div>
        <header>
          <div
            className="details-header-bar"
            style={{
              background: darkTheme ? "var(--very-dark-blue)" : "",
            }}>
            <div
              className="details-company-logo"
              style={{ background: logoBackground }}>
              <img src={resolveLogo(logo)} alt="" />
            </div>
            <div className="details-companyNameSite-container">
              <p
                className="details-company-name"
                style={{
                  color: darkTheme ? "var(--white)" : "",
                }}>
                {company}
              </p>
              <p className="details-company-site">{website}</p>
            </div>
            <div className="details-companyLink-btn-container">
              {website ? (
                <a href={website} target="_blank" rel="noreferrer">
                  <button
                    className={`${darkTheme ? "dark-button" : "button-light-grey"}`}
                    style={
                      darkTheme && deviceSize.current < 767
                        ? {
                            background: "#1f273f",
                            color: "var(--violet)",
                            border: "1px solid #1f273f",
                          }
                        : {}
                    }>
                    Company Site
                  </button>
                </a>
              ) : null}
            </div>
          </div>
        </header>
        <main
          className="details-position-info-container"
          style={{
            background: darkTheme ? "var(--very-dark-blue)" : "",
          }}>
          <div className="details-main-info-container">
            <div className="details-position-about">
              <div>
                <ul className="details-time-contract-container">
                  <li className="posted-at details-posted-at">{formatRelativeTime(postedAt)}</li>
                  <li className="dot"></li>
                  <li className="contract details-contract">{contract}</li>
                </ul>
                <h3
                  className="details-position"
                  style={{
                    color: darkTheme ? "var(--white)" : "",
                  }}>
                  {position}
                </h3>
                <h2 className="location details-location">{location}</h2>
              </div>
              <div className="main-apply-now-btn-container">
                <ApplyButton />
              </div>
            </div>
            <div className="details-position-description details-description">
              {description}
            </div>
            <div className="position-requirements-container">
              <div className="requirements-description-container">
                <h3
                  className="requirements-heading details-h3"
                  style={{
                    color: darkTheme ? "var(--white)" : "",
                  }}>
                  Requirements
                </h3>
                <div className="requirements-description details-description">
                  {reqContents}
                </div>
              </div>
              <ul className="requirements-list list-container">
                {reqItems.map((item, index) => {
                  return <li key={index}>{item}</li>;
                })}
              </ul>
            </div>
            <div className="position-roles-container">
              <div className="roles-description-container">
                <h3
                  className="roles-heading details-h3"
                  style={{
                    color: darkTheme ? "var(--white)" : "",
                  }}>
                  What you will do
                </h3>
                <div className="roles-description details-description">
                  {rolesContents}
                </div>
              </div>
              <ol className="roles-list list-container">
                {rolesItems.map((item, index) => {
                  return <li key={index}>{item}</li>;
                })}
              </ol>
            </div>
          </div>
        </main>
        <footer
          className="details-footer"
          style={{
            background: darkTheme ? "var(--very-dark-blue)" : "",
          }}>
          <div className="details-footer-position">
            <p
              className="position-typo"
              style={{
                marginBottom: "7px",
                color: darkTheme ? "var(--white)" : "",
              }}>
              {position}
            </p>
            <p className="posted-at">{company}</p>
          </div>
          <div className="details-footer-apply-btn-container">
            <ApplyButton />
          </div>
        </footer>
      </div>

      {/* ================= NEW CONTENT (own, separate flow) ================= */}
      <div className="details-extra-wrapper">
        <div className="section-card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
          <h3 className="details-h3" style={{ color: darkTheme ? "var(--white)" : "var(--midnight)", margin: 0 }}>
            Job Overview
          </h3>
          <button
            type="button"
            className="btn-secondary"
            onClick={handleSave}
            disabled={savingJob}
            style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
            <span style={{ fontSize: "16px" }}>{isSaved(positionId) ? "❤️" : "🤍"}</span>
            {isSaved(positionId) ? "Saved" : "Save Job"}
          </button>
        </div>

        <div className="section-card details-extra-grid">
          <div className="details-extra-item">
            <div className="label">Salary</div>
            <div className="value">{formatSalaryRange(salaryMin, salaryMax)}</div>
          </div>
          <div className="details-extra-item">
            <div className="label">Experience</div>
            <div className="value">{experience || "Not specified"}</div>
          </div>
          <div className="details-extra-item">
            <div className="label">Employment Type</div>
            <div className="value">{contract}</div>
          </div>
          <div className="details-extra-item">
            <div className="label">Work Mode</div>
            <div className="value">{workMode || "Not specified"}</div>
          </div>
          {applicationDeadline && (
            <div className="details-extra-item">
              <div className="label">Application Deadline</div>
              <div className="value">{new Date(applicationDeadline).toLocaleDateString()}</div>
            </div>
          )}
        </div>

        {skills?.length > 0 && (
          <div className="section-card">
            <h3 className="details-h3" style={{ color: darkTheme ? "var(--white)" : "var(--midnight)", marginBottom: "12px" }}>
              Skills
            </h3>
            <div className="chip-list">
              {skills.map((s) => (
                <span className="chip" key={s}>{s}</span>
              ))}
            </div>
          </div>
        )}

        {benefits?.length > 0 && (
          <div className="section-card">
            <h3 className="details-h3" style={{ color: darkTheme ? "var(--white)" : "var(--midnight)", marginBottom: "12px" }}>
              Benefits
            </h3>
            <div className="chip-list">
              {benefits.map((b) => (
                <span className="chip" key={b}>{b}</span>
              ))}
            </div>
          </div>
        )}

        {company_info && (company_info.description || company_info.industry) && (
          <div className="section-card">
            <h3 className="details-h3" style={{ color: darkTheme ? "var(--white)" : "var(--midnight)", marginBottom: "12px" }}>
              About {company}
            </h3>
            {company_info.description && (
              <p className="profile-meta" style={{ marginBottom: "16px" }}>{company_info.description}</p>
            )}
            <div className="details-extra-grid">
              {company_info.industry && (
                <div className="details-extra-item">
                  <div className="label">Industry</div>
                  <div className="value">{company_info.industry}</div>
                </div>
              )}
              {company_info.headquarters && (
                <div className="details-extra-item">
                  <div className="label">Headquarters</div>
                  <div className="value">{company_info.headquarters}</div>
                </div>
              )}
              {company_info.employeeCount && (
                <div className="details-extra-item">
                  <div className="label">Employees</div>
                  <div className="value">{company_info.employeeCount}</div>
                </div>
              )}
              {company_info.companySize && (
                <div className="details-extra-item">
                  <div className="label">Company Size</div>
                  <div className="value">{company_info.companySize}</div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Details;
