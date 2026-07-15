import React from "react";
import { Link } from "react-router-dom";

const ErrorPage = ({ darkTheme }) => {
  return (
    <div
      className="no-data-msg"
      style={{
        flexDirection: "column",
        gap: "12px",
        minHeight: "100vh",
        background: darkTheme ? "var(--midnight)" : "var(--white)",
      }}>
      <h1 style={{ fontSize: "48px", color: darkTheme ? "var(--white)" : "var(--midnight)" }}>404</h1>
      <p style={{ color: darkTheme ? "var(--gray)" : "var(--dark-grey)" }}>
        The page you&rsquo;re looking for doesn&rsquo;t exist.
      </p>
      <Link to="/">
        <button className="button-violet" style={{ width: "auto", padding: "0 24px", marginTop: "12px" }}>
          Back to Home
        </button>
      </Link>
    </div>
  );
};

export default ErrorPage;
