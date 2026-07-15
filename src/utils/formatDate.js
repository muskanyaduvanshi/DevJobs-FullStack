// Turns a Date/ISO string into the short relative label the original UI
// expects on cards, e.g. "Posted 3d ago".
export const formatRelativeTime = (dateInput) => {
  if (!dateInput) return "";
  const date = new Date(dateInput);
  const diffMs = Date.now() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffSec < 60) return "Posted just now";
  if (diffMin < 60) return `Posted ${diffMin}m ago`;
  if (diffHr < 24) return `Posted ${diffHr}h ago`;
  if (diffDay < 30) return `Posted ${diffDay}d ago`;
  const diffMonth = Math.floor(diffDay / 30);
  if (diffMonth < 12) return `Posted ${diffMonth}mo ago`;
  const diffYear = Math.floor(diffMonth / 12);
  return `Posted ${diffYear}y ago`;
};

export const formatSalaryRange = (min, max) => {
  if (!min && !max) return "Not disclosed";
  const fmt = (n) => `$${Number(n).toLocaleString()}`;
  if (min && max) return `${fmt(min)} - ${fmt(max)} / yr`;
  return `${fmt(min || max)} / yr`;
};
