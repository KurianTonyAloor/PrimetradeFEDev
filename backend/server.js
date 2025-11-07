import express from 'express';
import mongoose from 'mongoose'; // Added this missing import
import cors from 'cors'; // Added this missing import
import dotenv from 'dotenv'; // Added this (this is the fix)
import authRoutes from './routes/authRoutes.js';
import dashboardRoutes from './routes/dashboard.js';
import noteRoutes from './routes/noteRoutes.js';

// --- Config ---
dotenv.config(); // Load environment variables from .env file
const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// --- Middleware ---
app.use(cors()); // Allows requests from your frontend (http://localhost:3000)
app.use(express.json()); // Allows server to accept JSON in request bodies

// --- API Routes ---
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/notes', noteRoutes);

// --- DB Connection & Server Start ---
if (!MONGO_URI) {
  console.error('FATAL ERROR: MONGO_URI is not defined in .env file');
  process.exit(1); // Exit process with failure code
}

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB', err);
  });