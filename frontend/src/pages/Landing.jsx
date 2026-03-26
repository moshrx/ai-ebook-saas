import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import HowItWorks from '../components/sections/HowItWorks';
import Features from '../components/sections/Features';
import Templates from '../components/sections/Templates';
import PreviewPdf from '../components/sections/PreviewPdf';
import CTA from '../components/sections/CTA';

const Landing = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <PreviewPdf />
        <Templates />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Landing;
