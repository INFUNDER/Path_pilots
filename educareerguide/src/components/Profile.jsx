// src/components/Profile.jsx

import React, { useState } from "react";

function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    education: "",
    interests: "",
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setProfile({...profile, [e.target.name]: e.target.value});
    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you could save or send data
    setSaved(true);
  };

  return (
    <section className="profile-section section active">
      <div className="container profile-content">
        <h2>Profile</h2>
        <form onSubmit={handleSubmit} className="profile-form">
          <div className="form-group">
            <label className="form-label" htmlFor="name">Name:</label>
            <input
              className="form-control"
              type="text"
              id="name"
              name="name"
              value={profile.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="email">Email:</label>
            <input
              className="form-control"
              type="email"
              id="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="education">Education:</label>
            <input
              className="form-control"
              type="text"
              id="education"
              name="education"
              value={profile.education}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="interests">Interests:</label>
            <textarea
              className="form-control"
              id="interests"
              name="interests"
              value={profile.interests}
              onChange={handleChange}
              rows="3"
            />
          </div>
          <button type="submit" className="btn btn--primary">
            Save Profile
          </button>
          {saved && <div className="success-message">Profile saved successfully!</div>}
        </form>
      </div>
    </section>
  );
}

export default Profile;
