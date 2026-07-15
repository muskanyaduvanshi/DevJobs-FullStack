import React from "react";
import "../../styles/pages.css";

// {children} renders Cards component. Pagination now mirrors the backend's
// page/limit/totalPages response instead of the old client-side "load more"
// reveal, since jobs are fetched a page at a time from our own API.
const Main = ({ children, data, isLoading, darkTheme, pagination, onPageChange, searchParams }) => {
  const { page = 1, totalPages = 1 } = pagination || {};
  const hasActiveSearch = Boolean(
    searchParams && (searchParams.search || searchParams.location || searchParams.contract)
  );

  const pageNumbers = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, start + 4);
  for (let i = start; i <= end; i++) pageNumbers.push(i);

  return (
    <div className="main-container">
      {data.length > 0 ? (
        children
      ) : (
        <div
          className="no-data-msg"
          style={{ display: isLoading ? "none" : "", flexDirection: "column", gap: "10px", textAlign: "center", padding: "24px" }}>
          <h1 style={{ color: darkTheme ? "var(--white)" : "var(--midnight)" }}>
            No Jobs Found
          </h1>
          {hasActiveSearch && (
            <p style={{ color: darkTheme ? "var(--gray)" : "var(--dark-grey)", maxWidth: "480px" }}>
              {searchParams.search
                ? `No listings match "${searchParams.search}" right now. `
                : "No listings match that filter right now. "}
              This is a demo job board seeded with a handful of sample companies
              (not real employers like Google or Microsoft), so searches for
              real-world company names won&apos;t return results. Try clearing
              the search or browsing all jobs instead.
            </p>
          )}
        </div>
      )}
      {totalPages > 1 && (
        <div className="pagination-bar">
          <button disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
            Prev
          </button>
          {start > 1 && <span style={{ color: darkTheme ? "var(--white)" : "var(--midnight)" }}>...</span>}
          {pageNumbers.map((num) => (
            <button
              key={num}
              className={num === page ? "active" : ""}
              onClick={() => onPageChange(num)}>
              {num}
            </button>
          ))}
          {end < totalPages && <span style={{ color: darkTheme ? "var(--white)" : "var(--midnight)" }}>...</span>}
          <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Main;
