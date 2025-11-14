import express from 'express';
import { generateSummaryHandler } from '../controllers/summaryController.js';
import { authenticate } from '../middleware/authenticate.js';

const router = express.Router();

// Authenticated users only
router.post('/', authenticate, generateSummaryHandler);

export default router;
