import api from "./client"

// Generating content with the AI model is slow, so these calls get longer timeouts
const REPORT_TIMEOUT = 2 * 60 * 1000
const PDF_TIMEOUT = 3 * 60 * 1000

export const interviewApi = {
    list: () => api.get("/interview").then((res) => res.data.data),

    get: (interviewId) =>
        api.get(`/interview/report/${interviewId}`).then((res) => res.data.data),

    create: ({ resume, jobDescription, selfDescription }, { signal } = {}) => {
        const formData = new FormData()
        formData.append("resume", resume)
        formData.append("jobDescription", jobDescription)
        if (selfDescription?.trim()) formData.append("selfDescription", selfDescription)

        return api
            .post("/interview", formData, { signal, timeout: REPORT_TIMEOUT })
            .then((res) => res.data.data)
    },

    downloadResumePdf: async (interviewId) => {
        try {
            const res = await api.get(`/interview/resume/pdf/${interviewId}`, {
                responseType: "blob",
                timeout: PDF_TIMEOUT,
            })
            return res.data
        } catch (error) {
            // Error bodies arrive as a Blob because of responseType; turn them back into JSON
            if (error.response?.data instanceof Blob) {
                try {
                    error.response.data = JSON.parse(await error.response.data.text())
                } catch {
                    // not JSON, keep the original body
                }
            }
            throw error
        }
    },
}
