const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*', // Allow all origins for simplicity (can restrict to frontend url in production)
  credentials: true
}));
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Serve the launcher status page at a dedicated route in development/production
app.get('/launcher', (req, res) => {
  res.sendFile(path.join(__dirname, '../index.html'));
});

// Root route for backend diagnostic
app.use('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Task Tracker API is active' });
});

// Serve static client assets in production
if (process.env.NODE_ENV === 'production') {
  // Serve static assets from the React client build
  app.use(express.static(path.join(__dirname, '../client/dist')));
  
  // Route fallback to index.html for React router support
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
  });
} else {
  // Serve the launcher page at the root path during local development
  app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../index.html'));
  });
  
  // Fallback route
  app.use((req, res, next) => {
    res.status(404).json({ message: 'Resource not found' });
  });
}

// Global error handler middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err.stack);
  res.status(500).json({
    message: 'Internal server error occurred',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// MongoDB Connection and Server Startup
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/task-tracker';

const startServer = () => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    if (process.env.USE_JSON_DB === 'true') {
      console.log('⚠️  Running in LOCAL JSON DB FALLBACK mode (no MongoDB required).');
    }
  });
};

mongoose
  .connect(MONGO_URI, { serverSelectionTimeoutMS: 2000 })
  .then(() => {

    console.log('Successfully connected to MongoDB');
    process.env.USE_JSON_DB = 'false';
    startServer();
  })
  .catch((err) => {
    console.error('Database connection failed:', err.message);
    console.log('Falling back to local JSON file database...');
    process.env.USE_JSON_DB = 'true';
    startServer();
  });

