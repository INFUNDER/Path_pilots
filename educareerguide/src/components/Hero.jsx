// src/components/Hero.jsx

import React from "react";

const Hero = () => (
  <section className="hero section active">
<div class="hero-section">
            <div class="container">
                <div class="hero-content">
                    <h1>Discover Your Perfect Career Path</h1>
                    <p class="hero-subtitle">Personalized guidance for choosing the right stream, college, and career based on your interests and aptitude</p>
                    <button class="btn btn--primary btn--lg" onclick="startAssessment()">Take Free Assessment</button>
                </div>
                <div class="hero-stats">
                    <div class="stat-item">
                        <span class="stat-number">1.6 Cr+</span>
                        <span class="stat-label">Students Declined</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">500K+</span>
                        <span class="stat-label">Target Users</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">85%</span>
                        <span class="stat-label">Career Clarity</span>
                    </div>
                </div>
            </div>
        </div>
  </section>
);

export default Hero;
