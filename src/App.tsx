import { useState } from 'react';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Achievements from './pages/Achievements';
import Experience from './pages/Experience';
import Education from './pages/Education';
import AIGovernance from './pages/AIGovernance';
import Contact from './pages/Contact';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'achievements':
        return <Achievements />;
      case 'experience':
        return <Experience />;
      case 'education':
        return <Education />;
      case 'ai-governance':
        return <AIGovernance />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      {renderPage()}
    </div>
  );
}

export default App;
