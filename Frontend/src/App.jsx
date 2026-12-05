import { BrowserRouter, Route, Routes } from "react-router-dom"
import { AppLayout } from "./components/layout/AppLayout"
import { GuestRoute, ProtectedRoute } from "./components/layout/RouteGuards"
import { AuthProvider } from "./context/AuthContext"
import { ToastProvider } from "./context/ToastContext"
import AuthPage from "./pages/AuthPage"
import DashboardPage from "./pages/DashboardPage"
import NewReportPage from "./pages/NewReportPage"
import NotFoundPage from "./pages/NotFoundPage"
import ReportPage from "./pages/ReportPage"

export default function App() {
    return (
        <BrowserRouter>
            <ToastProvider>
                <AuthProvider>
                    <div className="app-backdrop" aria-hidden />
                    <Routes>
                        <Route element={<GuestRoute />}>
                            <Route path="/auth" element={<AuthPage />} />
                        </Route>

                        <Route element={<ProtectedRoute />}>
                            <Route element={<AppLayout />}>
                                <Route index element={<DashboardPage />} />
                                <Route path="reports/new" element={<NewReportPage />} />
                                <Route path="reports/:interviewId" element={<ReportPage />} />
                            </Route>
                        </Route>

                        <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                </AuthProvider>
            </ToastProvider>
        </BrowserRouter>
    )
}
