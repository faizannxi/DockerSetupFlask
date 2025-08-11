const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const BACKEND_URL = process.env.BACKEND_URL || 'http://backend:5000';

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'form.html'));
});

app.post('/submit', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const response = await axios.post(`${BACKEND_URL}/submit`, {
      name, email, message
    }, { timeout: 5000 });
    res.send(`<h2>Server response:</h2><pre>${JSON.stringify(response.data, null, 2)}</pre>`);
  } catch (err) {
    console.error('Error forwarding to backend:', err.message || err);
    res.status(500).send(`<h2>Error communicating with backend</h2><pre>${err.message}</pre>`);
  }
});

app.listen(PORT, () => {
  console.log(`Frontend listening on port ${PORT}`);
});