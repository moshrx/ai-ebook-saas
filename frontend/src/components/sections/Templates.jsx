const Templates = () => {
  const templates = [
    {
      name: 'Dark Pro',
      description: 'Modern dark theme perfect for technical books and professional publications',
      style: 'dark',
      accent: 'from-violet-500 to-purple-500',
      pages: '120+ pages',
      features: ['Dark background', 'Violet accents', 'Code-friendly'],
    },
    {
      name: 'Clean Blue',
      description: 'Minimalist design with calming blue tones for general reading',
      style: 'light',
      accent: 'from-blue-500 to-cyan-500',
      pages: '80+ pages',
      features: ['Clean layout', 'Blue accents', 'Easy reading'],
    },
    {
      name: 'Warm Editorial',
      description: 'Elegant warm tones ideal for novels and creative writing',
      style: 'warm',
      accent: 'from-amber-500 to-orange-500',
      pages: '200+ pages',
      features: ['Warm colors', 'Serif fonts', 'Classic feel'],
    },
    {
      name: 'Minimal Mono',
      description: 'Monochrome layout for manuals, guides, and technical docs',
      style: 'light',
      accent: 'from-gray-800 to-gray-500',
      pages: '90+ pages',
      features: ['Monochrome', 'Monospace', 'Minimal layout'],
    },
    {
      name: 'Sunset Serif',
      description: 'Warm editorial palette with refined typography',
      style: 'warm',
      accent: 'from-orange-500 to-amber-500',
      pages: '140+ pages',
      features: ['Warm palette', 'Serif headers', 'Soft contrast'],
    },
  ];

  return (
    <section id="templates" className="py-32 bg-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-violet-50 text-violet-700 text-sm font-semibold mb-4">
            Templates
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Choose Your Style
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Professionally designed templates for every type of publication.
          </p>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {templates.map((template) => (
            <div
              key={template.name}
              className="group relative bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 hover:border-gray-200 transition-all duration-300 hover:shadow-2xl hover:shadow-gray-200/50"
            >
              {/* Preview */}
              <div className="aspect-[4/3] relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${
                  template.style === 'dark' ? 'from-gray-900 to-gray-800' :
                  template.style === 'light' ? 'from-blue-50 to-white' :
                  'from-amber-50 to-orange-50'
                }`} />
                
                {/* Book Mockup */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={`relative w-32 aspect-[3/4] rounded-lg shadow-2xl transform group-hover:scale-105 group-hover:rotate-3 transition-all duration-500 ${
                    template.style === 'dark' ? 'bg-gray-800' :
                    template.style === 'light' ? 'bg-white' :
                    'bg-white'
                  }`}>
                    {/* Cover */}
                    <div className={`absolute inset-0 rounded-lg bg-gradient-to-br ${template.accent} opacity-90`} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-white">
                      <div className="w-12 h-1 bg-white/30 rounded mb-3" />
                      <div className="w-16 h-1 bg-white/20 rounded" />
                    </div>
                    {/* Pages */}
                    <div className={`absolute -right-1 top-2 bottom-2 w-2 ${
                      template.style === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
                    } rounded-r`} />
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900">{template.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${template.accent} text-white`}>
                    {template.pages}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-4">
                  {template.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {template.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-gray-100 text-gray-600"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-4">More templates coming soon</p>
          <a
            href="/app"
            className="inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 rounded-2xl shadow-xl shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-105 transition-all duration-300"
          >
            Try All Templates
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Templates;
