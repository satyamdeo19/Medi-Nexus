import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [{
    medicineId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Medicine',
      required: true
    },
    name: String,
    qty: { type: Number, required: true },
    price: { type: Number, required: true },
    image: String
  }],
  shippingAddress: {
    address: { type: String, required: true },
    city: { type: String, required: true },
    postalCode: { type: String, required: true },
    country: { type: String, required: true }
  },
  paymentMethod: {
    type: String, // 'PayPal', 'Stripe', 'COD'
    required: true,
    default: 'COD'
  },
  paymentResult: {
    id: String,
    status: String,
    update_time: String,
    email_address: String,
  },
  totalPrice: {
    type: Number,
    required: true,
    default: 0.0,
  },
  isPaid: {
    type: Boolean,
    required: true,
    default: false,
  },
  paidAt: {
    type: Date,
  },
  status: { // 'Processing', 'Shipped', 'Delivered', 'Cancelled'
      type: String,
      default: 'Processing'
  },
  deliveredAt: {
    type: Date,
  },
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
