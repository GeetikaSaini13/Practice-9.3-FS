const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Example API endpoint
app.get('/api', (req, res) => {
  res.json({ message: 'Hello from Node.js backend running on AWS EC2!' });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
