import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../utils/api';

const TestResults = () => {
  // const { user } = useAuth();
  const location = useLocation();
  const [results, setResults] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showNewResult, setShowNewResult] = useState(false);

  const newResult = location.state?.newResult;
  const companyName = location.state?.companyName;

  const fetchResults = useCallback(async () => {
    try {
      const [resultsResponse, companiesResponse] = await Promise.all([
        api.get('/api/test/results'),
        api.get('/api/test/companies')
      ]);
      
      setResults(resultsResponse.data);
      setCompanies(companiesResponse.data);
    } catch (error) {
      setError('Failed to load test results');
      console.error('Results error:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchResults();
    if (newResult) {
      setShowNewResult(true);
      setTimeout(() => setShowNewResult(false), 5000);
    }
  }, [fetchResults, newResult]);

  const getCompanyName = (companyId) => {
    const company = companies.find(c => c._id === companyId);
    return company?.companyName || 'Unknown Company';
  };

  const getOverallScore = (scores) => {
    return Math.round((scores.aptitude.percentage + scores.technical.percentage + scores.coding.percentage) / 3);
  };

  const getScoreColor = (percentage) => {
    if (percentage >= 80) return 'text-green-600 bg-green-100';
    if (percentage >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getGrade = (percentage) => {
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B';
    if (percentage >= 60) return 'C';
    if (percentage >= 50) return 'D';
    return 'F';
  };

  if (loading) return <LoadingSpinner text="Loading your test results..." />;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
          Test Results
        </h1>
        <p className="text-lg text-gray-600">
          View your performance across all completed assessments
        </p>
      </div>

      {/* New Result Notification */}
      {showNewResult && newResult && (
        <div className="mb-8 bg-green-50 border border-green-200 rounded-xl p-6">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg className="h-8 w-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-3 flex-1">
              <h3 className="text-lg font-medium text-green-800">
                Test Completed Successfully!
              </h3>
              <p className="text-green-700 mt-1">
                Your test for {companyName} has been submitted. Here are your results:
              </p>
              <div className="mt-3 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-800">{newResult.aptitude.percentage}%</div>
                  <div className="text-sm text-green-600">Aptitude</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-800">{newResult.technical.percentage}%</div>
                  <div className="text-sm text-green-600">Technical</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-800">{newResult.coding.percentage}%</div>
                  <div className="text-sm text-green-600">Coding</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {/* Summary Stats */}
      {results.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-primary">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Tests Completed</p>
                <p className="text-3xl font-bold text-gray-900">{results.length}</p>
              </div>
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-success">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Average Score</p>
                <p className="text-3xl font-bold text-gray-900">
                  {Math.round(results.reduce((acc, result) => acc + getOverallScore(result.scores), 0) / results.length)}%
                </p>
              </div>
              <div className="w-12 h-12 bg-success rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-warning">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Best Score</p>
                <p className="text-3xl font-bold text-gray-900">
                  {Math.max(...results.map(result => getOverallScore(result.scores)))}%
                </p>
              </div>
              <div className="w-12 h-12 bg-warning rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3l14 0M5 9l14 0M5 15l14 0" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-info">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Best Grade</p>
                <p className="text-3xl font-bold text-gray-900">
                  {getGrade(Math.max(...results.map(result => getOverallScore(result.scores))))}
                </p>
              </div>
              <div className="w-12 h-12 bg-info rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {results.length === 0 ? (
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Test Results Yet</h3>
          <p className="text-gray-600 mb-6">
            You haven't completed any tests. Start taking assessments to see your results here.
          </p>
          <Link
            to="/dashboard"
            className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-secondary transition-colors"
          >
            Take Your First Test
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">Your Test History</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {results.map((result, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900">
                      {getCompanyName(result.companyId)}
                    </h3>
                    <p className="text-gray-600">
                      Completed on {new Date(result.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">
                      {getOverallScore(result.scores)}%
                    </div>
                    <div className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold ${getScoreColor(getOverallScore(result.scores))}`}>
                      Grade {getGrade(getOverallScore(result.scores))}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Detailed Scores</h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className={`text-lg font-bold ${getScoreColor(result.scores.aptitude.percentage).split(' ')[0]}`}>
                          {result.scores.aptitude.percentage}%
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          Aptitude ({result.scores.aptitude.correct}/10)
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                          <div 
                            className="bg-blue-500 h-2 rounded-full"
                            style={{ width: `${result.scores.aptitude.percentage}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="text-center">
                        <div className={`text-lg font-bold ${getScoreColor(result.scores.technical.percentage).split(' ')[0]}`}>
                          {result.scores.technical.percentage}%
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          Technical ({result.scores.technical.correct}/10)
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                          <div 
                            className="bg-green-500 h-2 rounded-full"
                            style={{ width: `${result.scores.technical.percentage}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="text-center">
                        <div className={`text-lg font-bold ${getScoreColor(result.scores.coding.percentage).split(' ')[0]}`}>
                          {result.scores.coding.percentage}%
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          Coding ({result.scores.coding.correct}/10)
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                          <div 
                            className="bg-purple-500 h-2 rounded-full"
                            style={{ width: `${result.scores.coding.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Total Questions:</span>
                      <span className="font-medium">20 (10 each section)</span>
                    </div>
                    <div className="flex items-center justify-between text-sm mt-1">
                      <span className="text-gray-500">Correct Answers:</span>
                      <span className="font-medium">
                        {result.scores.aptitude.correct + result.scores.technical.correct + result.scores.coding.correct}/60
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="mt-8 text-center">
        <Link
          to="/dashboard"
          className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-secondary transition-colors"
        >
          Take More Tests
        </Link>
      </div>
    </div>
  );
};

export default TestResults;