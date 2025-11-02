import axiosInstance from "../../../utils/axiosInstance"

export const createSummary = async (payload) => {
    try {
        const response = await axiosInstance.post("/api/app/summaries", payload)
        return response.data
    } catch (error) {
        console.error("CREATE SUMMARY API ERROR", error.message)
        throw error
    }
}

export const getSummaries = async () => {
    try {
        const response = await axiosInstance.get("/api/app/summaries")
        return response.data
    } catch (error) {
        console.error("CREATE SUMMARY API ERROR", error.message)
        throw error
    }
}

export const deleteSummary = async (summaryId) => {
    try {
        const response = await axiosInstance.delete(`/api/app/summaries/${summaryId}`)
        return response.data
    } catch (error) {
        console.error("CREATE SUMMARY API ERROR", error.message)
        throw error
    }
}