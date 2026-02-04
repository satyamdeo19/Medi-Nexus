import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/blood-requests`;

export const getBloodRequests = createAsyncThunk('blood/getAll', async (params, thunkAPI) => {
    try {
        const query = params ? `?city=${params}` : ''; // Basic filter
        const response = await axios.get(API_URL + query);
        return response.data;
    } catch (error) {
         const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

export const createBloodRequest = createAsyncThunk('blood/create', async (requestData, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token;
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const response = await axios.post(API_URL, requestData, config);
        return response.data;
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

const initialState = {
    requests: [],
    isLoading: false,
    isError: false,
    isSuccess: false,
    message: '',
};

export const bloodSlice = createSlice({
    name: 'blood',
    initialState,
    reducers: {
        resetBloodState: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.message = '';
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getBloodRequests.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getBloodRequests.fulfilled, (state, action) => {
                state.isLoading = false;
                state.requests = action.payload;
            })
            .addCase(getBloodRequests.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(createBloodRequest.pending, (state) => {
                state.isLoading = true;
            })
             .addCase(createBloodRequest.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.requests.unshift(action.payload);
            })
            .addCase(createBloodRequest.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            });
    },
});

export const { resetBloodState } = bloodSlice.actions;
export default bloodSlice.reducer;
