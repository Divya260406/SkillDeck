// Set environment variables for development
process.env.MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/skilldeck';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'skilldeck-jwt-secret-dev';

// Import and run the server
require('./server/index.js');