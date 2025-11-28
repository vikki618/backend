const express = require('express');
const app = express();

const port = process.env.PORT || 3000;

// Basic API route
app.get('/back1', (req, res) => {
  res.json({
    status: "ok",
    message: "Backend is working!",
    time: new Date().toISOString()
  });
});

// Health check
app.get('/health', (req, res) => {
  res.send("OK");
});

// Start server on 0.0.0.0 (IMPORTANT for Docker/K8s)
app.listen(port, '0.0.0.0', () => {
  console.log(`Backend running on http://0.0.0.0:${port}`);
});