import { AlertCircle } from "lucide-react"
import { cn } from "../../utils/cn"

export function Alert({ children, action, className }) {
    if (!children) return null
    return (
        <div
            role="alert"
            className={cn(
                "flex items-start gap-2.5 rounded-xl bg-rose-500/[0.08] px-3.5 py-3 text-sm text-rose-200 ring-1 ring-inset ring-rose-400/20",
                className
            )}
        >
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-rose-400" />
            <div className="min-w-0 flex-1">{children}</div>
            {action}
        </div>
    )
}
