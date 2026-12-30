import React from 'react';
import { useForm } from '../hooks/useForm';
import { Lead } from '../types';

// Use a subset of the Lead type for the form data
type LeadFormData = Omit<Lead, 'id' | 'createdAt'> & { message: string };

const LeadCapture: React.FC = () => {
    const { values, handleInputChange, reset } = useForm<LeadFormData>({
        name: '',
        email: '',
        phone: '',
        message: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send the data to your API
        console.log('Lead captured:', values);
        alert('Thank you! We will be in touch shortly.');
        reset();
    };

    return (
        <div className="p-6 max-w-md mx-auto bg-white rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact Us</h2>
            <form onSubmit={handleSubmit} noValidate>
                {/* Accessibility Fix: Use htmlFor and id */}
                <div className="mb-4">
                    <label htmlFor="lead-name" className="block text-gray-700 font-bold mb-2">Name:</label>
                    <input id="lead-name" type="text" name="name" value={values.name} onChange={handleInputChange} required className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div className="mb-4">
                    <label htmlFor="lead-email" className="block text-gray-700 font-bold mb-2">Email:</label>
                    <input id="lead-email" type="email" name="email" value={values.email} onChange={handleInputChange} required className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div className="mb-4">
                    <label htmlFor="lead-phone" className="block text-gray-700 font-bold mb-2">Phone:</label>
                    <input id="lead-phone" type="tel" name="phone" value={values.phone} onChange={handleInputChange} required className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div className="mb-4">
                    <label htmlFor="lead-message" className="block text-gray-700 font-bold mb-2">Message (Optional):</label>
                    <textarea id="lead-message" name="message" value={values.message} onChange={handleInputChange} rows={4} className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <button type="submit" className="w-full bg-orange-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors">
                    Submit
                </button>
            </form>
        </div>
    );
};

export default LeadCapture;