import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useSavedJobs } from "../../context/SavedJobsContext";
const Card = ({ details, darkTheme }) => {
  const { isAuthenticated } = useAuth();
  const { isSaved, toggleSave } = useSavedJobs();
  const navigate = useNavigate();
  const saved = isSaved(details.id);

  const handleSaveClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    await toggleSave(details.id);
  };

  return (
    <div
      className="card"
      style={{ background: darkTheme ? "var(--very-dark-blue)" : "" }}>
      <button
        type="button"
        className="save-heart-btn"
        onClick={handleSaveClick}
        title={saved ? "Remove from saved jobs" : "Save job"}
        style={{ position: "absolute", top: "14px", right: "16px", zIndex: 2 }}>
        {saved ? "❤️" : "🤍"}
      </button>
      <div
        className="company-logo"
        style={{ background: details.logoBackground }}>
        <img src={details.logo} alt="" />
      </div>
      <div className="time-contract-container">
        <h3 className="posted-at">{details.postedAt}</h3>
        <span className="dot"></span>
        <h3 className="contract">{details.contract}</h3>
      </div>
      <h2 className="position" style={{ color: darkTheme ? "white" : "" }}>
        <Link className="link-to-details-page" to={`/positions/${details.id}`}>
          {details.position}
        </Link>
      </h2>
      <h3 className="company-name">{details.company}</h3>
      <h4 className="company-location">{details.location}</h4>
    </div>
  );
};

export default Card;
