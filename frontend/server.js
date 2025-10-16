const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('<h1>Welcome to TechCommerce Frontend</h1><p>Frontend is running successfully!</p>');
});

app.get('/healthz', (req, res) => {
  res.send('OK');
});

app.listen(PORT, () => {
  console.log(`Frontend running on port ${PORT}`);
});

