import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">About Us</h1>
          
          <div className="prose prose-gray max-w-none">
            <p className="text-lg text-gray-600 mb-6">
              PageBind was created with a simple mission: to make professional ebook creation 
              accessible to everyone. We believe that great content deserves great presentation, 
              and you shouldn&apos;t need design skills or expensive software to achieve it.
            </p>

            <p className="text-gray-600 mb-6">
              Our AI-powered platform takes your text—whether it&apos;s from ChatGPT, Claude, or 
              your own writing—and transforms it into beautifully formatted ebooks. With 
              professional templates and intelligent formatting, you can go from draft to 
              publication-ready PDF in minutes.
            </p>

            <p className="text-gray-600 mb-6">
              Whether you&apos;re an author publishing your first novel, a business creating 
              training materials, or a content creator sharing your expertise, PageBind 
              helps you present your work professionally without the hassle.
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mt-8">
              <p className="text-gray-600">
                Built with ❤️ by <span className="font-semibold text-gray-900">Mohammed</span>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
