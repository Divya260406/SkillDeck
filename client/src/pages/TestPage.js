import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../utils/api';

const TestPage = () => {
  const { companyId } = useParams();
  const navigate = useNavigate();
  // const { user } = useAuth();
  
  const [questions, setQuestions] = useState({});
  const [currentSection, setCurrentSection] = useState('aptitude');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [timeLeft, setTimeLeft] = useState(3600); // 60 minutes
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);

  const sections = ['aptitude', 'technical', 'coding'];
  const sectionNames = {
    aptitude: 'Aptitude Test',
    technical: 'Technical Test',
    coding: 'Coding Test'
  };

  const fetchQuestions = useCallback(async () => {
    try {
      const [questionsResponse, companiesResponse] = await Promise.all([
        api.get(`/api/test/questions/${companyId}`),
        api.get('/api/test/companies')
      ]);
      
      setQuestions(questionsResponse.data);
      const company = companiesResponse.data.find(c => c._id === companyId);
      setCompanyName(company?.name || 'Unknown Company');
    } catch (error) {
      setError('Failed to load test questions');
      console.error('Test questions error:', error);
    } finally {
      setLoading(false);
    }
  }, [companyId]);

  const handleSubmit = useCallback(async () => {
    if (submitting) return;
    
    setSubmitting(true);
    try {
      const response = await api.post('/api/test/submit', {
        companyId,
        answers,
        timeSpent: 3600 - timeLeft
      });
      
      navigate('/results', { 
        state: { 
          results: response.data,
          companyName: companyName
        }
      });
    } catch (error) {
      setError('Failed to submit test');
      console.error('Submit error:', error);
      setSubmitting(false);
    }
  }, [submitting, companyId, answers, timeLeft, navigate, companyName]);

  useEffect(() => {
    fetchQuestions();
    // Start timer
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [fetchQuestions, handleSubmit]);

  const handleAnswerSelect = (questionId, answerIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const getCurrentQuestions = () => {
    return questions[currentSection] || [];
  };

  const getCurrentQuestion = () => {
    const sectionQuestions = getCurrentQuestions();
    return sectionQuestions[currentQuestionIndex];
  };

  const handleNext = () => {
    const sectionQuestions = getCurrentQuestions();
    if (currentQuestionIndex < sectionQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Move to next section
      const currentSectionIndex = sections.indexOf(currentSection);
      if (currentSectionIndex < sections.length - 1) {
        setCurrentSection(sections[currentSectionIndex + 1]);
        setCurrentQuestionIndex(0);
      } else {
        setShowConfirmSubmit(true);
      }
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    } else {
      // Move to previous section
      const currentSectionIndex = sections.indexOf(currentSection);
      if (currentSectionIndex > 0) {
        const prevSection = sections[currentSectionIndex - 1];
        setCurrentSection(prevSection);
        setCurrentQuestionIndex(questions[prevSection]?.length - 1 || 0);
      }
    }
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getTotalQuestions = () => {
    return Object.values(questions).reduce((total, sectionQuestions) => total + sectionQuestions.length, 0);
  };

  const getAnsweredQuestions = () => {
    return Object.keys(answers).length;
  };

  const getProgress = () => {
    const currentSectionIndex = sections.indexOf(currentSection);
    const totalQuestions = getTotalQuestions();
    let completedQuestions = 0;
    
    // Count completed questions from previous sections
    for (let i = 0; i < currentSectionIndex; i++) {
      completedQuestions += questions[sections[i]]?.length || 0;
    }
    
    // Add current question index
    completedQuestions += currentQuestionIndex;
    
    return Math.round((completedQuestions / totalQuestions) * 100);
  };

  if (loading) return <LoadingSpinner text="Loading test questions..." />;

  if (error) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <div className="bg-red-50 border border-red-200 rounded-lg p-8">
          <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h2 className="text-2xl font-bold text-red-900 mb-2">Error Loading Test</h2>
          <p className="text-red-700 mb-4">{error}</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = getCurrentQuestion();

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="mb-4 lg:mb-0">
            <h1 className="text-2xl font-bold text-gray-900">{companyName} - Assessment</h1>
            <p className="text-gray-600">
              {sectionNames[currentSection]} • Question {currentQuestionIndex + 1} of {getCurrentQuestions().length}
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{formatTime(timeLeft)}</div>
              <div className="text-xs text-gray-500">Time Remaining</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-success">{getAnsweredQuestions()}/{getTotalQuestions()}</div>
              <div className="text-xs text-gray-500">Answered</div>
            </div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progress</span>
            <span>{getProgress()}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${getProgress()}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Section Navigation */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <div className="flex flex-wrap gap-2">
          {sections.map((section, index) => {
            const isCompleted = sections.indexOf(currentSection) > index;
            const isCurrent = currentSection === section;
            
            return (
              <div
                key={section}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  isCurrent
                    ? 'bg-primary text-white'
                    : isCompleted
                    ? 'bg-success text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {isCompleted && (
                  <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
                {sectionNames[section]}
              </div>
            );
          })}
        </div>
      </div>

      {/* Question */}
      {currentQuestion && (
        <div className="bg-white rounded-xl shadow-md p-8 mb-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              {currentQuestion.question}
            </h2>
          </div>

          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <label
                key={index}
                className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors hover:bg-gray-50 ${
                  answers[currentQuestion._id] === index
                    ? 'border-primary bg-primary bg-opacity-5'
                    : 'border-gray-200'
                }`}
              >
                <input
                  type="radio"
                  name={`question-${currentQuestion._id}`}
                  value={index}
                  checked={answers[currentQuestion._id] === index}
                  onChange={() => handleAnswerSelect(currentQuestion._id, index)}
                  className="w-5 h-5 text-primary focus:ring-primary"
                />
                <span className="ml-3 text-gray-900">{option}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <button
            onClick={handlePrevious}
            disabled={currentSection === 'aptitude' && currentQuestionIndex === 0}
            className={`w-full sm:w-auto px-6 py-3 rounded-lg font-medium transition-colors ${
              currentSection === 'aptitude' && currentQuestionIndex === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Previous
          </button>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Section {sections.indexOf(currentSection) + 1} of {sections.length}
            </p>
          </div>

          {currentSection === 'coding' && currentQuestionIndex === getCurrentQuestions().length - 1 ? (
            <button
              onClick={() => setShowConfirmSubmit(true)}
              className="w-full sm:w-auto bg-success text-white px-6 py-3 rounded-lg font-medium hover:bg-green-600 transition-colors"
            >
              Finish Test
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="w-full sm:w-auto bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-secondary transition-colors"
            >
              Next
            </button>
          )}
        </div>
      </div>

      {/* Confirm Submit Modal */}
      {showConfirmSubmit && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Submit Test?</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to submit your test? You have answered {getAnsweredQuestions()} out of {getTotalQuestions()} questions.
              This action cannot be undone.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setShowConfirmSubmit(false)}
                className="flex-1 bg-gray-200 text-gray-700 px-4 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors"
              >
                Continue Test
              </button>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="flex-1 bg-success text-white px-4 py-3 rounded-lg font-medium hover:bg-green-600 transition-colors disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Submit Test'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestPage;