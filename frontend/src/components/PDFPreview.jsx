import React, { useState, useMemo, useEffect } from 'react';
import { PDFViewer } from '@react-pdf/renderer';
import DarkProTemplate from '../templates/DarkProTemplate';
import WarmEditorialTemplate from '../templates/WarmEditorialTemplate';
import CleanBlueTemplate from '../templates/CleanBlueTemplate';
import { pageSizes } from './CustomizePanel';

const PDFPreview = ({ 
  bookData, 
  templateId, 
  pageSizeId,
  isGenerating 
}) => {
  const [showFullscreen, setShowFullscreen] = useState(false);
  const [pdfError, setPdfError] = useState(null);

  // Get the page size dimensions
  const pdfPageSize = useMemo(() => {
    const size = pageSizes.find(s => s.id === pageSizeId);
    return size?.dimensions || 'A4';
  }, [pageSizeId]);

  // Create the PDF document
  const pdfDocument = useMemo(() => {
    if (!bookData) return null;
    
    setPdfError(null);
    
    try {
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
    } catch (err) {
      console.error('PDF Generation Error:', err);
      setPdfError(err.message);
      return null;
    }
  }, [bookData, templateId, pdfPageSize]);

  const getTemplateName = () => {
    switch (templateId) {
      case 'darkPro': return 'Dark Pro';
      case 'warmEditorial': return 'Warm Editorial';
      case 'cleanBlue': return 'Clean Blue';
      default: return 'Ebook';
    }
  };

  if (!bookData) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-100 rounded-lg border-2 border-dashed border-gray-300">
        <div className="text-center p-8">
          <div className="w-16 h-16 mx-auto mb-4 text-gray-300">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-gray-500 text-sm">
            {isGenerating ? 'Generating preview...' : 'Enter text or upload a file to see preview'}
          </p>
        </div>
      </div>
    );
  }

  if (pdfError) {
    return (
      <div className="h-full flex items-center justify-center bg-red-50 rounded-lg border-2 border-red-200">
        <div className="text-center p-8">
          <div className="w-16 h-16 mx-auto mb-4 text-red-400">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-red-600 font-medium">PDF Preview Error</p>
          <p className="text-red-500 text-sm mt-2">{pdfError}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Preview Header */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-medium text-gray-900">Live Preview</h3>
          <p className="text-xs text-gray-500">
            {bookData?.title || 'Untitled'} • {getTemplateName()}
          </p>
        </div>
        <button
          onClick={() => setShowFullscreen(true)}
          className="text-xs text-blue-600 hover:text-blue-700 font-medium"
        >
          Full Screen
        </button>
      </div>

      {/* PDF Viewer */}
      <div className="flex-1 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
        {pdfDocument && (
          <PDFViewer 
            width="100%" 
            height="100%"
            style={{ border: 'none' }}
          >
            {pdfDocument}
          </PDFViewer>
        )}
      </div>

      {/* Fullscreen Modal */}
      {showFullscreen && pdfDocument && (
        <div 
          className="fixed inset-0 z-50 bg-gray-900"
          onClick={() => setShowFullscreen(false)}
        >
          <div className="absolute top-4 right-4 z-10">
            <button
              onClick={() => setShowFullscreen(false)}
              className="bg-white rounded-full p-2 shadow-lg hover:bg-gray-100"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="h-full w-full p-8">
            <PDFViewer 
              width="100%" 
              height="100%"
              style={{ border: 'none', borderRadius: '8px' }}
            >
              {pdfDocument}
            </PDFViewer>
          </div>
        </div>
      )}
    </div>
  );
};

export default PDFPreview;
