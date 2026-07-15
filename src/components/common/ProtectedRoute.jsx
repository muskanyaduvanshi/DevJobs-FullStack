import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

// Guards a route so only accounts with an allowed role can view it.
// Unauthenticated visitors get bounced to the right login page, remembering
// where they were headed so we can send them back after login.
const ProtectedRoute = ({ children, roles = ["user"] }) => {
  const { isAuthenticated, role, loading } = useAuth();
  const location = useLocation();

  if (loading) return null;

  if (!isAuthenticated) {
    const loginPath =
      roles.includes("admin") && !roles.includes("user")
        ? "/admin/login"
        : roles.includes("recruiter") && !roles.includes("user")
        ? "/recruiter/login"
        : "/login";
    return <Navigate to={loginPath} state={{ from: location }} replace />;
  }

  if (!roles.includes(role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
