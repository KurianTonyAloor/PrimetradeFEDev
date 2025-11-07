import express from 'express';
const router = express.Router();

// Import the middleware
import { protect } from '../middleware/authMiddleware.js';

// Import the controller functions
import { getMe, updateMe } from '../controllers/dashboardController.js';

// --- Protected Routes ---
// All routes in this file are prefixed with /api/dashboard
// The 'protect' middleware will run first for every route here.

// @route   GET /api/dashboard/me
// This route gets the user's info for the dashboard page
router.get('/me', protect, getMe);

// @route   PUT /api/dashboard/me
// This route will be used by your "Profile" page to update info
router.put('/me', protect, updateMe);

export default router;