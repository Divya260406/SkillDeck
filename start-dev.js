const { spawn } = require('child_process');
const path = require('path');

// Set environment variables
process.env.MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/skilldeck';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'skilldeck-jwt-secret-dev';

console.log('🚀 Starting SkillDeck Full-Stack Application...\n');

// Start backend
console.log('📡 Starting Backend Server on port 3000...');
const backend = spawn('node', ['server/index.js'], {
  stdio: ['ignore', 'pipe', 'pipe'],
  env: { ...process.env },
  cwd: __dirname
});

backend.stdout.on('data', (data) => {
  process.stdout.write(`[BACKEND] ${data}`);
});

backend.stderr.on('data', (data) => {
  process.stderr.write(`[BACKEND] ${data}`);
});

// Wait for backend to start, then start frontend
setTimeout(() => {
  console.log('⚛️  Starting React Frontend...');
  const frontend = spawn('npm', ['start'], {
    cwd: path.join(__dirname, 'client'),
    stdio: ['ignore', 'pipe', 'pipe'],
    env: { 
      ...process.env, 
      PORT: '5173',
      BROWSER: 'none',
      REACT_APP_API_URL: 'http://localhost:3000'
    }
  });

  frontend.stdout.on('data', (data) => {
    process.stdout.write(`[FRONTEND] ${data}`);
  });

  frontend.stderr.on('data', (data) => {
    process.stderr.write(`[FRONTEND] ${data}`);
  });

  frontend.on('close', (code) => {
    console.log(`🛑 Frontend exited with code ${code}`);
  });

  // Handle process termination
  process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down SkillDeck...');
    frontend.kill('SIGINT');
    backend.kill('SIGINT');
    process.exit(0);
  });

}, 3000);

backend.on('close', (code) => {
  console.log(`🛑 Backend exited with code ${code}`);
  process.exit(code);
});