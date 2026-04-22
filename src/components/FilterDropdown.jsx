import React, { useState, useRef, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import "../styles/FilterDropdown.css";

const STATUSES = ["draft", "pending", "paid"];

export default function FilterDropdown({ selected, onChange }) {
  const [open, setOpen] = useState(false);
  const { isDark } = useTheme();
  const ref = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function toggle(status) {
    onChange(
      selected.includes(status)
        ? selected.filter(s => s !== status)
        : [...selected, status]
    );
  }

  return (
    <div className="filter-wrapper" ref={ref}>
      <button
        className={`filter-btn ${isDark ? "filter-dark" : "filter-light"}`}
        onClick={() => setOpen(o => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="filter-label">
          Filter <span className="filter-by"> by Status</span>
        </span>
        <svg
          className={`filter-chevron ${open ? "open" : ""}`}
          width="11" height="7" viewBox="0 0 11 7"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M1 1l4.228 4.228L9.456 1" stroke="#7C5DFA" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {open && (
        <ul
          className={`filter-dropdown ${isDark ? "filter-dropdown-dark" : "filter-dropdown-light"}`}
          role="listbox"
          aria-multiselectable="true"
          aria-label="Filter by status"
        >
          {STATUSES.map(status => (
            <li key={status}>
              <label className={`filter-option ${isDark ? "filter-option-dark" : "filter-option-light"}`}>
                <input
                  type="checkbox"
                  checked={selected.includes(status)}
                  onChange={() => toggle(status)}
                  aria-checked={selected.includes(status)}
                />
                <span className="custom-check">
                  {selected.includes(status) && (
                    <svg width="10" height="8" viewBox="0 0 10 8" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <path d="M1 4.304L3.696 7l5.304-6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </span>
                <span className="filter-status-name">
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}