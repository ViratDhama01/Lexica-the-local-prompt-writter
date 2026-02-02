
import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import PromptDemo from './components/PromptDemo';
import HistoryPanel from './components/HistoryPanel';
import AdminLogin from './components/AdminLogin';
import Reviews from './components/Reviews';
import secureStorage from './utils/secureStorage';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [history, setHistory] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [theme, setTheme] = useState('dark');

  // Load history from secureStorage on mount
  useEffect(() => {
    const savedHistory = secureStorage.getItem('promptHistory');
    if (savedHistory) {
      setHistory(savedHistory);
    }

    // Check system preference for theme initially if desired, 
    // but user requested "dark mode and light mode", let's default to dark (Liquid Glass)
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  // Save to secureStorage whenever history changes
  useEffect(() => {
    if (history.length > 0) {
      secureStorage.setItem('promptHistory', history);
    }
  }, [history]);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const clearHistory = () => {
    setHistory([]);
    secureStorage.removeItem('promptHistory');
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Hero onStart={() => setCurrentView('demo')} />;
      case 'demo':
        return <PromptDemo history={history} setHistory={setHistory} />;
      case 'reviews':
        return <Reviews />;
      case 'history':
        if (!isAuthenticated) {
          return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
        }
        return <HistoryPanel history={history} onClear={clearHistory} />;
      default:
        return <Hero onStart={() => setCurrentView('demo')} />;
    }
  };

  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main style={{ flex: 1, paddingTop: '100px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

export default App;
