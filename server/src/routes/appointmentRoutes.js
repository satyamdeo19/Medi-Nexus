import express from 'express';
import { bookAppointment, getMyAppointments, updateAppointmentStatus } from '../controllers/appointmentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect); // All routes protected

router.post('/', bookAppointment);
router.get('/my', getMyAppointments);
router.put('/:id', updateAppointmentStatus);

export default router;
