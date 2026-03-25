import { useState } from 'react';
import Landing from './pages/Landing';
import Home from './pages/Home';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');

  const navigateToApp = () => {
    setCurrentPage('app');
    window.scrollTo(0, 0);
  };

  const navigateToLanding = () => {
    setCurrentPage('landing');
    window.scrollTo(0, 0);
  };

  // Handle browser back button
  window.onpopstate = () => {
    if (currentPage === 'app') {
      navigateToLanding();
    }
  };

  return (
    <>
      {currentPage === 'landing' ? (
        <Landing onStartCreating={navigateToApp} />
      ) : (
        <Home onBackToHome={navigateToLanding} />
      )}
    </>
  );
}

export default App;
