import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { createSummary } from "./summarizerAPI";

export const createSummaryThunk = createAsyncThunk("/summarizer/create", async (payload, { rejectWithValue }) => {
    try {
        const response = await createSummary(payload)
        return response
    } catch (error) {
        console.error("CREATE SUMMARY THUNK ERROR:", error.message);
        return rejectWithValue(error.response.data);
    }
})

const summarizerSlice = createSlice({
    name: "summarizer",
    initialState: {
        latestSummary: null,
        summaries: [],
        loading: {
            isSummarizing: false,
        }
    },
    reducers: {
    },
    extraReducers: (builder) => {
        builder
            .addCase(createSummaryThunk.pending, (state) => {
                state.loading.isSummarizing = true;
            })
            .addCase(createSummaryThunk.rejected, (state) => {
                state.loading.isSummarizing = false;
            })
            .addCase(createSummaryThunk.fulfilled, (state, action) => {
                state.loading.isSummarizing = false;
                const { summary } = action.payload
                state.latestSummary = summary
                state.summaries = [...state.summaries, summary]

            })
    }
})

export const { } = summarizerSlice.actions
export default summarizerSlice.reducer