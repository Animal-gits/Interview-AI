import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { authApi } from "../api/auth.api"
import { setSessionExpiredHandler } from "../api/client"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    // "loading" until the first /auth/me call settles, then "authenticated" or "guest"
    const [status, setStatus] = useState("loading")

    const clearSession = useCallback(() => {
        setUser(null)
        setStatus("guest")
    }, [])

    const startSession = useCallback((nextUser) => {
        setUser(nextUser)
        setStatus("authenticated")
        return nextUser
    }, [])

    useEffect(() => {
        setSessionExpiredHandler(clearSession)

        let ignore = false
        authApi
            .me()
            .then((me) => !ignore && startSession(me))
            .catch(() => !ignore && clearSession())

        return () => {
            ignore = true
        }
    }, [clearSession, startSession])

    const login = useCallback(
        async (credentials) => startSession(await authApi.login(credentials)),
        [startSession]
    )

    const register = useCallback(
        async (details) => startSession(await authApi.register(details)),
        [startSession]
    )

    const logout = useCallback(async () => {
        try {
            await authApi.logout()
        } finally {
            clearSession()
        }
    }, [clearSession])

    const value = useMemo(
        () => ({ user, status, isAuthenticated: status === "authenticated", login, register, logout }),
        [user, status, login, register, logout]
    )

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) throw new Error("useAuth must be used inside <AuthProvider>")
    return context
}
