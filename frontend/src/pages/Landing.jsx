import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import HowItWorks from '../components/sections/HowItWorks';
import Features from '../components/sections/Features';
import Templates from '../components/sections/Templates';
import CTA from '../components/sections/CTA';

const Landing = ({ onStartCreating }) => {
  return (
    <div className="min-h-screen bg-white">
      <Header onStartCreating={onStartCreating} />
      <main>
        <Hero onStartCreating={onStartCreating} />
        <HowItWorks />
        <Features />
        <Templates />
        <CTA onStartCreating={onStartCreating} />
      </main>
      <Footer />
    </div>
  );
};

export default Landing;
