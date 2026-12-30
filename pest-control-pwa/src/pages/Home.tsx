// src/pages/Home.tsx

import React, { useState } from 'react';
// If you have a separate CSS file for Home.tsx, you can uncomment this line.
// import './Home.css';

// ==================================================================
// 1. Define the Result Structure
// ==================================================================
interface AnalysisResult {
  pestName: string;
  scientificName: string;
  isPest: boolean;
  confidence: 'High' | 'Medium' | 'Low';
  description: string;
  solution: string;
}

const Home: React.FC = () => {
  // ==================================================================
  // 2. Add State Variables
  // ==================================================================
  // State for the selected file and its preview URL
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  // State for the new AI analysis functionality
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  // This function updates the state when a user selects a file
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
      // Clear previous results when a new file is selected
      setAnalysisResult(null);
      setError(null);
    }
  };

  // ==================================================================
  // 3. The API-calling handleSubmit function
  // ==================================================================
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    // Add a console log to confirm the function is triggered
    console.log('--- Form submission triggered! ---');
    event.preventDefault();
    if (!selectedFile) {
      setError('Please select an image file first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const formData = new FormData();
      formData.append('pestImage', selectedFile);

      const response = await fetch('/api/analyze-pest', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `Server responded with status: ${response.status}`);
      }

      setAnalysisResult(data);

    } catch (err: any) {
      console.error("Fetch error:", err);
      setError(err.message || 'An unknown error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="home-container"> {/* Use a relevant class name */}
      <header>
        <h1>Pest Identifier</h1>
        <p>Upload an image, video, or use your camera to identify a pest.</p>
      </header>

      <main>
        {/* This form structure ensures the button triggers the handleSubmit function */}
        <form onSubmit={handleSubmit} className="upload-form">
          <input
            type="file"
            onChange={handleFileChange}
            accept="image/*,video/*" // Accept both images and videos
          />
          {/* You can add your camera capture button here */}
          <button type="submit" className="cta-button" disabled={!selectedFile || isLoading}>
            {isLoading ? 'Analyzing...' : 'Analyze Pest'}
          </button>
        </form>

        {/* Show a preview of the selected image before analysis */}
        {preview && !analysisResult && !isLoading && (
            <div className="image-preview">
                <h3>Image Preview</h3>
                <img src={preview} alt="Selected preview" style={{ maxWidth: '300px', borderRadius: '8px' }} />
            </div>
        )}

        {/* ================================================================== */}
        {/* 4. Conditionally Render the Output */}
        {/* ================================================================== */}
        <div className="results-area">
          {isLoading && <div className="loader">Analyzing... Please wait. This may take a moment.</div>}

          {error && <div className="error-message">{error}</div>}

          {analysisResult && (
            <div className="results-section">
              <h2>Analysis Result</h2>
              {preview && <img src={preview} alt="Analyzed pest" style={{ maxWidth: '300px', borderRadius: '8px', marginBottom: '1rem' }} />}
              <p><strong>Pest Name:</strong> {analysisResult.pestName}</p>
              <p><strong>Scientific Name:</strong> <em>{analysisResult.scientificName}</em></p>
              <p><strong>Is it a Pest?</strong> {analysisResult.isPest ? 'Yes' : 'No'}</p>
              <p><strong>Confidence:</strong> {analysisResult.confidence}</p>
              <p><strong>Description:</strong> {analysisResult.description}</p>
              <p><strong>Recommended Solution:</strong> {analysisResult.solution}</p>
              {/* You can add a Link here to navigate to the /results page with the data if needed */}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Home;