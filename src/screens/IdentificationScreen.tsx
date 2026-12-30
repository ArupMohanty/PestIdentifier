// src/screens/IdentificationScreen.tsx

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

interface AnalysisResult {
  pestName: string;
  scientificName: string;
  isPest: boolean;
  confidence: 'High' | 'Medium' | 'Low' | 'Uncertain';
  description: string;
  solution: string;
  reasoning: string;
}

const IdentificationScreen: React.FC = () => {
  const navigate = useNavigate();
  const { submissionFile, updateFormData } = useAppContext();

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  // This state will now hold a data URL for the image to be displayed
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    if (!submissionFile) {
      console.warn("No submission file found, redirecting to /submit");
      navigate('/submit', { replace: true });
      return;
    }

    // --- NEW: Logic to handle both image and video previews ---
    const generatePreview = (file: File) => {
      if (file.type.startsWith('image/')) {
        // For images, create an object URL directly
        const url = URL.createObjectURL(file);
        setImagePreview(url);
        return () => URL.revokeObjectURL(url); // Return a cleanup function
      } else if (file.type.startsWith('video/')) {
        // For videos, we capture a frame
        const video = document.createElement('video');
        const canvas = document.createElement('canvas');
        const videoUrl = URL.createObjectURL(file);

        video.src = videoUrl;
        video.muted = true; // Important for autoplay in some browsers

        const captureFrame = () => {
          // Seek to 1 second to get a representative frame
          video.currentTime = 1;
        };

        const onSeeked = () => {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            setImagePreview(canvas.toDataURL('image/jpeg'));
          }
          // Clean up the video element and its URL
          video.removeEventListener('loadeddata', captureFrame);
          video.removeEventListener('seeked', onSeeked);
          URL.revokeObjectURL(videoUrl);
        }

        video.addEventListener('loadeddata', captureFrame);
        video.addEventListener('seeked', onSeeked);
        video.play().catch(err => {
            console.error("Video autoplay for frame capture failed:", err);
            // Fallback for browsers that block autoplay
            onSeeked();
        });

        // Return a cleanup function that handles the video element
        return () => {
          video.removeEventListener('loadeddata', captureFrame);
          video.removeEventListener('seeked', onSeeked);
          URL.revokeObjectURL(videoUrl);
        };
      }
      // Return a no-op cleanup function if file type is not supported
      return () => {};
    };

    const cleanupPreview = generatePreview(submissionFile);
    // --- END OF NEW LOGIC ---

    const analyzeFile = async (file: File) => {
      setIsLoading(true);
      setError(null);
      try {
        const formData = new FormData();
        formData.append('pestImage', file); // Backend expects 'pestImage'

        const response = await fetch('/api/analyze-pest', {
          method: 'POST',
          body: formData,
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || `Server responded with status: ${response.status}`);
        }

        setAnalysisResult(data);

        if (data.pestName && data.pestName !== "Unknown") {
          updateFormData({ pestType: data.pestName });
        } else {
          updateFormData({ pestType: "Unknown / Not Identified" });
        }

      } catch (err: any) {
        console.error("Fetch error:", err);
        setError(err.message || 'An unknown error occurred during analysis.');
      } finally {
        setIsLoading(false);
      }
    };

    analyzeFile(submissionFile);

    // Return the cleanup function from generatePreview
    return cleanupPreview;

  }, [submissionFile, navigate, updateFormData]);

  const handleNextStep = () => {
    navigate('/scope');
  };

  return (
    <div className="screen-container">
      {/* --- UPDATED: Conditional Headers --- */}
      {isLoading ? (
        <>
          <h2>2. Analyzing Your Submission</h2>
          <p>Please wait while our AI identifies the pest from your submission.</p>
        </>
      ) : (
        <h2>2. Analysis Complete</h2>
      )}

      <div className="results-area">
        {isLoading && <div className="loader">Analyzing...</div>}

        {error && (
          <div className="error-message">
            <p><strong>Analysis Failed:</strong> {error}</p>
            <button onClick={() => navigate('/submit')} className="secondary-button">
              Try Again
            </button>
          </div>
        )}

        {analysisResult && (
          <div className="results-section">
            {/* --- UPDATED: Image display --- */}
            {imagePreview && (
              <div className="results-image-container">
                <img src={imagePreview} alt="Analyzed pest" className="results-image" />
              </div>
            )}

            <p><strong>Pest Name:</strong> {analysisResult.pestName}</p>
            <p><strong>Scientific Name:</strong> <em>{analysisResult.scientificName}</em></p>
            <p><strong>Is it a Pest?</strong> {analysisResult.isPest ? 'Yes' : 'No'}</p>
            <p><strong>Confidence:</strong> {analysisResult.confidence}</p>
            <p><strong>Description:</strong> {analysisResult.description}</p>
            <p><strong>Recommended Solution:</strong> {analysisResult.solution}</p>

            <p className="reasoning-text">
                <strong>AI Reasoning:</strong> {analysisResult.reasoning}
            </p>

            {/* --- NEW: Button Group --- */}
            <div className="button-group-results">
              <button onClick={() => navigate('/submit')} className="secondary-button">
                Back
              </button>
              <button onClick={handleNextStep} className="cta-button">
                Continue to Quote
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default IdentificationScreen;