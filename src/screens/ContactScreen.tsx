import React, { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const ContactScreen = () => {
  const navigate = useNavigate();
  const { formData, updateFormData, quote } = useAppContext();

  // If a quote hasn't been generated, redirect away.
  if (quote === null) {
    return <Navigate to="/scope" replace />;
  }

  // --- STATE MANAGEMENT ---
  const [isExistingCustomer, setIsExistingCustomer] = useState<boolean | null>(null);
  const [existingCustomerMethod, setExistingCustomerMethod] = useState<'contract' | 'phone'>('contract');
  const [contractNumber, setContractNumber] = useState('');
  const [premiseNumber, setPremiseNumber] = useState('');
  const [existingCustomerPhone, setExistingCustomerPhone] = useState('');
  const [contactName, setContactName] = useState(formData.contactName || "");
  const [contactEmail, setContactEmail] = useState(formData.contactEmail || "");
  const [contactPhone, setContactPhone] = useState(formData.contactPhone || "");
  const [contactAddress, setContactAddress] = useState(formData.contactAddress || "");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // --- REAL-TIME VALIDATION ---
  const isNewCustomerFormValid = contactName && contactEmail && contactPhone && contactAddress;
  const isContractNumberValid = contractNumber.length === 8 && /^[a-zA-Z0-9]+$/.test(contractNumber);
  const isPremiseNumberValid = premiseNumber.length > 0 && premiseNumber.length <= 3 && /^\d+$/.test(premiseNumber);
  const isExistingPhoneValid = existingCustomerPhone.length === 10 && /^\d+$/.test(existingCustomerPhone);
  const isExistingCustomerFormValid =
    existingCustomerMethod === 'contract'
      ? isContractNumberValid && isPremiseNumberValid
      : isExistingPhoneValid;
  const isFormValid = isExistingCustomer === false ? isNewCustomerFormValid : isExistingCustomerFormValid;

  // --- EVENT HANDLERS ---
  const handleMethodChange = (method: 'contract' | 'phone') => {
    setExistingCustomerMethod(method);
    if (method === 'contract') {
        setExistingCustomerPhone('');
    } else {
        setContractNumber('');
        setPremiseNumber('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setSaveError(null);

    if (!isFormValid) {
      return;
    }

    setIsSaving(true);

    const commonBookingData = {
        pestType: formData.pestType,
        pestLocation: formData.pestLocation,
        pestCount: formData.pestCount,
        propertySize: formData.propertySize,
        quote: quote,
    };

    let submissionBody = {};

    if (isExistingCustomer === false) {
      updateFormData({ contactName, contactEmail, contactPhone, contactAddress });
      submissionBody = {
        isExistingCustomer: false,
        name: contactName,
        email: contactEmail,
        phone: contactPhone,
        address: contactAddress,
        ...commonBookingData,
      };
    } else { // isExistingCustomer === true
      updateFormData({
        contactName: "Existing Customer",
        contactEmail: `Contract: ${contractNumber || 'N/A'}`,
        contactPhone: existingCustomerMethod === 'phone' ? existingCustomerPhone : "N/A",
        contactAddress: `Premise: ${premiseNumber || 'N/A'}`,
      });

      submissionBody = {
        isExistingCustomer: true,
        contractNumber: existingCustomerMethod === 'contract' ? contractNumber : null,
        premiseNumber: existingCustomerMethod === 'contract' ? premiseNumber : null,
        phone: existingCustomerMethod === 'phone' ? existingCustomerPhone : null,
        ...commonBookingData,
      };
    }

    // --- UNIFIED API CALL ---
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submissionBody),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();
      navigate("/confirmation", { state: { bookingId: result.data.id } });

    } catch (error: any) {
      setSaveError(error.message || "An unknown error occurred.");
    } finally {
      setIsSaving(false);
    }
  };

  // --- RENDER LOGIC ---
  const renderInitialQuestion = () => (
    <div className="form-group">
      <label>Are you an existing Rentokil customer?</label>
      <div className="radio-group-horizontal">
        <label>
          <input type="radio" name="isExisting" value="yes" checked={isExistingCustomer === true} onChange={() => setIsExistingCustomer(true)} />
          Yes
        </label>
        <label>
          <input type="radio" name="isExisting" value="no" checked={isExistingCustomer === false} onChange={() => setIsExistingCustomer(false)} />
          No
        </label>
      </div>
    </div>
  );

  const renderNewCustomerForm = () => (
    <>
      <div className="form-group">
        <label htmlFor="name">Full Name</label>
        <input type="text" id="name" value={contactName} onChange={(e) => setContactName(e.target.value)} required />
        {isSubmitted && !contactName && <p className="error-text">Name is required.</p>}
      </div>
      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input type="email" id="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} required />
        {isSubmitted && !contactEmail && <p className="error-text">Email is required.</p>}
      </div>
      <div className="form-group">
        <label htmlFor="phone">Phone Number</label>
        <input type="tel" id="phone" value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} required />
        {isSubmitted && !contactPhone && <p className="error-text">Phone number is required.</p>}
      </div>
      <div className="form-group">
        <label htmlFor="address">Address</label>
        <textarea id="address" rows={3} value={contactAddress} onChange={(e) => setContactAddress(e.target.value)} required />
        {isSubmitted && !contactAddress && <p className="error-text">Address is required.</p>}
      </div>
    </>
  );

  const renderExistingCustomerForm = () => (
    <>
      <div className="form-group">
        <label>How would you like to identify yourself?</label>
        <div className="radio-group-horizontal">
          <label>
            <input type="radio" name="identificationMethod" value="contract" checked={existingCustomerMethod === 'contract'} onChange={() => handleMethodChange('contract')} />
            Contract Number
          </label>
          <label>
            <input type="radio" name="identificationMethod" value="phone" checked={existingCustomerMethod === 'phone'} onChange={() => handleMethodChange('phone')} />
            Telephone
          </label>
        </div>
      </div>

      {existingCustomerMethod === 'contract' && (
        <>
          <div className="form-group">
            {/* --- UPDATED LABEL --- */}
            <label htmlFor="contractNumber">
              Contract Number <span style={{ fontWeight: 'normal', color: '#6b7280' }}>(8-digit contract number)</span>
            </label>
            <input type="text" id="contractNumber" value={contractNumber} onChange={(e) => setContractNumber(e.target.value)} maxLength={8} required />
            {isSubmitted && !isContractNumberValid && <p className="error-text">A valid 8-digit alphanumeric contract number is required.</p>}
          </div>
          <div className="form-group">
            <label htmlFor="premiseNumber">Premise Number</label>
            <input type="text" id="premiseNumber" value={premiseNumber} onChange={(e) => setPremiseNumber(e.target.value)} maxLength={3} required />
            {isSubmitted && !isPremiseNumberValid && <p className="error-text">A valid premise number (up to 3 digits) is required.</p>}
          </div>
        </>
      )}
      {existingCustomerMethod === 'phone' && (
        <div className="form-group">
            <label htmlFor="existingCustomerPhone">Telephone Number</label>
            <input type="tel" id="existingCustomerPhone" value={existingCustomerPhone} onChange={(e) => setExistingCustomerPhone(e.target.value)} maxLength={10} required />
            {isSubmitted && !isExistingPhoneValid && <p className="error-text">A valid 10-digit phone number is required.</p>}
        </div>
      )}
    </>
  );

  return (
    <div className="screen-container">
      <h2>3. Your Contact Information</h2>
      <p>Please provide your details so our team can finalize your booking.</p>
      <form onSubmit={handleSubmit} className="form-layout" noValidate>
        {renderInitialQuestion()}
        {isExistingCustomer !== null && <hr className="form-divider" />}
        {isExistingCustomer === false && renderNewCustomerForm()}
        {isExistingCustomer === true && renderExistingCustomerForm()}
        {saveError && <p className="error-text" style={{ textAlign: 'center', marginBottom: '1rem' }}>{saveError}</p>}
        {isExistingCustomer !== null && (
          <button type="submit" className="cta-button" disabled={isSaving || !isFormValid}>
            {isSaving ? 'Saving...' : 'Confirm Booking'}
          </button>
        )}
      </form>
    </div>
  );
};

export default ContactScreen;