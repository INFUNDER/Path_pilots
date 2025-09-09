// src/components/ImpactSection.jsx

import React from "react";
import { appData } from "../data/appData";

const ImpactSection = () => {
  const { impactProjections } = appData;
  return (
    <section className="impact-section section active">
      <div className="container">
        <h2>Impact Projections</h2>
        <table>
          <thead>
            <tr>
              <th>Metric</th>
              <th>Conservative</th>
              <th>Optimistic</th>
            </tr>
          </thead>
          <tbody>
            {impactProjections.metrics.map((metric, idx) => (
              <tr key={metric}>
                <td>{metric}</td>
                <td>{impactProjections.conservative[idx]}</td>
                <td>{impactProjections.optimistic[idx]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ImpactSection;
