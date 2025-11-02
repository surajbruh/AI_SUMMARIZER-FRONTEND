import { configureStore } from '@reduxjs/toolkit'
import authReducer from "./features/auth/authSlice"
import summarizerReducer from "./features/summarizer/summarizerSlice"

const store = configureStore({
    reducer: {
        auth: authReducer,
        summarizer: summarizerReducer
    }
})

export default store