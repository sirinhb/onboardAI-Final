import express from 'express';
import { chatHandler } from '../controllers/chatController.js';
import { authenticate } from '../middleware/authenticate.js';

const router = express.Router();

// Authenticated route
router.post('/', authenticate, chatHandler);

export default router;