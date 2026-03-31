import React, { useMemo, useState, useEffect } from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import DarkProTemplate from '../templates/DarkProTemplate';
import WarmEditorialTemplate from '../templates/WarmEditorialTemplate';
import CleanBlueTemplate from '../templates/CleanBlueTemplate';
import MinimalMonoTemplate from '../templates/MinimalMonoTemplate';
import SunsetSerifTemplate from '../templates/SunsetSerifTemplate';
import { pageSizes } from '../lib/constants';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
const LEAD_STORAGE_KEY = 'pagebind_lead_email';

const DownloadButton = ({ 
  bookData, 
  templateId, 
  pageSizeId,
  selectedFont = 'Helvetica',
  disabled 
}) => {
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [leadEmail, setLeadEmail] = useState('');
  const [leadError, setLeadError] = useState('');
  const [leadLoading, setLeadLoading] = useState(false);
  const [emailCaptured, setEmailCaptured] = useState(false);

  useEffect(() => {
    const savedEmail = localStorage.getItem(LEAD_STORAGE_KEY);
    if (savedEmail) {
      setEmailCaptured(true);
    }
  }, []);
  
  // Get the page size dimensions
  const pdfPageSize = useMemo(() => {
    const size = pageSizes.find(s => s.id === pageSizeId);
    return size?.dimensions || 'A4';
  }, [pageSizeId]);

  // Memoize the document
  const pdfDocument = useMemo(() => {
    if (!bookData) return null;
    
    switch (templateId) {
      case 'darkPro':
        return <DarkProTemplate data={bookData} pageSize={pdfPageSize} fontFamily={selectedFont} />;
      case 'warmEditorial':
        return <WarmEditorialTemplate data={bookData} pageSize={pdfPageSize} fontFamily={selectedFont} />;
      case 'cleanBlue':
        return <CleanBlueTemplate data={bookData} pageSize={pdfPageSize} fontFamily={selectedFont} />;
      case 'minimalMono':
        return <MinimalMonoTemplate data={bookData} pageSize={pdfPageSize} fontFamily={selectedFont} />;
      case 'sunsetSerif':
        return <SunsetSerifTemplate data={bookData} pageSize={pdfPageSize} fontFamily={selectedFont} />;
      default:
        return <DarkProTemplate data={bookData} pageSize={pdfPageSize} fontFamily={selectedFont} />;
    }
  }, [bookData, templateId, pdfPageSize, selectedFont]);

  if (!bookData || disabled) {
    return (
      <button
        disabled
        className="w-full py-3 px-4 bg-gray-300 text-gray-500 rounded-lg font-medium cursor-not-allowed flex items-center justify-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 0 1 .707 .293l5.414 5.414a1 0 0 1 .293 .707V19a2 2 0 01-2 2z" />
        </svg>
        Download PDF
      </button>
    );
  }

  const getFileName = () => {
    const title = bookData.title || 'ebook';
    const cleanTitle = title.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 30);
    return `${cleanTitle}.pdf`;
  };

  const handleLeadSubmit = async (event) => {
    event.preventDefault();
    const email = leadEmail.trim().toLowerCase();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!isValidEmail) {
      setLeadError('Please enter a valid email address.');
      return;
    }

    setLeadLoading(true);
    setLeadError('');

    try {
      const response = await fetch(`${API_URL}/api/leads`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          source: 'ebook-download',
          title: bookData?.title || 'Untitled'
        }),
      });

      if (!response.ok) {
        throw new Error('Lead capture failed');
      }

      localStorage.setItem(LEAD_STORAGE_KEY, email);
      setEmailCaptured(true);
      setShowLeadModal(false);
    } catch (error) {
      console.error('Lead capture error:', error);
      setLeadError('Unable to save your email. Please try again.');
    } finally {
      setLeadLoading(false);
    }
  };

  const renderDownloadContent = ({ loading, error }) => {
    if (error) {
      console.error('PDF Download Error:', error);
      return (
        <>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Error - Try Again
        </>
      );
    }
    return loading ? (
      <>
        <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Preparing PDF...
      </>
    ) : (
      <>
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 0 1 .707 .293l5.414 5.414a1 0 0 1 .293 .707V19a2 2 0 01-2 2z" />
        </svg>
        Download PDF
      </>
    );
  };

  return (
    <>
      {emailCaptured ? (
        <PDFDownloadLink
          document={pdfDocument}
          fileName={getFileName()}
          className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2 no-underline"
        >
          {renderDownloadContent}
        </PDFDownloadLink>
      ) : (
        <button
          onClick={() => setShowLeadModal(true)}
          className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 0 1 .707 .293l5.414 5.414a1 0 0 1 .293 .707V19a2 2 0 01-2 2z" />
          </svg>
          Download PDF
        </button>
      )}

      {showLeadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Get the PDF</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Enter your email to download your ebook.
                </p>
              </div>
              <button
                onClick={() => setShowLeadModal(false)}
                className="text-gray-400 hover:text-gray-600"
                aria-label="Close"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleLeadSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="lead-email" className="text-sm font-medium text-gray-700">
                  Email address
                </label>
                <input
                  id="lead-email"
                  type="email"
                  value={leadEmail}
                  onChange={(event) => setLeadEmail(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="you@example.com"
                  required
                />
              </div>
              {leadError && (
                <p className="text-sm text-red-600">{leadError}</p>
              )}
              <button
                type="submit"
                disabled={leadLoading}
                className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {leadLoading ? 'Saving...' : 'Unlock Download'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default DownloadButton;
