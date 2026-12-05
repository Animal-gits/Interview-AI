import { cn } from "../../utils/cn"

export function Spinner({ className, label = "Loading" }) {
    return (
        <svg
            role="status"
            aria-label={label}
            viewBox="0 0 24 24"
            fill="none"
            className={cn("size-4 animate-spin", className)}
        >
            <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2.5" />
            <path d="M21.5 12a9.5 9.5 0 0 0-9.5-9.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
    )
}
