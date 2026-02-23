// Main App component with routing - Alternative simpler approach
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/officials/Login';
import Signup from './pages/officials/Signup';
import Dashboard from './pages/officials/Dashboard';
import ProjectUpload from './pages/officials/ProjectUpload';
import Verification from './pages/officials/Verification';
import About from './pages/officials/About';
import Home from './pages/officials/Home';


const AppContent = () => {
  const location = useLocation();
  const hideNavbar = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>

        <Route path="/" element={<Login />} /> 

        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload" element={<ProjectUpload />} />
        <Route path="/verify" element={<Verification />} />

        <Route path="/home" element={<Home />} />


      </Routes>
    </>
  );
};

const App = () => (
  <Router>
    <AppContent />
  </Router>
);

export default App;