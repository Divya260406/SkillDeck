const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client/build')));

// MongoDB connection with better error handling
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/skilldeck';
console.log('Connecting to MongoDB:', MONGODB_URI);

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('✅ Connected to MongoDB successfully');
}).catch(error => {
  console.error('MongoDB connection error:', error);
  console.log('Make sure MongoDB is running locally on port 27017');
  console.log('You can start MongoDB using: mongod --dbpath /path/to/data');
  // Continue running even if DB connection fails initially
});

// Models
const User = require('./models/User');
const Company = require('./models/Company');
const TestResult = require('./models/TestResult');
const Question = require('./models/Question');

// Routes
const authRoutes = require('./routes/auth');
const testRoutes = require('./routes/test');
const companyRoutes = require('./routes/company');

app.use('/api/auth', authRoutes);
app.use('/api/test', testRoutes);
app.use('/api/company', companyRoutes);

// Serve React app for any non-API routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build/index.html'));
});

// Initialize database with seed data
const seedDatabase = require('./seedData');

mongoose.connection.once('open', async () => {
  console.log('✅ Connected to MongoDB successfully');
  console.log('🌱 Seeding database with demo data...');
  await seedDatabase();
  console.log('🚀 Server is ready!');
});

mongoose.connection.on('error', (error) => {
  console.error('❌ MongoDB connection error:', error);
});

mongoose.connection.on('disconnected', () => {
  console.log('📡 MongoDB disconnected');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});