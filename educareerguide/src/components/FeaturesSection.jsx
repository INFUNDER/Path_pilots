// src/components/FeaturesSection.jsx

import React from "react";
import { appData } from "../data/appData";

const FeaturesSection = () => {
  const { featureComparison } = appData;
  return (
    <section className="features-section section active">
      <div className="container">
        <h2>Our Features vs Existing Solutions</h2>
        <div className="features-grid">
          {featureComparison.features.map((feature, idx) => (
            <div className="feature-card" key={feature}>
              <h3>{feature}</h3>
              <p>
                Existing: {featureComparison.existing[idx]} | Our Solution:{" "}
                {featureComparison.ourSolution[idx]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
