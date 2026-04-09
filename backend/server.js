const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Initialize Express app
const app = express();

// Middleware - These allow the server to handle incoming requests
app.use(cors()); // Allow cross-origin requests (from React frontend)
app.use(express.json()); // Parse JSON request bodies

// Database connection
const pool = require('./db');

// Routes - We'll create these next
// Products routes
app.use('/api/products', require('./routes/products'));

// Users and authentication routes
app.use('/api/users', require('./routes/users'));

// Cart routes
app.use('/api/cart', require('./routes/cart'));

// Orders routes
app.use('/api/orders', require('./routes/orders'));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV}`);
});
