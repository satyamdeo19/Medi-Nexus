import express from 'express';
import { getMedicines, getMedicineById, createMedicine, updateMedicine, deleteMedicine } from '../controllers/medicineController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .get(getMedicines)
    .post(protect, authorize('admin'), createMedicine);

router.route('/:id')
    .get(getMedicineById)
    .put(protect, authorize('admin'), updateMedicine)
    .delete(protect, authorize('admin'), deleteMedicine);

export default router;
