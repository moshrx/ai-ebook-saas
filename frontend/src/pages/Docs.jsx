import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const Docs = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">Documentation</h1>
          
          <div className="prose prose-gray max-w-none">
            {/* Quick Start */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Quick Start</h2>
              <p className="text-gray-600 mb-4">
                Get your first ebook created in 3 simple steps:
              </p>
              <ol className="list-decimal list-inside space-y-3 text-gray-600 ml-4">
                <li>
                  <span className="font-medium text-gray-900">Add your content</span> — Paste your text 
                  or upload a file (PDF, TXT, or DOCX)
                </li>
                <li>
                  <span className="font-medium text-gray-900">Choose a template</span> — Pick from our 
                  professionally designed templates
                </li>
                <li>
                  <span className="font-medium text-gray-900">Download your ebook</span> — Export as a 
                  high-quality PDF
                </li>
              </ol>
            </section>

            {/* Content Formatting */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Content Formatting</h2>
              <p className="text-gray-600 mb-4">
                For best results, structure your content like this:
              </p>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-4 font-mono text-sm text-gray-700">
                <p className="font-bold">Your Book Title</p>
                <p className="text-gray-500 italic mb-3">By Author Name</p>
                <p className="font-semibold mt-2">Chapter 1: Introduction</p>
                <p className="mt-1">Your chapter content here...</p>
                <p className="font-semibold mt-3">Chapter 2: Next Topic</p>
                <p className="mt-1">More content...</p>
              </div>

              <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
                <li>Put your title on the first line</li>
                <li>Use &quot;Chapter X: Title&quot; format for chapters</li>
                <li>Separate paragraphs with blank lines</li>
                <li>Use bullet points (• or -) for lists</li>
              </ul>
            </section>

            {/* Templates */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Templates</h2>
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900">Clean Blue</h3>
                  <p className="text-sm text-gray-600">Professional and minimal design, perfect for business ebooks and reports.</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900">Dark Pro</h3>
                  <p className="text-sm text-gray-600">Modern dark theme, great for tech content and developer guides.</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900">Warm Editorial</h3>
                  <p className="text-sm text-gray-600">Elegant warm tones, ideal for novels and creative writing.</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900">Minimal Mono</h3>
                  <p className="text-sm text-gray-600">Monochrome layout for manuals, guides, and technical docs.</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900">Sunset Serif</h3>
                  <p className="text-sm text-gray-600">Warm editorial palette with refined serif typography.</p>
                </div>
              </div>
            </section>

            {/* Export Options */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Export Options</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
                <li><span className="font-medium">A4</span> — Standard international size</li>
                <li><span className="font-medium">US Letter</span> — Standard US size</li>
                <li><span className="font-medium">6&quot; x 9&quot;</span> — Common paperback size</li>
              </ul>
            </section>

            {/* Support */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Need Help?</h2>
              <p className="text-gray-600 mb-4">
                If you have questions or need assistance, feel free to reach out:
              </p>
              <a 
                href="mailto:peiwebstudio@gmail.com" 
                className="text-blue-600 hover:underline font-medium"
              >
                peiwebstudio@gmail.com
              </a>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Docs;
