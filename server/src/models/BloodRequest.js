import mongoose from 'mongoose';

const bloodRequestSchema = new mongoose.Schema({
  requesterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  patientName: {
      type: String,
      required: true
  },
  bloodGroup: {
    type: String,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    required: true
  },
  location: {
      hospitalName: String,
      city: String,
      address: String
  },
  unitsRequired: {
    type: Number,
    required: true,
    default: 1
  },
  urgency: {
    type: String,
    enum: ['Normal', 'Critical'],
    default: 'Normal'
  },
  contactNumber: {
      type: String,
      required: true
  },
  status: {
    type: String,
    enum: ['open', 'fulfilled', 'cancelled'],
    default: 'open'
  },
  donors: [{
       userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
       status: { type: String, enum: ['pledged', 'donated'], default: 'pledged' }
  }]
}, { timestamps: true });

export default mongoose.model('BloodRequest', bloodRequestSchema);
