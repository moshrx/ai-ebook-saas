import React from 'react';

const templates = [
  {
    id: 'darkPro',
    name: 'Dark Pro',
    description: 'Elegant dark theme with teal accents',
    colors: {
      bg: '#1a1a2e',
      accent: '#1D9E75',
      text: '#ffffff'
    }
  },
  {
    id: 'warmEditorial',
    name: 'Warm Editorial',
    description: 'Classic cream with amber highlights',
    colors: {
      bg: '#FAF7F0',
      accent: '#FAC775',
      text: '#3D2B1F'
    }
  },
  {
    id: 'cleanBlue',
    name: 'Clean Blue',
    description: 'Professional blue corporate style',
    colors: {
      bg: '#185FA5',
      accent: '#ffffff',
      text: '#ffffff'
    }
  },
  {
    id: 'minimalMono',
    name: 'Minimal Mono',
    description: 'Ultra-minimal monochrome layout',
    colors: {
      bg: '#ffffff',
      accent: '#111827',
      text: '#6b7280'
    }
  },
  {
    id: 'sunsetSerif',
    name: 'Sunset Serif',
    description: 'Warm editorial palette with serif elegance',
    colors: {
      bg: '#fff7ed',
      accent: '#fb923c',
      text: '#7c2d12'
    }
  }
];

const TemplatePicker = ({ selectedTemplate, onSelect }) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-1">Choose Template</h3>
        <p className="text-xs text-gray-500">Select a visual style for your ebook</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onSelect(template.id)}
            className={`template-card text-left ${
              selectedTemplate === template.id ? 'selected' : 'bg-white border-gray-200'
            }`}
          >
            {/* Mini Preview */}
            <div 
              className="h-24 rounded-lg mb-3 flex items-center justify-center"
              style={{ backgroundColor: template.colors.bg }}
            >
              <div className="text-center px-2">
                <div 
                  className="w-12 h-1 mx-auto mb-2 rounded"
                  style={{ backgroundColor: template.colors.accent }}
                />
                <div 
                  className="w-16 h-2 mx-auto rounded opacity-80"
                  style={{ backgroundColor: template.colors.text }}
                />
              </div>
            </div>
            
            {/* Template Info */}
            <h4 className="font-medium text-sm text-gray-900">{template.name}</h4>
            <p className="text-xs text-gray-500 mt-1">{template.description}</p>
            
            {selectedTemplate === template.id && (
              <div className="mt-2 flex items-center text-xs text-blue-600 font-medium">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Selected
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TemplatePicker;
