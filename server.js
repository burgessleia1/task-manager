
require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const connectDB = require('./db/connect');
const tasks = require('./routes/tasks');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// API routes
app.use('/api/v1/tasks', tasks);

// Serve front-end
app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    console.log('✅ MongoDB connected!');
    app.listen(port, () => console.log(`✅ Server running on port ${port}...`));
  } catch (error) {
    console.error(error);
  }
};

start();



