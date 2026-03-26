import React, { useState } from 'react';

const UploadZone = ({ onTextChange, text }) => {
  const [showGuidelines, setShowGuidelines] = useState(false);

  const insertExample = () => {
    const example = `The Complete Guide to Mindful Living

A Practical Approach to Finding Peace in a Busy World

By Dr. Sarah Mitchell

Chapter 1: Understanding Mindfulness

The Modern Challenge

In today's fast-paced world, finding moments of peace can seem impossible. We're constantly bombarded with notifications, deadlines, and endless to-do lists. This section explores why mindfulness has become essential for mental wellbeing in the 21st century.

Research shows that chronic stress affects nearly 80% of adults, leading to decreased productivity, health issues, and strained relationships. Mindfulness offers a scientifically-proven way to reclaim control over our mental state.

What is Mindfulness?

Mindfulness is the practice of being fully present and engaged in the current moment, without judgment. It's not about emptying your mind or achieving a state of eternal calm—rather, it's about observing your thoughts and feelings with curiosity and acceptance.

Key aspects of mindfulness include:
• Paying attention to the present moment
• Observing thoughts without getting caught up in them
• Cultivating awareness of bodily sensations
• Practicing non-judgmental acceptance

Chapter 2: Getting Started

Creating Your Practice Space

Your environment plays a crucial role in developing a consistent mindfulness practice. You don't need a dedicated meditation room—just a quiet corner where you can sit comfortably without distractions.

Consider these elements for your practice space:
- A comfortable cushion or chair
- Soft, natural lighting if possible
- Minimal clutter and distractions
- Maybe a plant or calming object to focus on

The First Week: Building the Habit

Starting small is key to building a sustainable practice. Begin with just 5 minutes daily rather than attempting hour-long sessions that quickly feel overwhelming.

Day 1-2: Simply sit and observe your breath
Day 3-4: Notice when your mind wanders and gently return focus
Day 5-7: Begin exploring body scan techniques`;

    onTextChange(example);
  };

  return (
    <div className="w-full">
      {/* Content Guidelines Toggle */}
      <div className="mb-4">
        <button
          onClick={() => setShowGuidelines(!showGuidelines)}
          className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          <svg 
            className={`w-4 h-4 transition-transform ${showGuidelines ? 'rotate-180' : ''}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
          📖 How to Format Your Content for Best Results
        </button>
        
        {showGuidelines && (
          <div className="mt-3 p-4 bg-blue-50 rounded-lg border border-blue-100 text-sm text-gray-700 space-y-3">
            <p className="font-medium text-blue-900">Follow these guidelines to ensure your ebook looks professional:</p>
            
            <div className="space-y-2">
              <div className="flex gap-2">
                <span className="text-blue-600 font-bold">1.</span>
                <div>
                  <span className="font-medium">Title Format:</span> Put your main title on the first line. Add a subtitle on the next line if you have one.
                </div>
              </div>
              
              <div className="flex gap-2">
                <span className="text-blue-600 font-bold">2.</span>
                <div>
                  <span className="font-medium">Author Name:</span> Include "By Author Name" after the title/subtitle.
                </div>
              </div>
              
              <div className="flex gap-2">
                <span className="text-blue-600 font-bold">3.</span>
                <div>
                  <span className="font-medium">Chapter Structure:</span> Use clear chapter headers like:
                  <ul className="list-disc ml-5 mt-1 text-gray-600">
                    <li>"Chapter 1: Chapter Title"</li>
                    <li>"CHAPTER ONE - Chapter Title"</li>
                    <li>"1. Chapter Title"</li>
                  </ul>
                </div>
              </div>
              
              <div className="flex gap-2">
                <span className="text-blue-600 font-bold">4.</span>
                <div>
                  <span className="font-medium">Section Headers:</span> Use short, clear headings within chapters (5-8 words works best).
                </div>
              </div>
              
              <div className="flex gap-2">
                <span className="text-blue-600 font-bold">5.</span>
                <div>
                  <span className="font-medium">Paragraphs:</span> Separate paragraphs with blank lines. Keep paragraphs focused on one idea.
                </div>
              </div>
              
              <div className="flex gap-2">
                <span className="text-blue-600 font-bold">6.</span>
                <div>
                  <span className="font-medium">Lists:</span> Use bullet points (•) or dashes (-) for lists. Numbered lists work great for step-by-step instructions.
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-blue-200">
              <p className="text-xs text-blue-800">
                <span className="font-medium">💡 Pro Tip:</span> Our AI works best with content from ChatGPT, Claude, or other AI tools that follow this structure. 
                <button 
                  onClick={insertExample}
                  className="underline hover:text-blue-900 ml-1"
                >
                  Click here to see an example
                </button>
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <textarea
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          placeholder="Paste your AI-generated text here...&#10;&#10;Tip: Structure your content with clear chapter headings for the best formatting results.&#10;&#10;Example:&#10;Chapter 1: Introduction&#10;&#10;This is the content of your ebook.&#10;&#10;Chapter 2: Next Topic&#10;&#10;More content here..."
          className="w-full h-64 p-4 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm leading-relaxed"
        />
        <p className="text-xs text-gray-500">
          💡 <span className="font-medium">Tip:</span> For best results, paste text with clear chapter headings and section breaks. 
          <button 
            onClick={insertExample}
            className="text-blue-600 hover:text-blue-700 underline ml-1"
          >
            Insert example
          </button>
        </p>
      </div>
    </div>
  );
};

export default UploadZone;
