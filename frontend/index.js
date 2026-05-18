const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// Serve static assets or index.html directly from current directory
app.use(express.static(__dirname));

// For all routes, serve index.html (Single Page App style)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
  console.log(`Frontend server is running on port ${port}`);
});
