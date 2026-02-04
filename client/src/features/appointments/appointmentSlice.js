import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/appointments`;

// Book appointment
export const bookAppointment = createAsyncThunk('appointments/book', async (appointmentData, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token;
        const config = {
            headers: { Authorization: `Bearer ${token}` }
        };
        const response = await axios.post(API_URL, appointmentData, config);
        return response.data;
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

// Get my appointments
export const getMyAppointments = createAsyncThunk('appointments/getMy', async (_, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token;
        const config = {
            headers: { Authorization: `Bearer ${token}` }
        };
        const response = await axios.get(API_URL + '/my', config);
        return response.data;
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

const initialState = {
    appointments: [],
    isLoading: false,
    isError: false,
    isSuccess: false,
    message: '',
};

export const appointmentSlice = createSlice({
    name: 'appointments',
    initialState,
    reducers: {
        resetAppointmentState: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.message = '';
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(bookAppointment.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(bookAppointment.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.appointments.push(action.payload);
            })
            .addCase(bookAppointment.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(getMyAppointments.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getMyAppointments.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.appointments = action.payload;
            })
            .addCase(getMyAppointments.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            });
    },
});

export const { resetAppointmentState } = appointmentSlice.actions;
export default appointmentSlice.reducer;
