import express from 'express';
import { loginUser, registerUser } from '../controllers/authController.js';
import { changePassword } from '../controllers/authController.js';
import authMiddleware from '../middlewares/auth-middleware.js';

const router = express.Router();

// Register route
router.post('/register', registerUser);
// Login route
router.post('/login', loginUser);
// Logout route
// router.post('/logout', logoutUser);

// Change Password route
router.post('/change-password', authMiddleware, changePassword);

export default router;  