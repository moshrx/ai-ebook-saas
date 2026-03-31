import { useEffect, useRef, useState } from 'react';

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef(null);

  const steps = [
    {
      number: '01',
      title: 'Upload Your Content',
      description: 'Paste your text directly or upload DOCX files. Our AI intelligently parses your content, identifying chapters, sections, and formatting automatically.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
      ),
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      features: ['DOCX support', 'Auto-parse chapters', 'Smart formatting']
    },
    {
      number: '02',
      title: 'Choose a Template',
      description: 'Select from professionally designed templates. Each template is crafted by designers and optimized for readability across all devices.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      ),
      color: 'from-violet-500 to-purple-500',
      bgColor: 'bg-violet-50',
      features: ['Modern designs', 'Customizable', 'Responsive layouts']
    },
    {
      number: '03',
      title: 'Customize & Preview',
      description: 'Fine-tune fonts, colors, and page sizes. See changes instantly with our real-time preview. Make it perfectly match your vision.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-50',
      features: ['Real-time preview', 'Font selection', 'Color themes']
    },
    {
      number: '04',
      title: 'Download PDF',
      description: 'Generate a professional PDF ready for publishing. High-quality output suitable for Amazon KDP, IngramSpark, or direct distribution.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 0 1 .707 .293l5.414 5.414a1 1 0 0 1 .293 .707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'bg-emerald-50',
      features: ['Print-ready PDF', 'Multiple sizes', 'High quality']
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <section id="how-it-works" ref={sectionRef} className="py-32 bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-violet-100/50 to-purple-100/50 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-gradient-to-br from-blue-100/50 to-cyan-100/50 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-violet-50 text-violet-700 text-sm font-semibold mb-4">
            Simple Process
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From manuscript to published ebook in four simple steps. 
            No technical skills required.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Step Cards */}
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div
                key={step.number}
                onClick={() => setActiveStep(index)}
                className={`group cursor-pointer p-6 rounded-2xl border-2 transition-all duration-300 ${
                  activeStep === index
                    ? 'bg-white border-violet-600 shadow-xl shadow-violet-500/10'
                    : 'bg-gray-50/50 border-transparent hover:bg-white hover:border-gray-200 hover:shadow-lg'
                }`}
              >
                <div className="flex items-start gap-5">
                  {/* Icon */}
                  <div className={`flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} ${step.bgColor} flex items-center justify-center text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                    {step.icon}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`text-sm font-bold ${activeStep === index ? 'text-violet-700' : 'text-gray-400'}`}>
                        {step.number}
                      </span>
                      <h3 className="text-xl font-bold text-gray-900">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {step.description}
                    </p>
                    
                    {/* Features */}
                    <div className="flex flex-wrap gap-2">
                      {step.features.map((feature) => (
                        <span
                          key={feature}
                          className={`text-xs font-medium px-3 py-1 rounded-full transition-colors ${
                            activeStep === index
                              ? 'bg-violet-50 text-violet-700'
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className={`flex-shrink-0 self-center transition-all duration-300 ${
                    activeStep === index ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
                  }`}>
                    <svg className="w-6 h-6 text-violet-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Visual Preview */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 shadow-2xl">
              {/* Glow Effect */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${steps[activeStep].color} rounded-3xl blur opacity-30 transition-all duration-500`} />
              
              {/* Content */}
              <div className="relative bg-gray-900 rounded-2xl overflow-hidden">
                {/* Mock UI */}
                <div className="bg-gray-800 border-b border-gray-700 px-4 py-3 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="ml-4 flex-1 text-center">
                    <span className="text-xs text-gray-400">PageBind Studio</span>
                  </div>
                </div>

                <div className="p-6">
                  {/* Step-specific preview */}
                  <div className="space-y-4">
                    {activeStep === 0 && (
                      <>
                        <div className="border-2 border-dashed border-gray-600 rounded-xl p-8 text-center">
                          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-violet-500/20 flex items-center justify-center">
                            <svg className="w-8 h-8 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                          </div>
                          <p className="text-gray-400 text-sm">Drop your file here or click to browse</p>
                        </div>
                        <div className="space-y-2">
                          <div className="h-2 bg-gray-700 rounded-full w-full" />
                          <div className="h-2 bg-gray-700 rounded-full w-5/6" />
                          <div className="h-2 bg-gray-700 rounded-full w-4/6" />
                        </div>
                      </>
                    )}

                    {activeStep === 1 && (
                      <div className="grid grid-cols-2 gap-3">
                        {[1, 2, 3, 4].map((i) => (
                          <div
                            key={i}
                            className={`aspect-square rounded-xl ${i === 1 ? 'ring-2 ring-violet-600' : ''} bg-gray-800 p-3`}
                          >
                            <div className="h-full bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg" />
                          </div>
                        ))}
                      </div>
                    )}

                    {activeStep === 2 && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                          <span className="text-gray-400 text-sm">Font</span>
                          <span className="text-white text-sm font-medium">Inter</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                          <span className="text-gray-400 text-sm">Page Size</span>
                          <span className="text-white text-sm font-medium">A4</span>
                        </div>
                        <div className="p-4 bg-gray-800 rounded-xl">
                          <div className="h-3 w-3/4 bg-violet-600 rounded mb-2" />
                          <div className="h-2 w-full bg-gray-700 rounded" />
                          <div className="h-2 w-5/6 bg-gray-700 rounded mt-1" />
                        </div>
                      </div>
                    )}

                    {activeStep === 3 && (
                      <>
                        <div className="flex justify-center mb-6">
                          <div className="w-32 aspect-[3/4] bg-white rounded shadow-xl p-3 transform rotate-6">
                            <div className="h-2 w-12 bg-gradient-to-r from-violet-600 to-purple-600 rounded mb-2" />
                            <div className="h-1 w-full bg-gray-200 rounded mb-1" />
                            <div className="h-1 w-full bg-gray-200 rounded mb-1" />
                            <div className="h-1 w-2/3 bg-gray-200 rounded" />
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <div className="flex-1 h-10 bg-violet-600 rounded-lg flex items-center justify-center">
                            <span className="text-white text-sm font-medium">Download PDF</span>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="px-6 pb-6">
                  <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-violet-600 to-purple-600 transition-all duration-500"
                      style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-violet-600 to-purple-600 rounded-2xl rotate-12 opacity-20 blur-xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full opacity-20 blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
