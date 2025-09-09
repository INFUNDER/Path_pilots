// src/components/Careers.jsx

import React, { useState } from "react";
import { appData } from "../data/appData";

const streamKeys = Object.keys(appData.careerPaths);

function Careers() {
  const [activeStream, setActiveStream] = useState(streamKeys[0]);

  const handleTabClick = (stream) => setActiveStream(stream);

  return (
    <section className="career-section section active">
      <div className="container">
        <h2>Career Paths</h2>
        <div className="stream-tabs">
          {streamKeys.map((stream) => (
            <button
              key={stream}
              className={`tab-btn ${activeStream === stream ? "active" : ""}`}
              onClick={() => handleTabClick(stream)}
              type="button"
            >
              {stream}
            </button>
          ))}
        </div>
        <div className={`career-stream ${activeStream === activeStream ? "active" : ""}`}>
          <div className="subjects-list">
            {appData.careerPaths[activeStream].subjects.map((subject) => (
              <span key={subject} className="subject-tag">
                {subject}
              </span>
            ))}
          </div>
          <div className="careers-grid">
            {appData.careerPaths[activeStream].careers.map((career) => (
              <div key={career.title} className="career-card">
                <h3 className="career-title">{career.title}</h3>
                <p className="career-salary">{career.salary}</p>
                <span className={`career-growth growth-${career.growth.toLowerCase()}`}>
                  {career.growth} growth
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Careers;
