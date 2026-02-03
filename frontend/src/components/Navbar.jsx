// Navbar component
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const checkLogin = () => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  };

  useEffect(() => {
    // Check on mount and on every route change
    checkLogin();

    // Listen for storage changes (logout from other tabs)
    window.addEventListener('storage', checkLogin);
    return () => window.removeEventListener('storage', checkLogin);
  }, [location]); // Re-check whenever route changes

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <nav className="bg-gradient-to-r from-blue-700 to-blue-900 p-4 text-white shadow-lg">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <Link to="/" className="font-bold text-2xl hover:text-blue-100 transition">
          🏘️ Barangay Bolasi
        </Link>
        <div className="flex space-x-6 items-center">
          <Link to="/" className="hover:text-blue-100 transition font-medium">Home</Link>
          <Link to="/projects" className="hover:text-blue-100 transition font-medium">Projects</Link>
          {isLoggedIn ? (
            <>
              <Link to="/dashboard" className="hover:text-blue-100 transition font-medium">Dashboard</Link>
              <Link to="/upload" className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded transition font-medium text-sm">Upload</Link>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded transition font-medium text-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded transition font-medium">Official Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
