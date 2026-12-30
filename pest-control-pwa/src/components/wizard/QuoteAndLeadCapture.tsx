import React, { useState } from 'react';

interface QuoteAndLeadCaptureProps {
  onNext: () => void;
  onBack: () => void;
  updateUserData: (data: { fullName: string; email: string; phone: string; postcode: string; }) => void;
}

const QuoteAndLeadCapture: React.FC<QuoteAndLeadCaptureProps> = ({ onNext, onBack, updateUserData }) => {
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', postcode: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserData(form);
    onNext();
  };

  return (
    <div className="max-w-lg mx-auto p-4 sm:p-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-heading-color">Your Estimated Quote</h2>
        <p className="text-5xl font-bold text-brand-green my-2">£150 - £250</p>
        <p className="text-sm text-gray-500">This is an approximate quote. Final price may vary based on on-site inspection.</p>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-lg border">
        <h3 className="text-2xl font-bold text-heading-color mb-1">Ready to get rid of them?</h3>
        <p className="text-body-text-color mb-6">Fill in your details to connect with a local pest expert.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="fullName" placeholder="Full Name" required onChange={handleChange} className="w-full p-3 border rounded-lg" />
          <input type="email" name="email" placeholder="Email Address" required onChange={handleChange} className="w-full p-3 border rounded-lg" />
          <input type="tel" name="phone" placeholder="Phone Number" required onChange={handleChange} className="w-full p-3 border rounded-lg" />
          <input type="text" name="postcode" placeholder="Postcode" required onChange={handleChange} className="w-full p-3 border rounded-lg" />
          <button type="submit" className="w-full bg-brand-green text-white font-bold py-3 rounded-lg shadow-md hover:bg-brand-green-dark transition-colors">
            Connect with a Pest Expert
          </button>
        </form>
      </div>
      <div className="mt-8 flex justify-center">
        <button onClick={onBack} className="text-gray-600 font-semibold py-2 px-4">Back</button>
      </div>
    </div>
  );
};

export default QuoteAndLeadCapture;