import express from 'express';
import { getDoctors, getDoctorById, applyDoctor, updateDoctorProfile, seedMainData } from '../controllers/doctorController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/seed', seedMainData);

// Public routes
router.get('/', getDoctors);
router.get('/:id', getDoctorById);

// Protected routes
router.post('/apply', protect, applyDoctor);
router.put('/profile', protect, authorize('doctor'), updateDoctorProfile);

export default router;
