const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const resumeRoutes = require('./routes/resume');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/resume-feedback';
const port = process.env.PORT || 7000;

mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

mongoose.connection.on('connected', () => {
  console.log('MongoDB connected');
});

mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err);
});

app.get('/api/health', (req, res) => {
  res.json({ message: 'Backend Running' });
});

app.use('/api/resume', resumeRoutes);

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
