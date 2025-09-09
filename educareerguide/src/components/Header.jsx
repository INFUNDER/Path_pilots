// src/components/Header.jsx

import React from "react";

const navItems = [
  { id: "home", label: "Home" },
  { id: "assessment", label: "Assessment" },
  { id: "careers", label: "Careers" },
  { id: "colleges", label: "Colleges" },
  { id: "profile", label: "Profile" },
];

function Header({ activeSection, onNavChange }) {
  return (
    <nav className="navbar">
      <div className="container nav-brand">
        <h2>EduCareerGuide</h2>
        <div className="nav-links">
          {navItems.map(({ id, label }) => (
            <button
              key={id}
              className={`nav-link ${activeSection === id ? "active" : ""}`}
              data-section={id}
              onClick={() => onNavChange(id)}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Header;
