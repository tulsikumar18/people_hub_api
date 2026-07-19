const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

// Import Database Connection Pool to trigger test log
require('./config/db');

// Import Routes
const departmentRoutes = require('./routes/departmentRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

// Import Global Error Handler
const errorHandler = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Global Middlewares
app.use(helmet()); // Secure HTTP headers
app.use(cors()); // Enable CORS
app.use(morgan('dev')); // Dev logging
app.use(express.json()); // Parse JSON requests
app.use(express.urlencoded({ extended: true })); // Parse urlencoded payloads

// Root / Health Check route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the People Hub API',
    data: {
      version: '1.0.0',
      uptime: process.uptime()
    }
  });
});

// Mount Resource Routes
app.use('/departments', departmentRoutes);
app.use('/employees', employeeRoutes);
app.use('/dashboard', dashboardRoutes);

// Catch 404 Not Found Routes
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'API route not found',
    errors: [`Cannot ${req.method} ${req.originalUrl}`]
  });
});

// Global Error Handler Middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

module.exports = app;
