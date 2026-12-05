import { Navigate, Outlet, useLocation } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"
import { PageLoader } from "./PageLoader"

// Only signed-in users; others go to /auth and come back afterwards
export function ProtectedRoute() {
    const { status } = useAuth()
    const location = useLocation()

    if (status === "loading") return <PageLoader />
    if (status === "guest") return <Navigate to="/auth" replace state={{ from: location }} />
    return <Outlet />
}

// Only signed-out users; signed-in users are sent back to where they came from
export function GuestRoute() {
    const { status } = useAuth()
    const location = useLocation()

    if (status === "loading") return <PageLoader />
    if (status === "authenticated") {
        const from = location.state?.from
        const to = from ? `${from.pathname}${from.search ?? ""}` : "/"
        return <Navigate to={to} replace />
    }
    return <Outlet />
}
