// src/screens/LandingScreen.tsx

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import backgroundImage from '../assets/RentokilLandingPage2.jpg'; // 1. Import your image

const LandingScreen: React.FC = () => {
  const navigate = useNavigate();
  const { resetApp } = useAppContext();

  const handleStartQuote = () => {
    resetApp();
    navigate('/submit');
  };

  // 2. Define the style object that will use the imported image
  const containerStyle = {
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${backgroundImage})`
  };

  return (
    // 3. Apply the style directly to the div
    <div className="landing-container" style={containerStyle}>
      <div className="landing-content">
        <h1 className="landing-title">AI-Powered Pest Detection</h1>
        <p className="landing-subtitle">
          Get an instant, data-driven quote for your pest problem in seconds.
          Just upload a photo to get started.
        </p>
        <button onClick={handleStartQuote} className="landing-cta-button">
          Get My Instant Quote
        </button>
      </div>
    </div>
  );
};

export default LandingScreen;