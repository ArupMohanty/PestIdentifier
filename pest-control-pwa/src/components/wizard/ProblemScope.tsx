import React, { useState } from 'react';

interface ProblemScopeProps {
  onNext: () => void;
  onBack: () => void;
  updateUserData: (data: { problemLocation: string; pestCount: string; propertySize: string; }) => void;
}

const ProblemScope: React.FC<ProblemScopeProps> = ({ onNext, onBack, updateUserData }) => {
  const [location, setLocation] = useState('');
  const [count, setCount] = useState('');
  const [size, setSize] = useState('');

  const handleNext = () => {
    if (location && count && size) {
      updateUserData({ problemLocation: location, pestCount: count, propertySize: size });
      onNext();
    } else {
      alert('Please fill out all fields.');
    }
  };

  const renderRadioGroup = (
    name: string,
    options: string[],
    selectedValue: string,
    setter: (value: string) => void
  ) => (
    <div className="flex flex-wrap gap-2">
      {options.map(option => (
        <button
          key={option}
          type="button"
          onClick={() => setter(option)}
          className={`px-4 py-2 rounded-full font-semibold border-2 transition-colors ${
            selectedValue === option
              ? 'bg-brand-green text-white border-brand-green'
              : 'bg-white text-gray-700 border-gray-300 hover:border-brand-green'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );

  return (
    <div className="max-w-lg mx-auto p-4 sm:p-8">
      <h2 className="text-3xl font-bold text-heading-color mb-6">Tell us more</h2>
      <form onSubmit={(e) => { e.preventDefault(); handleNext(); }}>
        <div className="space-y-8">
          <div>
            <label className="block text-lg font-semibold text-heading-color mb-3">Where did you find the pest?</label>
            {renderRadioGroup('location', ['Kitchen', 'Bathroom', 'Basement', 'Garden', 'Other'], location, setLocation)}
          </div>
          <div>
            <label className="block text-lg font-semibold text-heading-color mb-3">How many have you seen?</label>
            {renderRadioGroup('count', ['Just one', 'A few', 'Many'], count, setCount)}
          </div>
          <div>
            <label className="block text-lg font-semibold text-heading-color mb-3">Rough size of your property?</label>
            {renderRadioGroup('size', ['Small (1-2 bed)', 'Medium (3-4 bed)', 'Large (5+ bed)'], size, setSize)}
          </div>
        </div>
        <div className="mt-10 flex justify-between">
          <button type="button" onClick={onBack} className="text-gray-600 font-semibold py-2 px-4">Back</button>
          <button type="submit" className="bg-brand-green text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-brand-green-dark transition-colors">
            Next
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProblemScope;