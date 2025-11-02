import axiosInstance from "../../../utils/axiosInstance"

export const createSummary = async (payload) => {
    try {
        const response = await axiosInstance.post("/api/app/summaries", payload)
        console.log(response)
        return response.data
    } catch (error) {
        console.log(error)
        console.error("CREATE SUMMARY API ERROR", error.message)
        throw error
    }
}

export const getSummaries = async () => {
    try {
        const response = await axiosInstance.get("/api/app/summaries")
        console.log(response)
        return response.data
    } catch (error) {
        console.log(error)
        console.error("CREATE SUMMARY API ERROR", error.message)
        throw error
    }
}