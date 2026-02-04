import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Async Thunks
export const registerUser = createAsyncThunk('auth/register', async (userData, thunkAPI) => {
    try {
        const response = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/register`, userData);
        // Note: Register might not return token depending on logic. Assuming auto-login not implemented yet or returns same structure.
        if (response.data.token) {
            localStorage.setItem('user', JSON.stringify(response.data));
        }
        return response.data;
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

export const loginUser = createAsyncThunk('auth/login', async (userData, thunkAPI) => {
  try {
    const response = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/login`, userData);
    localStorage.setItem('user', JSON.stringify(response.data));
    return response.data;
  } catch (error) {
    const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
    return thunkAPI.rejectWithValue(message);
  }
});

export const requestLogout = createAsyncThunk('auth/logout', async (_, thunkAPI) => {
    try {
        await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/logout`);
    } catch (error) {
        console.error(error)
    }
    localStorage.removeItem('user');
});

export const checkAuth = createAsyncThunk('auth/checkAuth', async (_, thunkAPI) => {
    try {
        // This endpoint logic needs to be implemented in backend if not existing. 
        // Using /me endpoint protected by cookie/header
        // Assuming we store token in localStorage for now based on loginUser logic, but plan said cookie for refresh.
        // If access token is in localStorage, we can use it.
        // If httpOnly cookie, we need backend to verify.
        
        // Actually loginUser set localStorage. Let's rely on that for initial state, but verify specific logic here if needed.
        // If we want to verify session on load:
        // const response = await axios.get('/api/auth/me'); // Needs header interceptor
        // return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue('Session invalid');
    }
});

// Initial State
const user = JSON.parse(localStorage.getItem('user'));

const initialState = {
  user: user ? user : null,
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: '',
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.message = '';
    },
    setUser: (state, action) => {
        state.user = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        state.user = null;
      })
      .addCase(registerUser.pending, (state) => {
          state.isLoading = true;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
          state.isLoading = false;
          state.isSuccess = true;
          // Only log in if token returned
          if (action.payload.token) {
              state.user = action.payload;
          }
      })
      .addCase(registerUser.rejected, (state, action) => {
          state.isLoading = false;
          state.isError = true;
          state.message = action.payload;
      })
      .addCase(requestLogout.fulfilled, (state) => {
          state.user = null;
      })
  },
});

export const { reset, setUser } = authSlice.actions;
export default authSlice.reducer;
