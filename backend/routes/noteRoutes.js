import express from 'express';
const router = express.Router();

import { protect } from '../middleware/authMiddleware.js';
import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
} from '../controllers/noteController.js';

// --- Protected Routes ---
// All routes here are prefixed with /api/notes (from server.js)
// and are protected by the 'protect' middleware.

// GET /api/notes (get all notes)
// POST /api/notes (create a note)
router.route('/').get(protect, getNotes).post(protect, createNote);

// PUT /api/notes/:id (update a specific note)
// DELETE /api/notes/:id (delete a specific note)
router.route('/:id').put(protect, updateNote).delete(protect, deleteNote);

export default router;