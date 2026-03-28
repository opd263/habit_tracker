import express from 'express';
import { registerUser, authUser } from '../controllers/authController.js';

const router = express.Router();

// @route   POST /api/auth/register
// @access  Public
router.post('/register', registerUser);

// @route   POST /api/auth/login
// @access  Public
router.post('/login', authUser);

export default router;