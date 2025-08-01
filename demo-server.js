const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');

const app = express();
const PORT = 3000;
const JWT_SECRET = 'skilldeck-demo-secret';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'client/build')));

// In-memory demo data
const users = [];
const companies = [
  {
    id: '1',
    name: 'TechCorp Solutions',
    email: 'hr@techcorp.com',  
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password123
    criteria: { aptitude: 80, technical: 60, coding: 40 }
  },
  {
    id: '2',
    name: 'InnovateSoft',
    email: 'hr@innovatesoft.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password123  
    criteria: { aptitude: 70, technical: 50, coding: 50 }
  },
  {
    id: '3', 
    name: 'DataDriven Inc',
    email: 'hr@datadriven.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password123
    criteria: { aptitude: 90, technical: 50, coding: 30 }
  },
  {
    id: '4',
    name: 'CodeMasters Ltd', 
    email: 'hr@codemasters.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password123
    criteria: { aptitude: 75, technical: 55, coding: 60 }
  }
];
const testResults = [];

// Sample questions per company (simplified)
const questions = {
  '1': [ // TechCorp
    { id: 1, type: 'aptitude', question: 'What is 15 + 23?', options: ['35', '38', '40', '42'], correct: 1 },
    { id: 2, type: 'technical', question: 'What does HTML stand for?', options: ['HyperText Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlink Text Markup Language'], correct: 0 },
    { id: 3, type: 'coding', question: 'Which language is used for web development?', options: ['Python', 'JavaScript', 'C++', 'Java'], correct: 1 }
  ],
  '2': [ // InnovateSoft  
    { id: 4, type: 'aptitude', question: 'What is 20 * 4?', options: ['60', '70', '80', '90'], correct: 2 },
    { id: 5, type: 'technical', question: 'What is CSS used for?', options: ['Database Management', 'Styling Web Pages', 'Server Logic', 'Network Security'], correct: 1 },
    { id: 6, type: 'coding', question: 'Which is a JavaScript framework?', options: ['Laravel', 'Django', 'React', 'Spring'], correct: 2 }
  ]
};

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Check if user exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create user
    const user = {
      id: Date.now().toString(),
      name,
      email, 
      password: hashedPassword
    };
    users.push(user);

    // Generate token
    const token = jwt.sign({ userId: user.id }, JWT_SECRET);
    
    res.status(201).json({
      token,
      user: { id: user.id, name: user.name, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET);
    
    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/auth/company-login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const company = companies.find(c => c.email === email);
    if (!company) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // For demo, accept any password that contains the company name
    const companyName = company.name.toLowerCase().replace(/\s+/g, '');
    if (!password.toLowerCase().includes(companyName.slice(0, 8))) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ companyId: company.id }, JWT_SECRET);
    
    res.json({
      token,
      company: { id: company.id, name: company.name, email: company.email }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Test Routes  
app.get('/api/test/companies', (req, res) => {
  const publicCompanies = companies.map(c => ({
    id: c.id,
    name: c.name
  }));
  res.json(publicCompanies);
});

app.get('/api/test/questions/:companyId', (req, res) => {
  const { companyId } = req.params;
  const companyQuestions = questions[companyId] || [];
  res.json(companyQuestions);
});

// Demo endpoint to show backend is working
app.get('/api/demo-status', (req, res) => {
  res.json({
    status: 'running',
    message: 'SkillDeck Backend API is working!',
    companies: companies.length,
    users: users.length,
    timestamp: new Date().toISOString()
  });
});

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build/index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ SkillDeck Demo Server running on port ${PORT}`);
  console.log(`🌐 Frontend available at: http://localhost:${PORT}`);
  console.log(`🔗 API available at: http://localhost:${PORT}/api`);
  console.log(`📊 Demo status: http://localhost:${PORT}/api/demo-status`);
  console.log('\n🏢 Demo Company Credentials:');
  companies.forEach(c => {
    const simplePassword = c.name.toLowerCase().replace(/\s+/g, '').slice(0, 8) + '123';
    console.log(`   ${c.name}: ${c.email} / ${simplePassword}`);
  });
});