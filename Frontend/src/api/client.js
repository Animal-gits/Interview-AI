import axios from "axios"

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "/api/v1",
    withCredentials: true,
    timeout: 30000,
})

// Requests that must never trigger a token refresh (they are the auth flow itself)
const SKIP_REFRESH = ["/auth/login", "/auth/register", "/auth/refreshToken"]

let refreshPromise = null
let onSessionExpired = () => {}

export const setSessionExpiredHandler = (handler) => {
    onSessionExpired = handler
}

// On a 401, refresh the access token once (shared across parallel requests) and retry
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const original = error.config
        const status = error.response?.status

        if (
            status !== 401 ||
            !original ||
            original._retry ||
            SKIP_REFRESH.some((path) => original.url?.includes(path))
        ) {
            return Promise.reject(error)
        }

        original._retry = true

        try {
            refreshPromise ??= api.post("/auth/refreshToken").finally(() => {
                refreshPromise = null
            })
            await refreshPromise
            return api(original)
        } catch {
            onSessionExpired()
            return Promise.reject(error)
        }
    }
)

export const getErrorMessage = (error, fallback = "Something went wrong. Please try again.") => {
    if (axios.isCancel(error)) return "Request cancelled"
    if (error?.code === "ECONNABORTED") return "The request timed out. Please try again."
    if (!error?.response) return "Can't reach the server. Make sure the backend is running."
    const data = error.response.data
    return data?.message || data?.error || fallback
}

export default api
