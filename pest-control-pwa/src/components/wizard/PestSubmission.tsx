import React, { useState, useRef } from 'react';

interface PestSubmissionProps {
  onNext: () => void;
  onBack: () => void;
  updateUserData: (data: { pestImage: File }) => void;
}

const PestSubmission: React.FC<PestSubmissionProps> = ({ onNext, onBack, updateUserData }) => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleNext = () => {
    if (file) {
      updateUserData({ pestImage: file });
      onNext();
    }
  };

  return (
    <div className="max-w-lg mx-auto p-4 sm:p-8 text-center">
      <h2 className="text-3xl font-bold text-heading-color mb-4">Upload a Photo</h2>
      <p className="text-body-text-color mb-8">Upload a photo or short video of your pest so we can identify it.</p>

      <div
        className="border-2 border-dashed border-gray-300 rounded-lg p-8 cursor-pointer hover:border-brand-green transition-colors"
        onClick={() => fileInputRef.current?.click()}
      >
        <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*,video/*" />
        {preview ? (
          <img src={preview} alt="Pest preview" className="max-h-48 mx-auto rounded-lg" />
        ) : (
          <div className="text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
            <p>Click to upload</p>
          </div>
        )}
      </div>

      <div className="mt-8 flex justify-between">
        <button onClick={onBack} className="text-gray-600 font-semibold py-2 px-4">Back</button>
        <button onClick={handleNext} disabled={!file} className="bg-brand-green text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-brand-green-dark disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors">
          Next
        </button>
      </div>
    </div>
  );
};

export default PestSubmission;