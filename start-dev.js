const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting SkillDeck Development Servers...\n');

// Set environment variables
process.env.MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/skilldeck';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'skilldeck-jwt-secret-key-development-only';

// Start backend server
console.log('📡 Starting Backend Server (Port 3000)...');
const backend = spawn('node', ['server/index.js'], {
  stdio: 'pipe',
  env: { ...process.env }
});

backend.stdout.on('data', (data) => {
  console.log(`[BACKEND] ${data}`);
});

backend.stderr.on('data', (data) => {
  console.error(`[BACKEND ERROR] ${data}`);
});

// Start frontend server after a delay
setTimeout(() => {
  console.log('⚛️  Starting Frontend Server (Port 3001)...');
  const frontend = spawn('npm', ['start'], {
    cwd: path.join(__dirname, 'client'),
    stdio: 'pipe',
    env: { ...process.env, PORT: '3001' }
  });

  frontend.stdout.on('data', (data) => {
    console.log(`[FRONTEND] ${data}`);
  });

  frontend.stderr.on('data', (data) => {
    console.error(`[FRONTEND ERROR] ${data}`);
  });

  frontend.on('close', (code) => {
    console.log(`Frontend server exited with code ${code}`);
  });
}, 3000);

backend.on('close', (code) => {
  console.log(`Backend server exited with code ${code}`);
});

// Handle process termination
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down servers...');
  process.exit();
});