import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/medicines`;

export const getMedicines = createAsyncThunk('medicines/getAll', async (params, thunkAPI) => {
    try {
        const query = params ? `?search=${params}` : '';
        const response = await axios.get(API_URL + query);
        return response.data;
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

const initialState = {
    medicines: [],
    isLoading: false,
    isError: false,
    isSuccess: false,
    message: '',
};

export const medicineSlice = createSlice({
    name: 'medicines',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getMedicines.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getMedicines.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.medicines = action.payload;
            })
            .addCase(getMedicines.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            });
    },
});

export default medicineSlice.reducer;
