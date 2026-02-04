import mongoose from 'mongoose';

const medicineSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  manufacturer: {
      type: String,
  },
  category: {
    type: String,
    required: true, // e.g. Pain relief, Antibiotics, Supplements
  },
  description: {
      type: String,
      required: true
  },
  indication: String, // Medical use
  composition: String, // Active ingredients details
  dosage: String, // Instructions
  sideEffects: [String],
  safetyWarnings: [String],
  expiryDate: Date,
  form: {
      type: String, // Tablet, Syrup, Injection
      required: true
  },
  price: {
    type: Number,
    required: true
  },
  stock: {
    type: Number,
    required: true,
    default: 0
  },
  image: {
    type: String, // URL
  },
  requiresPrescription: {
      type: Boolean,
      default: false
  },
  activeIngredients: [String],
}, { timestamps: true });

export default mongoose.model('Medicine', medicineSchema);
