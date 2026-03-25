import React from 'react';

const fonts = [
  { id: 'inter', name: 'Inter', description: 'Clean and modern' },
  { id: 'georgia', name: 'Georgia', description: 'Classic serif' },
];

// Page sizes for react-pdf - can use string names or dimension arrays
export const pageSizes = [
  { 
    id: 'A4', 
    name: 'A4', 
    description: '210 × 297 mm', 
    dimensions: 'A4' // react-pdf built-in
  },
  { 
    id: 'US_LETTER', 
    name: 'US Letter', 
    description: '8.5 × 11 in', 
    dimensions: 'LETTER' // react-pdf built-in
  },
  { 
    id: 'KINDLE', 
    name: 'Kindle', 
    description: '6 × 9 in', 
    dimensions: { width: '6in', height: '9in' } // Custom dimensions
  },
];

const CustomizePanel = ({ 
  selectedFont, 
  onFontChange, 
  selectedPageSize, 
  onPageSizeChange 
}) => {
  return (
    <div className="space-y-6">
      {/* Font Selection */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Font Style</h3>
        <div className="space-y-2">
          {fonts.map((font) => (
            <label
              key={font.id}
              className={`flex items-center p-3 rounded-lg border cursor-pointer transition-colors ${
                selectedFont === font.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <input
                type="radio"
                name="font"
                value={font.id}
                checked={selectedFont === font.id}
                onChange={() => onFontChange(font.id)}
                className="sr-only"
              />
              <div className="flex-1">
                <span className="font-medium text-sm text-gray-900">{font.name}</span>
                <p className="text-xs text-gray-500">{font.description}</p>
              </div>
              {selectedFont === font.id && (
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              )}
            </label>
          ))}
        </div>
      </div>

      {/* Page Size Selection */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Page Size</h3>
        <div className="grid grid-cols-3 gap-3">
          {pageSizes.map((size) => (
            <button
              key={size.id}
              onClick={() => onPageSizeChange(size.id)}
              className={`p-3 rounded-lg border text-left transition-colors ${
                selectedPageSize === size.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="font-medium text-sm text-gray-900">{size.name}</div>
              <div className="text-xs text-gray-500 mt-1">{size.description}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomizePanel;
