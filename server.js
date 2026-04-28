// Import Express and CORS packages.
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Enable CORS so the frontend can call this API from a different port.
app.use(cors());
// Parse JSON request bodies automatically.
app.use(express.json());

app.post('/slice-email', (req, res) => {
  // Read the email value from the request body.
  const { email } = req.body;

  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ error: 'Invalid email. Please include an @ symbol.' });
  }

  const [username, domain] = email.split('@');

  if (!username || !domain) {
    return res.status(400).json({ error: 'Email must include a username and domain.' });
  }

  return res.json({ username, domain });
});

app.get('/', (req, res) => {
  res.send('Email Slicer backend is running.');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
