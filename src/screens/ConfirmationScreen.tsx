// src/screens/ConfirmationScreen.tsx

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const ConfirmationScreen: React.FC = () => {
  const navigate = useNavigate();
  const { formData, quote, resetApp } = useAppContext();

  const handleStartNewQuote = () => {
    resetApp();
    navigate('/'); // Navigate to the landing page
  };

  // --- NEW: PDF Generation Logic now lives here ---
  const handleDownloadPdf = () => {
    if (!quote || !formData.leadNumber) return;

    const doc = new jsPDF();
    const today = new Date().toLocaleDateString('en-GB');

    // Header
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('Service Summary & Quote', 105, 20, { align: 'center' });
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text(`Date: ${today}`, 105, 28, { align: 'center' });
    doc.text(`Reference ID: ${formData.leadNumber}`, 105, 34, { align: 'center' });

    // Customer Details Table
    const customerDetailsRows = formData.contactName
      ? [
          ["Full Name", formData.contactName],
          ["Email Address", formData.contactEmail],
          ["Phone Number", formData.contactPhone],
          ["Service Address", formData.contactAddress],
        ]
      : [
          ["Identification Method", formData.contractNumber ? "Contract/Premise No." : "Telephone No."],
          ["Contract Number", formData.contractNumber || "N/A"],
          ["Premise Number", formData.premiseNumber || "N/A"],
          ["Telephone Number", formData.existingCustomerPhone || "N/A"],
        ];

    autoTable(doc, {
      startY: 45,
      head: [["Customer Information", ""]],
      body: customerDetailsRows,
      theme: 'grid',
      headStyles: { fillColor: [75, 85, 99] }, // Gray header
    });

    let finalY = (doc as any).lastAutoTable.finalY;

    // Service Details Table
    autoTable(doc, {
      startY: finalY + 10,
      head: [["Service Details", ""]],
      body: [
        ["Pest Identified", formData.pestType || "N/A"],
        ["Location of Pest", formData.pestLocation],
        ["Estimated Pest Count", formData.pestCount],
        ["Property Size", formData.propertySize],
      ],
      theme: 'striped',
      headStyles: { fillColor: [220, 38, 38] }, // Red header
    });

    finalY = (doc as any).lastAutoTable.finalY;

    // Quote Section
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Estimated Quote', 14, finalY + 20);
    doc.setFontSize(20);
    doc.text(`£${quote.toFixed(2)}`, 14, finalY + 30);

    doc.save(`Pest-Control-Quote-${formData.leadNumber}.pdf`);
  };

  return (
    <div className="screen-container">
      <div className="confirmation-box">
        <div className="success-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
          </svg>
        </div>
        <h2>Thank You!</h2>
        <p>Your quote request has been successfully submitted.</p>

        <div className="lead-number">
          <span>Your Reference ID</span>
          <strong>{formData.leadNumber || 'N/A'}</strong>
        </div>

        <div className="contact-info-notice">
          <p>A representative will contact you shortly to confirm the details. For any immediate questions, please call us at <strong>0800 218 2210</strong>.</p>
        </div>

        <div className="button-group-vertical">
          <button onClick={handleDownloadPdf} className="cta-button">
            Download Service Summary (PDF)
          </button>
          <button onClick={handleStartNewQuote} className="secondary-button">
            Start New Quote
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationScreen;