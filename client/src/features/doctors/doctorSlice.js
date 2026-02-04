import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/doctors`;

// Get all doctors
export const getDoctors = createAsyncThunk('doctors/getAll', async (params, thunkAPI) => {
    try {
        // params can contain search query
        const query = params ? `?search=${params}` : '';
        const response = await axios.get(API_URL + query);
        return response.data;
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

// Get doctor by ID
export const getDoctorById = createAsyncThunk('doctors/getById', async (id, thunkAPI) => {
    try {
        const response = await axios.get(API_URL + '/' + id);
        return response.data;
    } catch (error) {
         const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

const initialState = {
    doctors: [],
    doctor: null, // Selected doctor
    isLoading: false,
    isError: false,
    isSuccess: false,
    message: '',
};

export const doctorSlice = createSlice({
    name: 'doctors',
    initialState,
    reducers: {
        reset: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.message = '';
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getDoctors.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getDoctors.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.doctors = action.payload;
            })
            .addCase(getDoctors.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(getDoctorById.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getDoctorById.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.doctor = action.payload;
            })
            .addCase(getDoctorById.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            });
    },
});

export const { reset } = doctorSlice.actions;
export default doctorSlice.reducer;
