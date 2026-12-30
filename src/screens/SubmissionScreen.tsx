// src/screens/SubmissionScreen.tsx

import React, { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { useAppContext } from '../context/AppContext';
import { IconCamera } from '../components/Icons';
import CameraCapture from '../components/CameraCapture';

const SubmissionScreen: React.FC = () => {
  const navigate = useNavigate();
  const { setSubmissionFile, submissionFile } = useAppContext();

  const [preview, setPreview] = useState<string | null>(null);
  const [fileType, setFileType] = useState<'image' | 'video' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);

  useEffect(() => {
    if (submissionFile) {
      if (submissionFile.type.startsWith('image/')) {
        setFileType('image');
      } else if (submissionFile.type.startsWith('video/')) {
        setFileType('video');
      }
      const url = URL.createObjectURL(submissionFile);
      setPreview(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setPreview(null);
      setFileType(null);
    }
  }, [submissionFile]);

  const onDrop = useCallback((acceptedFiles: File[], fileRejections: any[]) => {
    setError(null);
    if (fileRejections.length > 0) {
      setError('File is too large or not a valid type. Please use JPG, PNG, MP4, or MOV under 25MB.');
      setSubmissionFile(null);
      return;
    }
    if (acceptedFiles.length > 0) {
      setSubmissionFile(acceptedFiles[0]);
    }
  }, [setSubmissionFile]);

  const { getRootProps, getInputProps, open } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': [],
      'image/png': [],
      'video/mp4': [],
      'video/quicktime': [],
    },
    maxSize: 25 * 1024 * 1024, // 25 MB
    multiple: false,
    noClick: true,
    noKeyboard: true,
  });

  const handleCameraCapture = (file: File) => {
    setSubmissionFile(file);
    setIsCameraOpen(false);
  };

  return (
    <>
      <div className="screen-container">
        <h2>1. Submit Media of the Pest</h2>
        <p>Upload a clear photo or a short video of the pest or the area of infestation.</p>

        <div {...getRootProps()} className={`dropzone ${preview ? 'has-preview' : ''}`}>
          <input {...getInputProps()} />

          {preview ? (
            // UPDATED: A new wrapper for the preview and the "Try Again" button
            <div className="preview-wrapper">
              <div className="preview-container">
                {fileType === 'image' && <img src={preview} alt="Pest preview" className="preview-media" />}
                {fileType === 'video' && <video src={preview} controls className="preview-media" />}
              </div>
              {/* UPDATED: The button is now styled like the primary CTA but with a different color */}
              <button onClick={() => setSubmissionFile(null)} className="cta-button cta-button-secondary">
                Try Again
              </button>
            </div>
          ) : (
            <div className="upload-options">
              <p className="dropzone-text">Drag & drop a file here, or choose an option:</p>
              <div className="button-group">
                <button type="button" onClick={open} className="upload-button">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="icon-svg"><path d="M9.25 13.25a.75.75 0 001.5 0V4.636l2.955 3.129a.75.75 0 001.09-1.03l-4.25-4.5a.75.75 0 00-1.09 0l-4.25 4.5a.75.75 0 101.09 1.03L9.25 4.636V13.25z" /><path d="M3.5 12.75a.75.75 0 00-1.5 0v2.5A2.75 2.75 0 004.75 18h10.5A2.75 2.75 0 0018 15.25v-2.5a.75.75 0 00-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5z" /></svg>
                  Upload File
                </button>
                <button type="button" onClick={() => setIsCameraOpen(true)} className="upload-button">
                  <IconCamera className="icon-svg" />
                  Use Camera
                </button>
              </div>
            </div>
          )}
        </div>

        {error && <p className="error-message">{error}</p>}

        <button onClick={() => navigate('/identify')} disabled={!submissionFile} className="cta-button">
          Analyze Pest
        </button>
      </div>

      {isCameraOpen && (
        <CameraCapture
          onCapture={handleCameraCapture}
          onClose={() => setIsCameraOpen(false)}
        />
      )}
    </>
  );
};

export default SubmissionScreen;