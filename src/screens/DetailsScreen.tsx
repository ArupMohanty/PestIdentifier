// src/screens/DetailsScreen.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

// Re-using the progress tracker component for consistency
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

const DetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useAppContext();

  // State for the primary question
  const [isExistingCustomer, setIsExistingCustomer] = useState<'yes' | 'no'>('no');

  // State for existing customer identification method
  const [existingCustomerMethod, setExistingCustomerMethod] = useState<'contract' | 'phone'>('contract');

  // State for all form fields
  const [contractNumber, setContractNumber] = useState('');
  const [premiseNumber, setPremiseNumber] = useState('');
  const [existingCustomerPhone, setExistingCustomerPhone] = useState('');

  const [contactName, setContactName] = useState(formData.contactName || '');
  const [contactEmail, setContactEmail] = useState(formData.contactEmail || '');
  const [contactPhone, setContactPhone] = useState(formData.contactPhone || '');
  const [contactAddress, setContactAddress] = useState(formData.contactAddress || '');

  const [error, setError] = useState<string | null>(null);

  // --- Form Validation Logic ---
  const isFormValid = (() => {
    if (isExistingCustomer === 'no') {
      return contactName && contactEmail && contactPhone && contactAddress;
    }
    if (isExistingCustomer === 'yes') {
      if (existingCustomerMethod === 'contract') {
        const isContractValid = /^[a-zA-Z0-9]{8}$/.test(contractNumber);
        const isPremiseValid = /^[0-9]{1,3}$/.test(premiseNumber);
        return isContractValid && isPremiseValid;
      }
      if (existingCustomerMethod === 'phone') {
        return /^[0-9]{10}$/.test(existingCustomerPhone);
      }
    }
    return false;
  })();

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) {
      setError('Please fill out all fields correctly to continue.');
      return;
    }
    setError(null);

    // Clear and update the correct data in the global context
    const dataToUpdate = isExistingCustomer === 'no'
      ? { contactName, contactEmail, contactPhone, contactAddress }
      : { contractNumber, premiseNumber, existingCustomerPhone };

    updateFormData({
        // Clear old data first
        contactName: '', contactEmail: '', contactPhone: '', contactAddress: '',
        contractNumber: '', premiseNumber: '', existingCustomerPhone: '',
        // Add new data
        ...dataToUpdate
    });

    navigate('/quote');
  };

  // Clear errors when the user switches paths
  useEffect(() => {
    setError(null);
  }, [isExistingCustomer, existingCustomerMethod]);

  return (
    <div className="screen-container">
      <ProgressTracker step={4} totalSteps={5} />
      <h2>4. Your Details</h2>
      <p>Please provide your details so we can finalize your quote.</p>

      <form onSubmit={handleNext} className="details-form">
        {/* --- Section 1: Existing Customer Question --- */}
        <div className="form-section">
          <label className="form-label">Are you an Existing Customer?</label>
          <div className="radio-group">
            <label className={`radio-label ${isExistingCustomer === 'yes' ? 'selected' : ''}`}>
              <input type="radio" name="isExisting" value="yes" checked={isExistingCustomer === 'yes'} onChange={() => setIsExistingCustomer('yes')} /> Yes
            </label>
            <label className={`radio-label ${isExistingCustomer === 'no' ? 'selected' : ''}`}>
              <input type="radio" name="isExisting" value="no" checked={isExistingCustomer === 'no'} onChange={() => setIsExistingCustomer('no')} /> No
            </label>
          </div>
        </div>

        {/* --- Path for EXISTING customers --- */}
        {isExistingCustomer === 'yes' && (
          <>
            <div className="form-section">
              <label className="form-label">How would you like to identify yourself?</label>
              <div className="radio-group">
                <label className={`radio-label ${existingCustomerMethod === 'contract' ? 'selected' : ''}`}>
                  <input type="radio" name="existingMethod" value="contract" checked={existingCustomerMethod === 'contract'} onChange={() => setExistingCustomerMethod('contract')} /> Contract/Premise No.
                </label>
                <label className={`radio-label ${existingCustomerMethod === 'phone' ? 'selected' : ''}`}>
                  <input type="radio" name="existingMethod" value="phone" checked={existingCustomerMethod === 'phone'} onChange={() => setExistingCustomerMethod('phone')} /> Telephone No.
                </label>
              </div>
            </div>

            {existingCustomerMethod === 'contract' && (
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="contractNumber" className="form-label">Contract Number</label>
                  <input type="text" id="contractNumber" className="form-input" value={contractNumber} onChange={(e) => setContractNumber(e.target.value)} placeholder="8-digit number" minLength={8} maxLength={8} required />
                </div>
                <div className="form-group">
                  <label htmlFor="premiseNumber" className="form-label">Premise Number</label>
                  <input type="text" id="premiseNumber" className="form-input" value={premiseNumber} onChange={(e) => setPremiseNumber(e.target.value)} placeholder="Max 3 digits" maxLength={3} required />
                </div>
              </div>
            )}

            {existingCustomerMethod === 'phone' && (
              <div className="form-group">
                <label htmlFor="existingCustomerPhone" className="form-label">Telephone Number</label>
                <input type="tel" id="existingCustomerPhone" className="form-input" value={existingCustomerPhone} onChange={(e) => setExistingCustomerPhone(e.target.value)} placeholder="10-digit number" pattern="[0-9]{10}" maxLength={10} required />
              </div>
            )}
          </>
        )}

        {/* --- Path for NEW customers --- */}
        {isExistingCustomer === 'no' && (
          <>
            <div className="form-group">
              <label htmlFor="contactName" className="form-label">Full Name</label>
              <input type="text" id="contactName" className="form-input" value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder="e.g., John Doe" required />
            </div>
            <div className="form-group">
              <label htmlFor="contactEmail" className="form-label">Email Address</label>
              <input type="email" id="contactEmail" className="form-input" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} placeholder="e.g., john.doe@example.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="contactPhone" className="form-label">Phone Number</label>
              <input type="tel" id="contactPhone" className="form-input" value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} placeholder="e.g., (555) 123-4567" required />
            </div>
            <div className="form-group">
              <label htmlFor="contactAddress" className="form-label">Service Address</label>
              <input type="text" id="contactAddress" className="form-input" value={contactAddress} onChange={(e) => setContactAddress(e.target.value)} placeholder="e.g., 123 Main St, Anytown" required />
            </div>
          </>
        )}

        {error && <p className="error-message">{error}</p>}

        <div className="button-group-navigation">
          <button type="button" onClick={() => navigate('/scope')} className="secondary-button">Back</button>
          <button type="submit" className="cta-button" disabled={!isFormValid}>
            Review & Confirm
          </button>
        </div>
      </form>
    </div>
  );
};

export default DetailsScreen;