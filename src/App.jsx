import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './Pages/Home';
import ClubAutomationProject from './Pages/Appscript';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/case-study/club-automation" element={<ClubAutomationProject />} />
        {/* Backward compatibility with existing route */}
        <Route path="/Pages/Appscript.jsx" element={<ClubAutomationProject />} />
      </Routes>
    </Router>
  );
}

export default App;
