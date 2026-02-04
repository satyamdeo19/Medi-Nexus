import Appointment from '../models/Appointment.js';
import Doctor from '../models/Doctor.js';

// @desc    Book an appointment
// @route   POST /api/appointments
// @access  Private (Patient)
export const bookAppointment = async (req, res) => {
    try {
        const { doctorId, date, timeSlot, reason } = req.body;

        const doctor = await Doctor.findById(doctorId);
        if (!doctor) {
            return res.status(404).json({ message: 'Doctor not found' });
        }

        // Check availability (Basic check - ideally check if slot is taken)
        // const existingAppt = await Appointment.findOne({ doctorId, date, timeSlot, status: { $ne: 'cancelled' }})
        // if (existingAppt) ...
        
        const appointment = await Appointment.create({
            patientId: req.user._id,
            doctorId,
            date,
            timeSlot,
            reason
        });

        res.status(201).json(appointment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get my appointments (Patient or Doctor)
// @route   GET /api/appointments/my
// @access  Private
export const getMyAppointments = async (req, res) => {
    try {
        let query = {};
        if (req.user.role === 'doctor') {
            const doctorProfile = await Doctor.findOne({ userId: req.user._id });
            if (doctorProfile) {
                query.doctorId = doctorProfile._id;
            }
        } else {
            query.patientId = req.user._id;
        }

        const appointments = await Appointment.find(query)
            .populate('doctorId') // Ideally populate user inside doctor
            .populate('patientId', 'name email')
            .sort({ date: -1 });

        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update appointment status
// @route   PUT /api/appointments/:id
// @access  Private (Doctor/Admin)
export const updateAppointmentStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
             return res.status(404).json({ message: 'Appointment not found' });
        }

        // Identify if requester is authorized
        // Doctor can update their own appointments. Admin can update any.
        // Patient can cancel only.
        
        // Simplified Logic:
        appointment.status = status;
        await appointment.save();

        res.json(appointment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
