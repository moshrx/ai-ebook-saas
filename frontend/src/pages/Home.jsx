import React, { useState, useCallback } from 'react';
import UploadZone from '../components/UploadZone';
import TemplatePicker from '../components/TemplatePicker';
import CustomizePanel from '../components/CustomizePanel';
import PDFPreview from '../components/PDFPreview';
import DownloadButton from '../components/DownloadButton';
import { dummyBookData } from '../lib/dummyData';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

import Header from '../components/layout/Header';

const Home = ({ onBackToHome }) => {
  // Input state
  const [text, setText] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [parseError, setParseError] = useState(null);

  // Customization state
  const [selectedTemplate, setSelectedTemplate] = useState('darkPro');
  const [selectedFont, setSelectedFont] = useState('inter');
  const [selectedPageSize, setSelectedPageSize] = useState('A4');

  // Book data state
  const [bookData, setBookData] = useState(null);
  const [useDummyData, setUseDummyData] = useState(false);

  // Handle text changes
  const handleTextChange = useCallback((newText) => {
    setText(newText);
    setParseError(null);
    
    // Auto-parse after user stops typing for 1 second
    if (newText.trim().length > 100) {
      const timeoutId = setTimeout(() => {
        parseText(newText);
      }, 1000);
      return () => clearTimeout(timeoutId);
    } else if (newText.trim().length === 0) {
      setBookData(null);
    }
  }, []);

  // Parse text via API
  const parseText = async (textToParse) => {
    if (useDummyData) return;
    
    setIsParsing(true);
    setParseError(null);

    try {
      const response = await fetch(`${API_URL}/api/parse`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: textToParse }),
      });

      if (!response.ok) {
        throw new Error('Failed to parse text');
      }

      const data = await response.json();
      setBookData(data);
    } catch (error) {
      console.error('Parse error:', error);
      setParseError('Failed to parse text. Using basic formatting.');
      // Fallback: create basic structure from text
      setBookData({
        title: textToParse.split('\n')[0].substring(0, 50) || 'Untitled',
        subtitle: '',
        author: 'Unknown',
        chapters: [{
          chapterNumber: 1,
          chapterTitle: 'Content',
          sections: [{
            sectionTitle: null,
            content: textToParse
          }]
        }]
      });
    } finally {
      setIsParsing(false);
    }
  };

  // Handle file upload
  const handleFileUpload = async (file) => {
    setParseError(null);
    
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(`${API_URL}/api/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to upload file');
      }

      const data = await response.json();
      setText(data.text);
      await parseText(data.text);
    } catch (error) {
      console.error('Upload error:', error);
      setParseError('Failed to upload file. Please try again.');
      throw error;
    }
  };

  // Toggle dummy data for preview
  const toggleDummyData = () => {
    if (useDummyData) {
      setUseDummyData(false);
      setBookData(text ? { /* current parsed data */ } : null);
      if (text) parseText(text);
    } else {
      setUseDummyData(true);
      setBookData(dummyBookData);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header isAppPage={true} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-12 gap-8">
          {/* Left Column - Input & Settings */}
          <div className="col-span-5 space-y-6">
            {/* Upload Section */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                1. Add Your Content
              </h2>
              <UploadZone 
                text={text}
                onTextChange={handleTextChange}
                onFileUpload={handleFileUpload}
              />
              {parseError && (
                <p className="mt-3 text-sm text-amber-600 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {parseError}
                </p>
              )}
              {isParsing && (
                <p className="mt-3 text-sm text-blue-600 flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Parsing your content...
                </p>
              )}
            </section>

            {/* Template Selection */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                2. Choose Template
              </h2>
              <TemplatePicker 
                selectedTemplate={selectedTemplate}
                onSelect={setSelectedTemplate}
              />
            </section>

            {/* Customization */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                3. Customize
              </h2>
              <CustomizePanel 
                selectedFont={selectedFont}
                onFontChange={setSelectedFont}
                selectedPageSize={selectedPageSize}
                onPageSizeChange={setSelectedPageSize}
              />
            </section>
          </div>

          {/* Right Column - Preview */}
          <div className="col-span-7">
            <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-[calc(100vh-180px)] min-h-[600px]">
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                Preview
              </h2>
              <div className="h-[calc(100%-2rem)]">
                <PDFPreview 
                  bookData={bookData}
                  templateId={selectedTemplate}
                  pageSizeId={selectedPageSize}
                  isGenerating={isParsing}
                />
              </div>
            </section>

            {/* Download Button */}
            <div className="mt-6">
              <DownloadButton 
                bookData={bookData}
                templateId={selectedTemplate}
                pageSizeId={selectedPageSize}
                disabled={!bookData || isParsing}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
