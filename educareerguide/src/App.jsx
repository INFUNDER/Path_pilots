import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProblemSection from "./components/ProblemSection";
import FeaturesSection from "./components/FeaturesSection";
import ImpactSection from "./components/ImpactSection";
import Assessment from "./components/Assessment";
import Careers from "./components/Careers";
import Colleges from "./components/Colleges";
import Profile from "./components/Profile";
import Footer from "./components/Footer";
import HomePage from "./components/HomePage";
import ChatbotToggle from "./components/ChatbotToggle";  // Import the chatbot toggle

import "./styles.css";

const sections = [
  "hero",
  "problem",
  "features",
  "impact",
  "assessment",
  "careers",
  "colleges",
  "profile",
];

function App() {
  const [activeSection, setActiveSection] = useState("home");

  const handleNavChange = (section) => {
    if (sections.includes(section)) setActiveSection(section);
  };

  return (
    <div className="App">
      <Header activeSection={activeSection} onNavChange={setActiveSection} />

      <main className="main-content">
        {activeSection === "home" && <HomePage />}
        {activeSection === "assessment" && <Assessment />}
        {activeSection === "careers" && <Careers />}
        {activeSection === "colleges" && <Colleges />}
        {activeSection === "profile" && <Profile />}
      </main>

      <Footer />

      {/* Place chatbot toggle here so it’s visible on all pages */}
      <ChatbotToggle />
    </div>
  );
}

export default App;
