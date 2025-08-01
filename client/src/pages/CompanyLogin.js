import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../utils/api';

const CompanyLogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showCredentials, setShowCredentials] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/api/auth/company-login', formData);
      const { token, company } = response.data;
      
      login(token, company, 'company');
      navigate('/company-dashboard');
    } catch (error) {
      setError(error.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const companyCredentials = [
    { name: 'TechCorp Solutions', email: 'hr@techcorp.com', password: 'techcorp123' },
    { name: 'InnovateSoft', email: 'hr@innovatesoft.com', password: 'innovate123' },
    { name: 'DataDriven Inc', email: 'hr@datadriven.com', password: 'datadriven123' },
    { name: 'CodeMasters Ltd', email: 'hr@codemasters.com', password: 'codemasters123' }
  ];

  const handleCredentialClick = (email, password) => {
    setFormData({ email, password });
    setShowCredentials(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="mx-auto w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H9m0 0H7m2 0v-4a2 2 0 012-2h2a2 2 0 012 2v4z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Company Login</h2>
            <p className="text-gray-600 mt-2">Access your company dashboard</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Company Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent transition-colors"
                placeholder="Enter company email"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent transition-colors"
                placeholder="Enter password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 px-4 rounded-lg text-white font-medium transition-colors ${
                loading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-secondary hover:bg-blue-800'
              }`}
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                  Signing In...
                </div>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Demo Credentials Section */}
          <div className="mt-8">
            <button
              onClick={() => setShowCredentials(!showCredentials)}
              className="w-full text-center text-sm text-gray-500 hover:text-gray-700 border border-gray-300 rounded-lg py-2 transition-colors"
            >
              {showCredentials ? 'Hide' : 'Show'} Demo Company Credentials
            </button>

            {showCredentials && (
              <div className="mt-4 space-y-2">
                <p className="text-xs text-gray-500 text-center mb-3">Click any company to auto-fill credentials:</p>
                {companyCredentials.map((company, index) => (
                  <div
                    key={index}
                    onClick={() => handleCredentialClick(company.email, company.password)}
                    className="p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors border"
                  >
                    <div className="text-sm font-medium text-gray-900">{company.name}</div>
                    <div className="text-xs text-gray-600">{company.email}</div>
                    <div className="text-xs text-gray-500">Password: {company.password}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-8 text-center">
            <Link to="/login" className="text-sm text-gray-500 hover:text-gray-700">
              Are you a candidate? Login here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyLogin;