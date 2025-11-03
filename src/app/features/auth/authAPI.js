import axiosInstance from "../../../utils/axiosInstance"

export const login = async (payload) => {
    try {
        const response = await axiosInstance.post("/api/auth/login", payload)
        return response.data
    } catch (error) {
        console.log(error)
        console.error("LOGIN API ERROR", error.message)
        throw error
    }
}

export const signup = async (payload) => {
    try {
        const response = await axiosInstance.post("/api/auth/signup", payload)
        return response.data
    } catch (error) {
        console.error("SIGNUP API ERROR", error.message)
        throw error
    }
}

export const logout = async () => {
    try {
        const response = await axiosInstance.post("/api/auth/logout")
        return response.data
    } catch (error) {
        console.error("LOGOUT API ERROR", error.message)
        throw error
    }
}

export const verify = async () => {
    try {
        const response = await axiosInstance.get("/api/auth/verify")
        console.log(response)
        return response.data
    } catch (error) {
        console.log(error)
        console.error("VERIFY API ERROR", error.message)
        throw error
    }
}