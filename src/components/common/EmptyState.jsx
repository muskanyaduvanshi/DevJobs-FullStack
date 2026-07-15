import React from "react";

// Reuses the existing "no-data-msg" styling from index.css so empty states
// (no saved jobs, no applications, no search results...) look native to
// the app instead of introducing a new visual language.
const EmptyState = ({ darkTheme, title, subtitle }) => {
  return (
    <div className="no-data-msg" style={{ flexDirection: "column", gap: "8px", padding: "48px 16px" }}>
      <h1 style={{ color: darkTheme ? "var(--white)" : "var(--midnight)" }}>{title}</h1>
      {subtitle && (
        <p style={{ color: darkTheme ? "var(--gray)" : "var(--dark-grey)", textAlign: "center" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default EmptyState;
