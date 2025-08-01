const mongoose = require('mongoose');

const testResultSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  companyId: {
    type: String,
    ref: 'Company',
    required: true
  },
  scores: {
    aptitude: {
      correct: { type: Number, required: true },
      total: { type: Number, default: 20 },
      percentage: { type: Number, required: true }
    },
    technical: {
      correct: { type: Number, required: true },
      total: { type: Number, default: 20 },
      percentage: { type: Number, required: true }
    },
    coding: {
      correct: { type: Number, required: true },
      total: { type: Number, default: 20 },
      percentage: { type: Number, required: true }
    }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('TestResult', testResultSchema);