import React from "react";
import { useTheme } from "../context/ThemeContext";
import "../styles/Sidebar.css";

function MoonIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
      <path
        fill="#858BB2"
        d="M19.502 11.342a.703.703 0 00-.588.128 7.499 7.499 0 01-2.275 1.33 7.53 7.53 0 01-2.633.474A7.504 7.504 0 016.5 5.77a7.52 7.52 0 011.33-4.278.703.703 0 00-.015-.791.69.69 0 00-.75-.256A10.49 10.49 0 000 10.49C0 16.28 4.72 21 10.51 21c4.701 0 8.715-3.103 10.01-7.565a.692.692 0 00-.018-.093z"
      />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
      <path
        fill="#7E88C3"
        d="M9.817 1.75a.75.75 0 011.5 0v1.5a.75.75 0 01-1.5 0v-1.5zM1.75 10.567a.75.75 0 010-1.5h1.5a.75.75 0 010 1.5h-1.5zm15.5-1.5a.75.75 0 010 1.5h-1.5a.75.75 0 010-1.5h1.5zM10.567 16.5a.75.75 0 01-1.5 0v-1.5a.75.75 0 011.5 0v1.5zM10 6a4 4 0 100 8 4 4 0 000-8zm-5.657-2.243a.75.75 0 011.06 1.06L4.34 5.88a.75.75 0 01-1.06-1.06l1.06-1.06zm10.607 0l1.06 1.06a.75.75 0 01-1.06 1.06L13.89 4.818a.75.75 0 011.06-1.06zM4.34 14.12a.75.75 0 011.06 0l1.06 1.06a.75.75 0 11-1.06 1.061L4.34 15.18a.75.75 0 010-1.06zm10.607 0a.75.75 0 010 1.06l-1.06 1.061a.75.75 0 11-1.061-1.06l1.06-1.06a.75.75 0 011.061 0z"
      />
    </svg>
  );
}

function Logo() {
  return (
    <div className="sidebar-logo" aria-label="Invoice App logo">
      <img src="/assets/Combined_Shape.png" alt="" className="logo-bolt" aria-hidden="true" />
    </div>
  );
}

export default function Sidebar() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <nav
      className={`sidebar ${isDark ? "sidebar-dark" : "sidebar-light"}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <Logo />

      <div className="sidebar-bottom">
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDark ? <SunIcon /> : <MoonIcon />}
        </button>
        <div className="sidebar-divider" role="separator" />
        <div className="avatar">
          <img src="https://i.pravatar.cc/40?img=3" alt="User avatar" />
        </div>
      </div>
    </nav>
  );
}