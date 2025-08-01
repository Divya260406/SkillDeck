const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  companyId: {
    type: String,
    ref: 'Company',
    required: true
  },
  type: {
    type: String,
    enum: ['aptitude', 'technical', 'coding'],
    required: true
  },
  question: {
    type: String,
    required: true
  },
  options: [{
    type: String,
    required: true
  }],
  correctAnswer: {
    type: Number,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Question', questionSchema);