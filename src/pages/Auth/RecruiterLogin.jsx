import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../styles/pages.css";

const RecruiterLogin = ({ darkTheme }) => {
  const { recruiterLogin } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await recruiterLogin(form.email, form.password);
      navigate("/recruiter/dashboard", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrap">
      <div className="auth-card">
        <h1 className="auth-title" style={{ color: darkTheme ? "var(--white)" : "" }}>
          Recruiter Login
        </h1>
        <p className="auth-subtitle">Post jobs and manage your applicants.</p>

        {error && <div className="form-error-banner">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="email">Work Email</label>
            <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} />
          </div>
          <div className="form-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={form.password}
              onChange={handleChange}
            />
          </div>
          <button type="submit" className="button-violet btn-full" disabled={loading}>
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        <p className="auth-switch">
          New recruiter? <Link to="/recruiter/register">Create a company account</Link>
        </p>
        <div className="auth-role-links">
          <Link to="/login">Job Seeker Login</Link>
        </div>
      </div>
    </div>
  );
};

export default RecruiterLogin;
