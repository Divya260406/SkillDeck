#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

// Set environment variables
process.env.MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/skilldeck';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'skilldeck-jwt-secret-dev';

console.log('🚀 Starting SkillDeck Interview Platform...\n');

// Start backend server
console.log('📡 Starting Backend Server on port 3000...');
const backend = spawn('node', ['server/index.js'], {
  stdio: 'inherit',
  env: { ...process.env },
  cwd: __dirname
});

backend.on('error', (error) => {
  console.error('❌ Backend Error:', error);
});

backend.on('close', (code) => {
  console.log(`🛑 Backend server exited with code ${code}`);
  process.exit(code);
});

// Handle process termination
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down SkillDeck...');
  backend.kill('SIGINT');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Terminating SkillDeck...');
  backend.kill('SIGTERM');
  process.exit(0);
});