import { createSlice } from "@reduxjs/toolkit"

const summarizerSlice = createSlice({
    name: "summarizer",
    initialState: {
        summaries: []
    },
    reducers: {
    }
})

export const { } = summarizerSlice.actions
export default summarizerSlice.reducer