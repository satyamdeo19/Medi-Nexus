import express from 'express';
import { createBloodRequest, getBloodRequests, pledgeDonation } from '../controllers/bloodRequestController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .get(getBloodRequests)
    .post(protect, createBloodRequest);

router.put('/:id/donate', protect, pledgeDonation);

export default router;
