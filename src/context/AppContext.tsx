// src/context/AppContext.tsx

import React, { createContext, useState, useContext, ReactNode } from 'react';

// 1. Define the complete shape of your form data
interface FormData {
  pestType: string;
  pestLocation: string;
  pestCount: string;
  propertySize: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  // --- NEW: Add all the new optional fields here ---
  leadNumber?: string;
  contractNumber?: string;
  premiseNumber?: string;
  existingCustomerPhone?: string;
}

// 2. Define the shape of the context value
interface AppContextType {
  submissionFile: File | null;
  setSubmissionFile: (file: File | null) => void;
  formData: FormData;
  updateFormData: (updates: Partial<FormData>) => void;
  quote: number | null;
  setQuote: (quote: number | null) => void;
  resetApp: () => void;
}

// 3. Create the context with a default value
const AppContext = createContext<AppContextType | undefined>(undefined);

// The initial state for our form data
const initialFormData: FormData = {
  pestType: '',
  pestLocation: '',
  pestCount: '',
  propertySize: '',
  contactName: '',
  contactEmail: '',
  contactPhone: '',
  contactAddress: '',
  leadNumber: '',
  contractNumber: '',
  premiseNumber: '',
  existingCustomerPhone: '',
};

// 4. Create the provider component
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [submissionFile, setSubmissionFile] = useState<File | null>(null);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [quote, setQuote] = useState<number | null>(null);

  const updateFormData = (updates: Partial<FormData>) => {
    setFormData((prevData) => ({ ...prevData, ...updates }));
  };

  const resetApp = () => {
    setSubmissionFile(null);
    setFormData(initialFormData);
    setQuote(null);
  };

  const value = {
    submissionFile,
    setSubmissionFile,
    formData,
    updateFormData,
    quote,
    setQuote,
    resetApp,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// 5. Create a custom hook for easy access to the context
export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};