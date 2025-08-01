// Static file server for production React build
const express = require('express');
const path = require('path');

const app = express();

// Serve static files from the React build directory
app.use(express.static(path.join(__dirname, '../client/build')));

// Catch all handler: send back React's index.html file for any non-API routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
});

const PORT = process.env.STATIC_PORT || 8080;
app.listen(PORT, () => {
  console.log(`✅ Static server running on port ${PORT}`);
  console.log(`🌐 Frontend available at: http://localhost:${PORT}`);
});

module.exports = app;