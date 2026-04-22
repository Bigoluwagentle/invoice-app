import React from "react";
import "../styles/StatusBadge.css";

export default function StatusBadge({ status }) {
  return (
    <span className={`status-badge status-${status}`}>
      <span className="status-dot" aria-hidden="true"></span>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}