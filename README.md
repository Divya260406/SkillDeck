<<<<<<< HEAD
# SkillDeck Interview Platform

A comprehensive MERN stack interview platform where users take company-specific tests and companies view filtered candidate results.

## Prerequisites

Before running SkillDeck on your device, make sure you have:

1. **Node.js (v16 or higher)** - [Download from nodejs.org](https://nodejs.org/)
2. **MongoDB** - [Download MongoDB Community Server](https://www.mongodb.com/try/download/community)
3. **Git** - [Download from git-scm.com](https://git-scm.com/)

## Installation & Setup

### 1. Clone or Download the Project
```bash
# If using Git
git clone <your-repository-url>
cd skilldeck

# Or download and extract the ZIP file
```

### 2. Install Dependencies
```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 3. Start MongoDB
```bash
# Option 1: Start MongoDB as a service (recommended)
sudo systemctl start mongod    # Linux
brew services start mongodb    # macOS
net start MongoDB             # Windows

# Option 2: Start MongoDB manually
mongod --dbpath /path/to/your/data/directory

# Verify MongoDB is running
mongo --eval "db.stats()"
```

### 4. Configure Environment Variables
Create a `.env` file in the root directory:
```bash
# .env
MONGODB_URI=mongodb://localhost:27017/skilldeck
JWT_SECRET=your-secret-key-here
PORT=3000
```

### 5. Run the Application

#### Option A: Full-Stack Development Mode
```bash
# Start both backend and frontend simultaneously
npm run dev
```

#### Option B: Separate Terminal Method
```bash
# Terminal 1: Start Backend
npm start

# Terminal 2: Start Frontend (in a new terminal)
cd client
npm start
```

### 6. Access the Application
- **Frontend**: http://localhost:3000 (or http://localhost:3001 if backend uses 3000)
- **Backend API**: http://localhost:3000/api
- **MongoDB**: localhost:27017

## Demo Company Credentials

Use these credentials to test company login:

| Company | Email | Password |
|---------|-------|----------|
| TechCorp Solutions | hr@techcorp.com | techcorp123 |
| InnovateSoft | hr@innovatesoft.com | innovate123 |
| DataDriven Inc | hr@datadriven.com | datadriven123 |
| CodeMasters Ltd | hr@codemasters.com | codemasters123 |

## Project Structure
```
skilldeck/
├── server/                 # Backend (Express.js)
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── middleware/        # Authentication middleware
│   └── index.js          # Main server file
├── client/                # Frontend (React)
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── contexts/     # Context providers
│   │   └── utils/        # Utility functions
│   └── public/           # Static files
├── package.json          # Backend dependencies
└── README.md            # This file
```

## Available Scripts

### Backend Scripts
- `npm start` - Start the backend server
- `npm run dev` - Start backend with nodemon (auto-restart)

### Frontend Scripts (in client/ directory)
- `npm start` - Start React development server
- `npm run build` - Build for production
- `npm test` - Run tests

## Features

### For Users
- Register and create accounts
- Browse available companies
- Take company-specific tests (60 questions each)
- View detailed results and scores
- Responsive design for mobile and desktop

### For Companies
- Login with company credentials
- View all candidate results
- Filter candidates by test scores
- Set custom scoring criteria
- Export candidate data

### Test Categories
Each company test includes:
- **Aptitude Tests** (20 questions) - Logical reasoning and math
- **Technical Tests** (20 questions) - Technology and domain knowledge  
- **Coding Tests** (20 questions) - Programming concepts and problem-solving

## Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
ps aux | grep mongod

# Start MongoDB manually
mongod --dbpath /usr/local/var/mongodb

# Check MongoDB logs
tail -f /usr/local/var/log/mongodb/mongo.log
```

### Port Conflicts
If port 3000 is in use:
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or change port in .env file
PORT=3001
```

### React Build Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Production Deployment

### Build for Production
```bash
# Build React app
cd client
npm run build
cd ..

# The built files will be served by the Express server
```

### Environment Variables for Production
```bash
MONGODB_URI=mongodb://your-production-db-url
JWT_SECRET=your-super-secret-key
NODE_ENV=production
PORT=3000
```

## Database Schema

The application uses MongoDB with these collections:
- `users` - User accounts and profiles
- `companies` - Company information and criteria
- `questions` - Test questions for each company
- `testresults` - User test results and scores

## Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Ensure all prerequisites are installed
3. Verify MongoDB is running and accessible
4. Check the console for error messages

## License

This project is for educational purposes.
=======
# SkillDeck
>>>>>>> 4ea9c95bbefa294722aa135e154ed0d016c7b30f
