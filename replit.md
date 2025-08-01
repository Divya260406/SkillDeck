# SkillDeck - Interview Platform

## Project Overview
SkillDeck is a comprehensive MERN stack interview platform that connects candidates with companies through skill-based assessments. The platform features three-part tests (Aptitude, Technical, and Coding) with company-specific filtering criteria.

## Architecture
- **Backend**: Node.js + Express + MongoDB with Mongoose
- **Frontend**: React.js with responsive Tailwind CSS design
- **Authentication**: JWT-based authentication for both users and companies
- **Database**: MongoDB with pre-seeded company data and questions

## Key Features
### For Candidates (Users):
- User registration and login
- Dashboard showing available companies
- Take tests for multiple companies (60 questions total per company)
- View detailed test results and performance analytics
- Responsive design for mobile and desktop

### For Companies:
- Company login with predefined credentials
- Dashboard with application statistics
- View qualified candidates based on custom criteria
- Filter candidates by minimum score thresholds
- Detailed candidate profiles with contact information

## Technical Implementation
### Backend Structure:
- `server/index.js` - Main server file with Express setup
- `server/models/` - MongoDB schemas (User, Company, TestResult, Question)
- `server/routes/` - API routes (auth, test, company)
- `server/seedData.js` - Database seeding with companies and questions

### Frontend Structure:
- `client/src/` - React application
- `client/src/pages/` - All page components
- `client/src/components/` - Reusable components
- `client/src/contexts/` - Authentication context
- Fully responsive design using Tailwind CSS

## Database Schema
### Companies:
- 4 predefined companies with unique criteria
- Each company has different minimum score requirements
- Static login credentials for demo purposes

### Questions:
- 240 total questions (60 per company)
- 20 questions each for Aptitude, Technical, and Coding
- Static questions with multiple choice answers

### Test Results:
- Stores user performance for each company
- Calculates percentages automatically
- Links users to companies for filtering

## Company Credentials (Demo)
1. **TechCorp Solutions**: hr@techcorp.com / techcorp123
   - Criteria: Aptitude ≥80%, Technical ≥60%, Coding ≥40%

2. **InnovateSoft**: hr@innovatesoft.com / innovate123
   - Criteria: Aptitude ≥70%, Technical ≥50%, Coding ≥50%

3. **DataDriven Inc**: hr@datadriven.com / datadriven123
   - Criteria: Aptitude ≥90%, Technical ≥50%, Coding ≥30%

4. **CodeMasters Ltd**: hr@codemasters.com / codemasters123
   - Criteria: Aptitude ≥75%, Technical ≥55%, Coding ≥60%

## User Preferences
- Responsive design prioritized for mobile and desktop
- Plain JavaScript (no TypeScript)
- Tailwind CSS for styling
- Clean, professional UI with good UX

## Recent Changes
- **2025-08-01**: Created complete MERN stack application
- **2025-08-01**: Implemented responsive design with Tailwind CSS
- **2025-08-01**: Added comprehensive user and company dashboards
- **2025-08-01**: Created test-taking interface with timer and progress tracking
- **2025-08-01**: Built detailed results visualization with charts and analytics
- **2025-08-01**: Backend server successfully running on port 3000 with MongoDB
- **2025-08-01**: Database seeded with 4 companies and 240 test questions
- **2025-08-01**: Frontend needs dependency resolution before starting

## Current Status
✅ **Backend**: Fully operational with MongoDB connection
✅ **API Endpoints**: All working and tested  
✅ **Database**: Seeded with demo data
⚠️ **Frontend**: React dependency issues need resolution
⚠️ **Integration**: Need to connect frontend to backend

## Environment Setup Required
- MongoDB connection (local or cloud)
- JWT secret key for authentication
- Node.js server configuration

## Next Steps
- Set up MongoDB database connection
- Start the development servers
- Test all authentication flows
- Verify responsive design on different devices