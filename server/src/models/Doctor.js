import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  specialization: {
    type: String,
    required: true,
  },
  qualifications: [{
    degree: String,
    institution: String,
    year: Number
  }],
  experience: {
    type: Number, // Years
    required: true
  },
  fees: {
    type: Number,
    required: true
  },
  bio: String,
  hospitalValidation: {
      licenseNumber: String,
      documentUrl: String, // Verification doc
  },
  availability: [{
      day: {
          type: String,
          enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
      },
      startTime: String, // "09:00"
      endTime: String,   // "17:00"
  }],
  hospitalName: {
      type: String,
      required: true
  },
  bio: {
      type: String,
      required: true,
      maxlength: 500
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  rating: {
      type: Number,
      default: 0
  },
  reviewsCount: {
      type: Number,
      default: 0
  }
}, { timestamps: true });

export default mongoose.model('Doctor', doctorSchema);
