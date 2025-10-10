import express from 'express';
import { register, login, logout } from '../controllers/authController.js';
import { authProtect } from '../middleware/authProtect.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', authProtect, logout);

export default router;