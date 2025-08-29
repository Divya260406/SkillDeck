const express = require('express');
const jwt = require('jsonwebtoken');
const Question = require('../models/Question');
const TestResult = require('../models/TestResult');
const Company = require('../models/Company');

const router = express.Router();

// Middleware to verify user token
const verifyUserToken = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    if (decoded.type !== 'user') {
      return res.status(403).json({ message: 'Access denied' });
    }
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Get all companies for users to select
router.get('/companies', verifyUserToken, async (req, res) => {
  try {
    const companies = await Company.find({}, { name: 1, _id: 1 });
    res.json(companies);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching companies', error: error.message });
  }
});

// Get questions for a specific company
router.get('/questions/:companyId', verifyUserToken, async (req, res) => {
  try {
    const { companyId } = req.params;
    
    const questions = await Question.find({ companyId }).select('-correctAnswer');
    
    // Group questions by type
    const groupedQuestions = {
      aptitude: questions.filter(q => q.type === 'aptitude'),
      technical: questions.filter(q => q.type === 'technical'),
      coding: questions.filter(q => q.type === 'coding')
    };

    res.json(groupedQuestions);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching questions', error: error.message });
  }
});

// Submit test results
router.post('/submit', verifyUserToken, async (req, res) => {
  try {
    const { companyId, answers } = req.body;
    const userId = req.userId;

    // Check if user has already taken this test
    const existingResult = await TestResult.findOne({ userId, companyId });
    if (existingResult) {
      return res.status(400).json({ message: 'Test already taken for this company' });
    }

    // Get all questions for this company
    const questions = await Question.find({ companyId });
    
    // Calculate scores
    const scores = {
      aptitude: { correct: 0, total: 20, percentage: 0 },
      technical: { correct: 0, total: 20, percentage: 0 },
      coding: { correct: 0, total: 20, percentage: 0 }
    };

    // Check answers
    questions.forEach(question => {
      const userAnswer = answers[question._id.toString()];
      if (userAnswer !== undefined && userAnswer === question.correctAnswer) {
        scores[question.type].correct++;
      }
    });

    // Calculate percentages
    Object.keys(scores).forEach(type => {
      scores[type].percentage = Math.round((scores[type].correct / scores[type].total) * 100);
    });

    // Save test result
    const testResult = new TestResult({
      userId,
      companyId,
      scores
    });

    await testResult.save();

    res.json({
      message: 'Test submitted successfully',
      scores: scores
    });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting test', error: error.message });
  }
});

// Get user's test results
router.get('/results', verifyUserToken, async (req, res) => {
  try {
    const userId = req.userId;
    
    const results = await TestResult.find({ userId })
      .populate('companyId', 'name')
      .sort({ createdAt: -1 });

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching results', error:   error.message });
  }
});

module.exports = router;