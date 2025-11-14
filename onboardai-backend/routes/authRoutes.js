import express from 'express';
import { logInHandler } from '../controllers/authController.js';
import {validateLogin} from '../middleware/validation.js'
import loginLimiter from '../middleware/rateLimiter.js'

const router = express.Router();

router.post('/login', loginLimiter, validateLogin, logInHandler);

export default router;