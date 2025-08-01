const express = require('express');
const jwt = require('jsonwebtoken');
const TestResult = require('../models/TestResult');
const User = require('../models/User');
const Company = require('../models/Company');

const router = express.Router();

// Middleware to verify company token
const verifyCompanyToken = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    if (decoded.type !== 'company') {
      return res.status(403).json({ message: 'Access denied' });
    }
    req.companyId = decoded.companyId;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Get filtered candidates based on company criteria
router.get('/candidates', verifyCompanyToken, async (req, res) => {
  try {
    const companyId = req.companyId;
    
    // Get company criteria
    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    // Find test results for this company
    const testResults = await TestResult.find({ companyId })
      .populate('userId', 'username email contactNumber linkedinId');

    // Filter candidates based on criteria
    const qualifiedCandidates = testResults.filter(result => {
      return (
        result.scores.aptitude.percentage >= company.criteria.aptitude &&
        result.scores.technical.percentage >= company.criteria.technical &&
        result.scores.coding.percentage >= company.criteria.coding
      );
    });

    // Format response
    const candidates = qualifiedCandidates.map(result => ({
      id: result.userId._id,
      name: result.userId.username,
      email: result.userId.email,
      contactNumber: result.userId.contactNumber,
      linkedinId: result.userId.linkedinId,
      scores: result.scores,
      testDate: result.createdAt
    }));

    res.json({
      company: {
        name: company.name,
        criteria: company.criteria
      },
      totalApplicants: testResults.length,
      qualifiedCandidates: candidates.length,
      candidates
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching candidates', error: error.message });
  }
});

// Get company dashboard stats
router.get('/dashboard', verifyCompanyToken, async (req, res) => {
  try {
    const companyId = req.companyId;
    
    const company = await Company.findById(companyId);
    const totalApplicants = await TestResult.countDocuments({ companyId });
    
    const testResults = await TestResult.find({ companyId });
    const qualifiedCount = testResults.filter(result => {
      return (
        result.scores.aptitude.percentage >= company.criteria.aptitude &&
        result.scores.technical.percentage >= company.criteria.technical &&
        result.scores.coding.percentage >= company.criteria.coding
      );
    }).length;

    res.json({
      company: {
        name: company.name,
        criteria: company.criteria
      },
      stats: {
        totalApplicants,
        qualifiedCandidates: qualifiedCount,
        rejectedCandidates: totalApplicants - qualifiedCount
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching dashboard', error: error.message });
  }
});

module.exports = router;