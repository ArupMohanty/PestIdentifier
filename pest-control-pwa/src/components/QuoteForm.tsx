import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from '../hooks/useForm';
import { QuoteRequest } from '../types';

interface QuoteFormProps {
    initialPestType: string;
}

// Use a subset of the QuoteRequest type for the form
type QuoteFormData = Omit<QuoteRequest, 'address' | 'details'>;

const QuoteForm: React.FC<QuoteFormProps> = ({ initialPestType }) => {
    const { values, setValues, handleInputChange } = useForm<QuoteFormData>({
        name: '',
        email: '',
        phone: '',
        pestType: initialPestType,
    });

    const [error, setError] = useState('');
    const navigate = useNavigate();

    // This effect correctly syncs the pestType from the parent
    useEffect(() => {
        setValues(prev => ({ ...prev, pestType: initialPestType }));
    }, [initialPestType]); // Removed setValues from dependencies as it's stable

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!values.name || !values.email || !values.phone || !values.pestType) {
            setError('All fields are required.');
            return;
        }
        setError('');

        // Simulate quote calculation
        const calculatedQuote = Math.floor(Math.random() * 100) + 50;

        navigate('/results', {
            state: { pest: values.pestType, quote: `$${calculatedQuote}` },
        });
    };

    return (
        <div className="p-6 max-w-md mx-auto bg-white rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Get an Instant Quote</h2>
            <form onSubmit={handleSubmit} noValidate>
                {/* Accessibility Fix: Use htmlFor and id to link labels and inputs */}
                <div className="mb-4">
                    <label htmlFor="quote-name" className="block text-gray-700 font-bold mb-2">Name:</label>
                    <input id="quote-name" type="text" name="name" value={values.name} onChange={handleInputChange} required className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div className="mb-4">
                    <label htmlFor="quote-email" className="block text-gray-700 font-bold mb-2">Email:</label>
                    <input id="quote-email" type="email" name="email" value={values.email} onChange={handleInputChange} required className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div className="mb-4">
                    <label htmlFor="quote-phone" className="block text-gray-700 font-bold mb-2">Phone:</label>
                    <input id="quote-phone" type="tel" name="phone" value={values.phone} onChange={handleInputChange} required className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div className="mb-4">
                    <label htmlFor="quote-pestType" className="block text-gray-700 font-bold mb-2">Pest Type:</label>
                    <input id="quote-pestType" type="text" name="pestType" value={values.pestType} onChange={handleInputChange} required readOnly className="w-full px-3 py-2 border rounded-lg bg-gray-100" />
                </div>
                <button type="submit" className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                    Get Quote
                </button>
            </form>
            {error && <p className="mt-4 text-red-500">{error}</p>}
        </div>
    );
};

export default QuoteForm;