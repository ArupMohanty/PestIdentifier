import React from 'react';

interface ThankYouScreenProps {
  userName: string;
  onReset: () => void;
}

const ThankYouScreen: React.FC<ThankYouScreenProps> = ({ userName, onReset }) => {
  return (
    <div className="max-w-lg mx-auto p-4 sm:p-8 text-center">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-brand-green mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      <h2 className="text-3xl font-bold text-heading-color mb-2">Thank you, {userName}!</h2>
      <p className="text-lg text-body-text-color mb-6">Your request has been sent. A pest expert will be in touch shortly to discuss your specific needs and provide a precise quote.</p>

      <div className="text-left bg-gray-100 p-6 rounded-lg">
        <h3 className="font-bold text-lg mb-2">What happens next?</h3>
        <ul className="list-disc list-inside space-y-1 text-body-text-color">
          <li>We'll call you within the next 2 business hours.</li>
          <li>We will confirm the details and schedule an on-site visit.</li>
          <li>You'll receive a final, fixed-price quote.</li>
        </ul>
      </div>

      <button onClick={onReset} className="mt-8 bg-brand-green text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-brand-green-dark transition-colors">
        Back to Home
      </button>
    </div>
  );
};

export default ThankYouScreen;