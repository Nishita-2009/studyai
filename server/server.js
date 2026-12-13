const path = require('node:path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'StudyAI backend is running' });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`StudyAI server running at http://localhost:${PORT}`));
}
module.exports = app;
