import { useId } from "react"
import { cn } from "../../utils/cn"

export function LogoMark({ className }) {
    // Unique per instance: a shared id would resolve to the first copy, which may be hidden
    const gradientId = `logo-gradient-${useId()}`
    return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden className={cn("size-8", className)}>
            <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#a78bfa" />
                    <stop offset="1" stopColor="#2dd4bf" />
                </linearGradient>
            </defs>
            <rect width="32" height="32" rx="9" fill="#14141c" />
            <rect x="0.5" y="0.5" width="31" height="31" rx="8.5" stroke="white" strokeOpacity="0.08" />
            <circle cx="14.5" cy="14.5" r="6.5" stroke={`url(#${gradientId})`} strokeWidth="2.6" />
            <path d="M19.5 19.5L24 24" stroke={`url(#${gradientId})`} strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="14.5" cy="14.5" r="2" fill="#a78bfa" />
        </svg>
    )
}

export function Logo({ className }) {
    return (
        <span className={cn("inline-flex items-center gap-2.5", className)}>
            <LogoMark />
            <span className="text-[15px] font-semibold tracking-tight text-zinc-50">
                Prep<span className="text-zinc-400">Lens</span>
            </span>
        </span>
    )
}
