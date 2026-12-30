// src/screens/ScopeScreen.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { locations, pestCounts, propertySizes } from '../data/scopeOptions';
import SelectableCard from '../components/SelectableCard';

// A simple progress bar component for this screen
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

const ScopeScreen: React.FC = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useAppContext();

  // Local state to manage selections on this screen
  const [selectedLocation, setSelectedLocation] = useState(formData.pestLocation);
  const [selectedCount, setSelectedCount] = useState(formData.pestCount);
  const [selectedSize, setSelectedSize] = useState(formData.propertySize);
  const [error, setError] = useState<string | null>(null);

  // NEW: A variable to determine if the form is complete
  const isFormComplete = selectedLocation && selectedCount && selectedSize;

  const handleNext = () => {
    // This check is now mainly for showing the error message
    if (!isFormComplete) {
      setError('Please make a selection in each category to continue.');
      return;
    }
    // Update the global context before navigating
    updateFormData({
      pestLocation: selectedLocation,
      pestCount: selectedCount,
      propertySize: selectedSize,
    });
    navigate('/details');
  };

  return (
    <div className="screen-container">
      <ProgressTracker step={3} totalSteps={5} />
      <h2>3. Scope of the Problem</h2>
      <p>Help us understand the extent of the issue for an accurate quote.</p>

      {/* Location Section */}
      <div className="scope-section">
        <h3 className="section-title">Where have you seen the pest?</h3>
        {/* UPDATED: Added a 'four-cols' class for specific styling */}
        <div className="options-grid four-cols">
          {locations.map((option) => (
            <SelectableCard
              key={option.id}
              icon={option.icon}
              primaryText={option.name}
              secondaryText={option.address}
              isSelected={selectedLocation === option.id}
              onClick={() => setSelectedLocation(option.id)}
            />
          ))}
        </div>
      </div>

      {/* Pest Count Section */}
      <div className="scope-section">
        <h3 className="section-title">How many have you seen?</h3>
        <div className="options-grid three-cols">
          {pestCounts.map((option) => (
            <SelectableCard
              key={option.id}
              icon={option.icon}
              primaryText={option.name}
              isSelected={selectedCount === option.id}
              onClick={() => setSelectedCount(option.id)}
            />
          ))}
        </div>
      </div>

      {/* Property Size Section */}
      <div className="scope-section">
        <h3 className="section-title">What is the property size?</h3>
        <div className="options-grid three-cols">
          {propertySizes.map((option) => (
            <SelectableCard
              key={option.id}
              icon={option.icon}
              primaryText={option.primaryName}
              secondaryText={option.secondaryInfo}
              isSelected={selectedSize === option.id}
              onClick={() => setSelectedSize(option.id)}
            />
          ))}
        </div>
      </div>

      {error && !isFormComplete && <p className="error-message">{error}</p>}

      <div className="button-group-navigation">
        <button onClick={() => navigate('/identify')} className="secondary-button">Back</button>
        {/* UPDATED: The disabled attribute is now controlled by our state */}
        <button onClick={handleNext} className="cta-button" disabled={!isFormComplete}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default ScopeScreen;