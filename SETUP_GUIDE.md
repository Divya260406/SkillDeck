# 🚀 How to Run SkillDeck on Your Device

## Quick Start (5 minutes)

### 1. Download Required Software
- **Node.js**: Download from [nodejs.org](https://nodejs.org/) (choose LTS version)
- **MongoDB**: Download from [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)

### 2. Download the Project
- Download this project as ZIP or clone it
- Extract to a folder like `C:\SkillDeck` or `~/SkillDeck`

### 3. Install Dependencies
Open terminal/command prompt in the project folder:
```bash
# Install backend packages
npm install

# Install frontend packages  
cd client
npm install
cd ..
```

### 4. Start MongoDB
**Windows:**
```cmd
# Start MongoDB service
net start MongoDB

# Or run manually
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath "C:\data\db"
```

**Mac:**
```bash
# If installed via Homebrew
brew services start mongodb-community

# Or run manually
mongod --dbpath /usr/local/var/mongodb
```

**Linux:**
```bash
# Start MongoDB service
sudo systemctl start mongod

# Or run manually
mongod --dbpath /var/lib/mongodb
```

### 5. Run the Application
```bash
# Start both backend and frontend
npm run dev
```

### 6. Open in Browser
- Go to: **http://localhost:3000**
- The app will load automatically!

## Demo Login Credentials

### Company Logins:
- **TechCorp**: hr@techcorp.com / techcorp123
- **InnovateSoft**: hr@innovatesoft.com / innovate123  
- **DataDriven**: hr@datadriven.com / datadriven123
- **CodeMasters**: hr@codemasters.com / codemasters123

### User Registration:
- Click "Register" to create a new user account
- Use any email and password

## Troubleshooting

### "MongoDB connection error"
1. Make sure MongoDB is installed and running
2. Try: `mongod --version` to check installation
3. Windows: Check Windows Services for "MongoDB"
4. Mac/Linux: Try `sudo systemctl status mongod`

### "Port 3000 already in use"
1. Close other applications using port 3000
2. Or change port in `server/index.js`: `const PORT = 3001;`

### "npm install failed"
1. Update Node.js to latest version
2. Clear cache: `npm cache clean --force`
3. Delete `node_modules` folder and run `npm install` again

### "React app won't start"
1. Go to client folder: `cd client`
2. Run: `npm install --legacy-peer-deps`
3. Run: `npm start`

## What You'll See

1. **Home Page**: Welcome screen with login/register options
2. **User Dashboard**: Available companies to take tests
3. **Test Interface**: 60 questions per company with timer
4. **Results Page**: Detailed scores and performance
5. **Company Dashboard**: View all candidate results (when logged in as company)

## File Structure
```
SkillDeck/
├── server/           # Backend code
├── client/           # React frontend
├── README.md         # This guide
└── package.json      # Dependencies
```

## Need Help?
- Check MongoDB is running: Open MongoDB Compass
- Check Node.js version: `node --version`
- Check if ports are free: `netstat -an | grep 3000`

The application includes 4 demo companies with 240+ test questions and a complete scoring system!