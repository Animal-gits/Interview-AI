import api from "./client"

export const authApi = {
    register: ({ username, email, password }) =>
        api.post("/auth/register", { username, email, password }).then((res) => res.data.data),

    login: ({ email, password }) =>
        api.post("/auth/login", { email, password }).then((res) => res.data.data),

    logout: () => api.post("/auth/logout").then((res) => res.data),

    me: () => api.get("/auth/me").then((res) => res.data.data),
}
