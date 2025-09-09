// src/components/Colleges.jsx

import React, { useState } from "react";
import { appData } from "../data/appData";

function Colleges() {
  const [filter, setFilter] = useState("");

  const filteredColleges = filter
    ? appData.colleges.filter((c) => c.location.toLowerCase().includes(filter.toLowerCase()))
    : appData.colleges;

  return (
    <section className="colleges-section section active">
      <div className="container">
        <h2>Government Colleges</h2>
        <div className="college-filters">
          <input
            type="text"
            placeholder="Filter by Location"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="form-control"
          />
        </div>
        <div className="colleges-grid">
          {filteredColleges.map((college) => (
            <div key={college.name} className="college-card">
              <h3 className="college-name">{college.name}</h3>
              <p className="college-location">{college.location}</p>
              <div className="college-courses">
                {college.courses.map((course) => (
                  <span key={course} className="course-tag">
                    {course}
                  </span>
                ))}
              </div>
              <div className="college-info">
                <div className="info-item">
                  <span className="info-label">Fees</span>
                  <span className="info-value">₹{college.fees}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Hostel</span>
                  <span className="info-value">{college.hostel ? "Yes" : "No"}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Placement %</span>
                  <span className="info-value">{college.placement}%</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Cutoffs (Gen/OBC/SC/ST)</span>
                  <span className="info-value">
                    {college.cutoff.General}/{college.cutoff.OBC}/{college.cutoff.SC}/{college.cutoff.ST}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Colleges;
