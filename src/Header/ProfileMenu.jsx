import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getFileUrl } from "../api/apiClient";
import "./ProfileMenu.css";

// Auth/profile control rendered inside `.navbar-right-controls` (a flex
// child of the navbar itself - see Navbar-banner.jsx), so it scrolls and
// moves together with the navbar instead of floating independently.
// Reacts instantly to AuthContext changes - no refresh needed, since it's
// just a normal component consuming context via useAuth().
const ProfileMenu = () => {
  const { isAuthenticated, role, account, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    setOpen(false);
    logout();
    navigate("/");
  };

  const goTo = (path) => {
    setOpen(false);
    navigate(path);
  };

  if (!isAuthenticated) {
    return (
      <div className="profile-menu-root" ref={menuRef}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <button className="profile-menu-guest-btn" onClick={() => navigate("/login")}>
            Log In
          </button>
          <button
            className="profile-menu-guest-btn"
            style={{ background: "var(--white)", color: "var(--violet)", padding: "10px 12px" }}
            onClick={() => setOpen((o) => !o)}
            title="More options">
            {open ? "▲" : "▼"}
          </button>
        </div>
        {open && (
          <div className="profile-menu-dropdown">
            <Link className="profile-menu-item" to="/register" onClick={() => setOpen(false)}>
              Sign Up
            </Link>
            <Link className="profile-menu-item" to="/recruiter/login" onClick={() => setOpen(false)}>
              Recruiter Login
            </Link>
            <Link className="profile-menu-item" to="/recruiter/register" onClick={() => setOpen(false)}>
              Recruiter Sign Up
            </Link>
            <Link className="profile-menu-item" to="/admin/login" onClick={() => setOpen(false)}>
              Admin Login
            </Link>
          </div>
        )}
      </div>
    );
  }

  const initials = (account?.name || account?.companyName || "?")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="profile-menu-root" ref={menuRef}>
      <button className="profile-menu-trigger" onClick={() => setOpen((o) => !o)}>
        {role === "user" && account?.profilePicture ? (
          <img className="profile-menu-avatar" src={getFileUrl(account.profilePicture)} alt={account.name} />
        ) : (
          <span className="profile-menu-avatar">{initials}</span>
        )}
        <span className="profile-menu-name">
          {role === "recruiter" ? account?.companyName : account?.name}
        </span>
        <span className="profile-menu-chevron">{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <div className="profile-menu-dropdown">
          <div className="profile-menu-dropdown-header">
            <div className="name">{role === "recruiter" ? account?.companyName : account?.name}</div>
            <div className="sub">{account?.email}</div>
          </div>

          {role === "user" && (
            <>
              <button className="profile-menu-item" onClick={() => goTo("/profile")}>
                My Profile
              </button>
              <button className="profile-menu-item" onClick={() => goTo("/profile/applied-jobs")}>
                Applied Jobs
              </button>
              <button className="profile-menu-item" onClick={() => goTo("/profile/saved-jobs")}>
                Saved Jobs
              </button>
            </>
          )}

          {role === "recruiter" && (
            <button className="profile-menu-item" onClick={() => goTo("/recruiter/dashboard")}>
              Recruiter Dashboard
            </button>
          )}

          {role === "admin" && (
            <button className="profile-menu-item" onClick={() => goTo("/admin/dashboard")}>
              Admin Dashboard
            </button>
          )}

          <button className="profile-menu-item danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileMenu;
