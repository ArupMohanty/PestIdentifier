import React from 'react';

interface PestConfirmationProps {
  onNext: () => void;
  onBack: () => void;
  pestName: string;
}

const PestConfirmation: React.FC<PestConfirmationProps> = ({ onNext, onBack, pestName }) => {
  return (
    <div className="max-w-lg mx-auto p-4 sm:p-8 text-center">
      <h2 className="text-3xl font-bold text-heading-color mb-2">Pest Identified</h2>
      <p className="text-body-text-color mb-6">Based on your submission, we think this is a...</p>

      <div className="bg-white p-6 rounded-lg shadow-lg border">
        {/* Placeholder image - replace with a real one */}
        <img src="https://via.placeholder.com/300x200.png?text=German+Cockroach" alt={pestName} className="w-full h-48 object-cover rounded-lg mb-4" />
        <h3 className="text-2xl font-bold text-heading-color">{pestName}</h3>
        <p className="text-body-text-color mt-2">
          Common in kitchens and warm, humid areas. They reproduce quickly and professional treatment is highly recommended.
        </p>
      </div>

      <div className="mt-8">
        <p className="font-semibold text-lg mb-4">Is this correct?</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button onClick={onNext} className="w-full bg-brand-green text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-brand-green-dark transition-colors">
            Yes, that's it!
          </button>
          <button onClick={() => alert('This would show other options.')} className="w-full bg-gray-200 text-gray-800 font-semibold py-3 px-8 rounded-lg hover:bg-gray-300 transition-colors">
            No, show other options
          </button>
        </div>
      </div>
      <button onClick={onBack} className="mt-6 text-gray-600 font-semibold py-2 px-4">Back</button>
    </div>
  );
};

export default PestConfirmation;