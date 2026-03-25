import React, { useMemo } from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import DarkProTemplate from '../templates/DarkProTemplate';
import WarmEditorialTemplate from '../templates/WarmEditorialTemplate';
import CleanBlueTemplate from '../templates/CleanBlueTemplate';
import { pageSizes } from './CustomizePanel';

const DownloadButton = ({ 
  bookData, 
  templateId, 
  pageSizeId,
  disabled 
}) => {
  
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
        return <DarkProTemplate data={bookData} pageSize={pdfPageSize} />;
      case 'warmEditorial':
        return <WarmEditorialTemplate data={bookData} pageSize={pdfPageSize} />;
      case 'cleanBlue':
        return <CleanBlueTemplate data={bookData} pageSize={pdfPageSize} />;
      default:
        return <DarkProTemplate data={bookData} pageSize={pdfPageSize} />;
    }
  }, [bookData, templateId, pdfPageSize]);

  if (!bookData || disabled) {
    return (
      <button
        disabled
        className="w-full py-3 px-4 bg-gray-300 text-gray-500 rounded-lg font-medium cursor-not-allowed flex items-center justify-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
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

  return (
    <PDFDownloadLink
      document={pdfDocument}
      fileName={getFileName()}
      className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2 no-underline"
    >
      {({ loading, error }) => {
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download PDF
          </>
        );
      }}
    </PDFDownloadLink>
  );
};

export default DownloadButton;
