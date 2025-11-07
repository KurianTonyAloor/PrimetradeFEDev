import express from 'express';
const router = express.Router();

// Import controller functions
import { registerUser, loginUser } from '../controllers/authController.js';

// --- Public Routes ---
// All routes here are prefixed with /api/auth (from server.js)

// @route   POST /api/auth/register
router.post('/register', registerUser);

// @route   POST /api/auth/login
router.post('/login', loginUser);

export default router;