import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getFileUrl } from "../api/apiClient";
import "./AuthBar.css";

// Sits above the existing pixel-perfect header (see AuthBar.css) and
// surfaces auth-aware navigation: profile/applied/saved for job seekers,
// dashboard links for recruiters/admins, and login/register when signed out.
const AuthBar = () => {
  const { isAuthenticated, role, account, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!isAuthenticated) {
    return (
      <div className="auth-bar">
        <Link to="/login">Login</Link>
        <span className="auth-bar-divider">|</span>
        <Link to="/register">Sign Up</Link>
        <span className="auth-bar-divider">|</span>
        <Link to="/recruiter/login">For Recruiters</Link>
        <span className="auth-bar-divider">|</span>
        <Link to="/admin/login">Admin</Link>
      </div>
    );
  }

  if (role === "recruiter") {
    return (
      <div className="auth-bar">
        <span>{account?.companyName}</span>
        <span className="auth-bar-divider">|</span>
        <Link to="/recruiter/dashboard">Dashboard</Link>
        <span className="auth-bar-divider">|</span>
        <button onClick={handleLogout}>Logout</button>
      </div>
    );
  }

  if (role === "admin") {
    return (
      <div className="auth-bar">
        <Link to="/admin/dashboard">Admin Dashboard</Link>
        <span className="auth-bar-divider">|</span>
        <button onClick={handleLogout}>Logout</button>
      </div>
    );
  }

  // role === "user"
  return (
    <div className="auth-bar">
      <Link to="/profile/applied-jobs">Applied Jobs</Link>
      <span className="auth-bar-divider">|</span>
      <Link to="/profile/saved-jobs">Saved Jobs</Link>
      <span className="auth-bar-divider">|</span>
      <Link to="/profile">
        {account?.profilePicture && (
          <img className="auth-bar-avatar" src={getFileUrl(account.profilePicture)} alt={account.name} />
        )}
        {account?.name}
      </Link>
      <span className="auth-bar-divider">|</span>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default AuthBar;
