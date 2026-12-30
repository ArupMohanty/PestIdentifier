import React, { useState, useRef } from 'react';

interface PestIdentifierProps {
    onIdentify: (pestType: string) => void;
}

const PestIdentifier: React.FC<PestIdentifierProps> = ({ onIdentify }) => {
    const [description, setDescription] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleIdentifyClick = () => {
        // For this simulation, we'll just use the description if provided.
        // In a real app, you'd upload the file and/or send the description to an API.
        if (description.trim()) {
            onIdentify(description.trim());
        } else if (file) {
            // Simulate identification from file name
            onIdentify(`Pest from "${file.name}"`);
        }
    };

    return (
        <div className="p-8 max-w-2xl mx-auto bg-white rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Identify Your Pest</h2>

            {/* Text Description Input */}
            <div className="mb-6">
                <label htmlFor="pest-description" className="block text-gray-700 font-bold mb-2">
                    Describe the pest or the problem:
                </label>
                <textarea
                    id="pest-description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="e.g., Small black ants in the kitchen"
                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
                    rows={3}
                />
            </div>

            <div className="text-center text-gray-500 font-semibold my-4">OR</div>

            {/* Image/Video Upload */}
            <div className="mb-6">
                <label className="block text-gray-700 font-bold mb-2">
                    Upload a picture or video:
                </label>
                <div
                    className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-500 transition-colors"
                    onClick={() => fileInputRef.current?.click()}
                >
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept="image/*,video/*"
                    />
                    {file ? (
                        <p className="text-green-600 font-medium">
                            {file.name} selected
                        </p>
                    ) : (
                        <p className="text-gray-500">
                            Click to upload a file
                        </p>
                    )}
                </div>
            </div>

            {/* CTA Button */}
            <button
                onClick={handleIdentifyClick}
                disabled={!description.trim() && !file}
                className="w-full px-6 py-3 bg-blue-600 text-white font-bold text-lg rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
                Identify Your Pest
            </button>
        </div>
    );
};

export default PestIdentifier;