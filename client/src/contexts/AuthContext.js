import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userType = localStorage.getItem('userType');
    
    if (token && userType) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      if (userType === 'user') {
        const userData = localStorage.getItem('userData');
        if (userData) {
          setUser(JSON.parse(userData));
        }
      } else if (userType === 'company') {
        const companyData = localStorage.getItem('companyData');
        if (companyData) {
          setCompany(JSON.parse(companyData));
        }
      }
    }
    setLoading(false);
  }, []);

  const login = (token, userData, type) => {
    localStorage.setItem('token', token);
    localStorage.setItem('userType', type);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    
    if (type === 'user') {
      setUser(userData);
      localStorage.setItem('userData', JSON.stringify(userData));
    } else if (type === 'company') {
      setCompany(userData);
      localStorage.setItem('companyData', JSON.stringify(userData));
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userType');
    localStorage.removeItem('userData');
    localStorage.removeItem('companyData');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
    setCompany(null);
  };

  const value = {
    user,
    company,
    loading,
    login,
    logout,
    isAuthenticated: !!(user || company),
    userType: user ? 'user' : company ? 'company' : null
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};