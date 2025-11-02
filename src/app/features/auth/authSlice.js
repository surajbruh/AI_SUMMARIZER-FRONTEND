import { createAsyncThunk, createSlice, isPlainObject } from "@reduxjs/toolkit"
import { login, signup } from "./authAPI"

export const loginThunk = createAsyncThunk("/auth/login", async (payload, { rejectWithValue }) => {
    try {
        const response = await login(payload)
        return response
    } catch (error) {
        console.error("LOGIN THUNK ERROR:", error.message);
        return rejectWithValue(error.response.data);
    }
})

export const signupThunk = createAsyncThunk("/auth/signup", async (payload, { rejectWithValue }) => {
    try {
        const response = await signup(payload)
        return response
    } catch (error) {
        console.error("SIGNUP THUNK ERROR:", error.message);
        return rejectWithValue(error.response.data);
    }
})

const authSlice = createSlice({
    name: "auth",
    initialState: {
        auth: null,
        loading: {
            isLogging: false,
            isSigning: false,
        }
    },
    reducers: {
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginThunk.pending, (state) => {
                state.loading.isLogging = true;
            })
            .addCase(loginThunk.rejected, (state) => {
                state.loading.isLogging = false;
            })
            .addCase(loginThunk.fulfilled, (state, action) => {
                state.loading.isLogging = false;
                state.auth = action.payload
            })
            .addCase(signupThunk.pending, (state) => {
                state.loading.isSigning = true;
            })
            .addCase(signupThunk.rejected, (state) => {
                state.loading.isSigning = false;
            })
            .addCase(signupThunk.fulfilled, (state) => {
                state.loading.isSigning = false;
            })
    }
})

export const { } = authSlice.actions
export default authSlice.reducer