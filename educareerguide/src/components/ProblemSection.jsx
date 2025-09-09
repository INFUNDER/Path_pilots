// src/components/ProblemSection.jsx

import React from "react";

const ProblemSection = () => (
  <section className="problem-section section active">
    <div className="container problem-content">
      <div className="problem-text">
        <h2>The Problem</h2>
        <ul>
          <li>Lack of awareness about right career paths</li>
          <li>Students face confusion resolving career choices</li>
          <li>Low enrollment in government colleges due to poor guidance</li>
          <li>Limited access to real-time job market data</li>
        </ul>
      </div>
      {/* You can add possible images or charts here */}
    </div>
  </section>
);

export default ProblemSection;