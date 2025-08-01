const { spawn } = require('child_process');
const path = require('path');

console.log('⚛️  Starting React Frontend on port 5173...');

const frontend = spawn('npm', ['start'], {
  cwd: path.join(__dirname, 'client'),
  stdio: 'inherit',
  env: { 
    ...process.env, 
    PORT: '5173',
    BROWSER: 'none',
    REACT_APP_API_URL: 'http://localhost:3000'
  }
});

frontend.on('error', (error) => {
  console.error('❌ Frontend Error:', error);
});

frontend.on('close', (code) => {
  console.log(`🛑 Frontend server exited with code ${code}`);
});

process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down frontend...');
  frontend.kill('SIGINT');
  process.exit(0);
});