const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// --- Import Routes ---
const authRoutes = require('./routes/authRoutes');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize the express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// --- API Routes ---
// Mount the auth routes
app.use('/api/auth', authRoutes);

// Test Route
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Backend server is running!' });
});

// Start the Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});