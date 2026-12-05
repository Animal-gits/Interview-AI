import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react"
import { CheckCircle2, Info, X, XCircle } from "lucide-react"
import { cn } from "../utils/cn"

const ToastContext = createContext(null)

const TOAST_STYLES = {
    success: { icon: CheckCircle2, accent: "text-emerald-400", bar: "bg-emerald-400" },
    error: { icon: XCircle, accent: "text-rose-400", bar: "bg-rose-400" },
    info: { icon: Info, accent: "text-accent-300", bar: "bg-accent-400" },
}

const DURATION = 4500

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([])
    const idRef = useRef(0)

    const dismiss = useCallback((id) => {
        setToasts((current) => current.filter((toast) => toast.id !== id))
    }, [])

    const show = useCallback(
        (type, title, description) => {
            const id = ++idRef.current
            setToasts((current) => [...current.slice(-3), { id, type, title, description }])
            setTimeout(() => dismiss(id), DURATION)
            return id
        },
        [dismiss]
    )

    const toast = useMemo(
        () => ({
            success: (title, description) => show("success", title, description),
            error: (title, description) => show("error", title, description),
            info: (title, description) => show("info", title, description),
            dismiss,
        }),
        [show, dismiss]
    )

    return (
        <ToastContext.Provider value={toast}>
            {children}
            <div
                aria-live="polite"
                className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col items-end gap-2 sm:inset-x-auto sm:right-6 sm:bottom-6"
            >
                {toasts.map(({ id, type, title, description }) => {
                    const { icon: Icon, accent, bar } = TOAST_STYLES[type]
                    return (
                        <div
                            key={id}
                            role={type === "error" ? "alert" : "status"}
                            className="pointer-events-auto relative flex w-full max-w-sm animate-toast-in items-start gap-3 overflow-hidden rounded-xl bg-ink-800/95 py-3 pr-3 pl-4 shadow-2xl shadow-black/50 ring-1 ring-white/10 backdrop-blur-md sm:w-96"
                        >
                            <span className={cn("absolute inset-y-0 left-0 w-0.5", bar)} />
                            <Icon className={cn("mt-0.5 size-4 shrink-0", accent)} />
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-medium text-zinc-100">{title}</p>
                                {description && <p className="mt-0.5 text-sm text-zinc-400">{description}</p>}
                            </div>
                            <button
                                type="button"
                                onClick={() => dismiss(id)}
                                aria-label="Dismiss notification"
                                className="rounded-md p-1 text-zinc-500 transition hover:bg-white/5 hover:text-zinc-200"
                            >
                                <X className="size-3.5" />
                            </button>
                        </div>
                    )
                })}
            </div>
        </ToastContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useToast = () => {
    const context = useContext(ToastContext)
    if (!context) throw new Error("useToast must be used inside <ToastProvider>")
    return context
}
