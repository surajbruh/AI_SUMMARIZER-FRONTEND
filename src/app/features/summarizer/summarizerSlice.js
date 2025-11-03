import { createSlice, createAsyncThunk, current } from "@reduxjs/toolkit"
import { createSummary, deleteSummary, getSummaries } from "./summarizerAPI";
import { sortSummaries } from "../../../utils/utils";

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

export const deleteSummaryThunk = createAsyncThunk("/summarizer/delete", async (summaryId, { rejectWithValue }) => {
    try {
        const response = await deleteSummary(summaryId)
        return response
    } catch (error) {
        console.log(error)
        console.error("DELETE SUMMARY THUNK ERROR:", error.message);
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
            deleting: false,
        }
    },
    reducers: {
        setLatestSummary: (state, action) => { state.latestSummary = action.payload },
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
                state.summaries = sortSummaries(summaries)
            })
            .addCase(deleteSummaryThunk.pending, (state) => {
                state.loading.deleting = true;
            })
            .addCase(deleteSummaryThunk.rejected, (state) => {
                state.loading.deleting = false;
            })
            .addCase(deleteSummaryThunk.fulfilled, (state, action) => {
                state.loading.deleting = false;
                const { deletedSummary } = action.payload;
                const filtered = state.summaries.filter(summary => summary._id !== deletedSummary._id);
                state.summaries = sortSummaries(filtered)
            });

    }
})

export const { setLatestSummary, setShowSummaries } = summarizerSlice.actions
export default summarizerSlice.reducer