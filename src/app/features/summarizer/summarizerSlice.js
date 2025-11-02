import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { createSummary, getSummaries } from "./summarizerAPI";

export const createSummaryThunk = createAsyncThunk("/summarizer/create", async (payload, { rejectWithValue }) => {
    try {
        const response = await createSummary(payload)
        return response
    } catch (error) {
        console.error("CREATE SUMMARY THUNK ERROR:", error.message);
        return rejectWithValue(error.response.data);
    }
})

export const getSummariesThunk = createAsyncThunk("/summarizer/summaries", async (_, { rejectWithValue }) => {
    try {
        const response = await getSummaries()
        return response
    } catch (error) {
        console.log(error)
        console.error("GET SUMMARIES THUNK ERROR:", error.message);
        return rejectWithValue(error.response.data);
    }
})

const summarizerSlice = createSlice({
    name: "summarizer",
    initialState: {
        latestSummary: null,
        summaries: [],
        showSummaries: false,
        loading: {
            isSummarizing: false,
            fetchingSummaries: false,
        }
    },
    reducers: {
        setShowSummaries: (state, action) => { state.showSummaries = action.payload }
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
            .addCase(getSummariesThunk.pending, (state) => {
                state.loading.fetchingSummaries = true;
            })
            .addCase(getSummariesThunk.rejected, (state) => {
                state.loading.fetchingSummaries = false;
            })
            .addCase(getSummariesThunk.fulfilled, (state, action) => {
                state.loading.fetchingSummaries = false;
                const { summaries } = action.payload
                state.summaries = summaries
            })
    }
})

export const { setShowSummaries } = summarizerSlice.actions
export default summarizerSlice.reducer