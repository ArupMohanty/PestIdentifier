// src/screens/QuoteScreen.tsx

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const ProgressTracker: React.FC<{ step: number; totalSteps: number }> = ({ step, totalSteps }) => {
  return (
    <div className="progress-tracker">
      <p>Step {step} of {totalSteps}</p>
      <div className="progress-bar-background">
        <div className="progress-bar-foreground" style={{ width: `${(step / totalSteps) * 100}%` }} />
      </div>
    </div>
  );
};

const QuoteScreen: React.FC = () => {
  const navigate = useNavigate();
  const { quote, setQuote, formData, updateFormData } = useAppContext();

  // --- Quote Calculation Logic (no changes) ---
  useEffect(() => {
    if (!formData.pestLocation || !formData.pestCount || !formData.propertySize) {
      navigate('/scope', { replace: true });
      return;
    }
    let basePrice = 50;
    switch (formData.pestLocation) {
      case 'Kitchen': basePrice += 20; break;
      case 'Bedroom': basePrice += 10; break;
      case 'Garden / Outdoors': basePrice += 30; break;
      default: basePrice += 5; break;
    }
    switch (formData.pestCount) {
      case 'A few (1-10)': basePrice *= 1.1; break;
      case 'Many (10-50)': basePrice *= 1.5; break;
      case 'Infestation (50+)': basePrice *= 2.0; break;
    }
    switch (formData.propertySize) {
      case 'Apartment / Small Unit': basePrice += 25; break;
      case 'Standard House (2-3 bed)': basePrice += 50; break;
      case 'Large House (4+ bed)': basePrice += 100; break;
    }
    setQuote(basePrice);
  }, [formData, navigate, setQuote]);

  // --- NEW: Handle confirmation and lead number generation ---
  const handleAcceptAndConfirm = () => {
    // Generate a random, professional-looking lead number
    const leadNumber = `RI-${Math.floor(100000 + Math.random() * 900000)}`;
    updateFormData({ leadNumber });
    navigate('/confirm');
  };

  if (quote === null) {
    return <div className="screen-container"><div className="loader">Calculating your quote...</div></div>;
  }

  return (
    <div className="screen-container">
      <ProgressTracker step={5} totalSteps={5} />
      <h2>5. Your Estimated Quote</h2>
      <p>Based on the information you provided, here is our initial estimate.</p>

      <div className="quote-summary-details">
        <h3>Summary of Your Request</h3>
        <ul>
          <li><strong>Pest:</strong> {formData.pestType}</li>
          <li><strong>Location:</strong> {formData.pestLocation}</li>
          <li><strong>Count:</strong> {formData.pestCount}</li>
          <li><strong>Property Size:</strong> {formData.propertySize}</li>
        </ul>
      </div>

      <div className="quote-display">
        <span className="quote-label">Estimated Price</span>
        <span className="quote-value">£{quote.toFixed(2)}</span>
        <p className="quote-disclaimer">This price is an estimate and may be adjusted after a final inspection.</p>
      </div>

      {/* UPDATED: Button group is simplified */}
      <div className="button-group-vertical">
        <button onClick={handleAcceptAndConfirm} className="cta-button">
          Accept & Confirm Booking
        </button>
        <button type="button" onClick={() => navigate('/details')} className="tertiary-button">
          Back
        </button>
      </div>
    </div>
  );
};

export default QuoteScreen;