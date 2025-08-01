import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const { user, company, logout, isAuthenticated, userType } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-white shadow-lg border-b">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-gray-800">SkillDeck</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {!isAuthenticated ? (
              <>
                <Link 
                  to="/login" 
                  className="text-gray-600 hover:text-primary transition-colors"
                >
                  User Login
                </Link>
                <Link 
                  to="/register" 
                  className="text-gray-600 hover:text-primary transition-colors"
                >
                  Register
                </Link>
                <Link 
                  to="/company-login" 
                  className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-secondary transition-colors"
                >
                  Company Login
                </Link>
              </>
            ) : (
              <>
                {userType === 'user' && (
                  <>
                    <Link 
                      to="/dashboard" 
                      className="text-gray-600 hover:text-primary transition-colors"
                    >
                      Dashboard
                    </Link>
                    <Link 
                      to="/results" 
                      className="text-gray-600 hover:text-primary transition-colors"
                    >
                      My Results
                    </Link>
                    <span className="text-gray-600">
                      Welcome, {user?.username}
                    </span>
                  </>
                )}
                {userType === 'company' && (
                  <>
                    <Link 
                      to="/company-dashboard" 
                      className="text-gray-600 hover:text-primary transition-colors"
                    >
                      Dashboard
                    </Link>
                    <span className="text-gray-600">
                      {company?.name}
                    </span>
                  </>
                )}
                <button 
                  onClick={handleLogout}
                  className="bg-danger text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-600 hover:text-primary focus:outline-none focus:text-primary"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-3">
              {!isAuthenticated ? (
                <>
                  <Link 
                    to="/login" 
                    className="text-gray-600 hover:text-primary transition-colors px-2 py-1"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    User Login
                  </Link>
                  <Link 
                    to="/register" 
                    className="text-gray-600 hover:text-primary transition-colors px-2 py-1"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Register
                  </Link>
                  <Link 
                    to="/company-login" 
                    className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-secondary transition-colors text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Company Login
                  </Link>
                </>
              ) : (
                <>
                  {userType === 'user' && (
                    <>
                      <div className="px-2 py-1 text-gray-600 font-medium">
                        Welcome, {user?.username}
                      </div>
                      <Link 
                        to="/dashboard" 
                        className="text-gray-600 hover:text-primary transition-colors px-2 py-1"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Dashboard
                      </Link>
                      <Link 
                        to="/results" 
                        className="text-gray-600 hover:text-primary transition-colors px-2 py-1"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        My Results
                      </Link>
                    </>
                  )}
                  {userType === 'company' && (
                    <>
                      <div className="px-2 py-1 text-gray-600 font-medium">
                        {company?.name}
                      </div>
                      <Link 
                        to="/company-dashboard" 
                        className="text-gray-600 hover:text-primary transition-colors px-2 py-1"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Dashboard
                      </Link>
                    </>
                  )}
                  <button 
                    onClick={handleLogout}
                    className="bg-danger text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors text-left"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;