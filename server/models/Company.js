const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
  _id: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  criteria: {
    aptitude: {
      type: Number,
      required: true
    },
    technical: {
      type: Number,
      required: true
    },
    coding: {
      type: Number,
      required: true
    }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Company', companySchema);