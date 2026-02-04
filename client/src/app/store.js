import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import doctorReducer from '../features/doctors/doctorSlice';
import appointmentReducer from '../features/appointments/appointmentSlice';
import medicineReducer from '../features/medicines/medicineSlice';
import cartReducer from '../features/cart/cartSlice';
import bloodReducer from '../features/bloodRequests/bloodSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    doctors: doctorReducer,
    appointments: appointmentReducer,
    medicines: medicineReducer,
    cart: cartReducer,
    blood: bloodReducer,
  },
});
