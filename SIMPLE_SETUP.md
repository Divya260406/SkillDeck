# SkillDeck - Super Simple Setup

## Install Prerequisites
1. **Node.js** from [nodejs.org](https://nodejs.org/)
2. **MongoDB** from [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)

## Install Dependencies
```bash
# Install backend
npm install

# Install frontend
cd client
npm install
cd ..
```

## Run in 3 Simple Steps

### Terminal 1: Start MongoDB
```bash
# Create data folder (first time only)
mkdir data

# Start MongoDB
mongod --dbpath data
```

### Terminal 2: Start Backend  
```bash
# Use npm start for backend
npm start
```

### Terminal 3: Start Frontend
```bash
# Go to client and use npm start
cd client
npm start
```

## Open Your App
Browser opens automatically to **http://localhost:3001**

## Demo Company Logins
- **TechCorp**: hr@techcorp.com / techcorp123
- **InnovateSoft**: hr@innovatesoft.com / innovate123
- **DataDriven**: hr@datadriven.com / datadriven123
- **CodeMasters**: hr@codemasters.com / codemasters123

## That's It!
- Terminal 1: MongoDB database
- Terminal 2: Backend server (`npm start`)
- Terminal 3: Frontend React app (`npm start`)

Both frontend and backend use `npm start` - exactly what you wanted!