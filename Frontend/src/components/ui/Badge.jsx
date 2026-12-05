import { cn } from "../../utils/cn"

const TONES = {
    neutral: "bg-white/5 text-zinc-300 ring-white/10",
    accent: "bg-accent-500/10 text-accent-300 ring-accent-400/20",
    low: "bg-sky-400/10 text-sky-300 ring-sky-400/20",
    medium: "bg-amber-400/10 text-amber-300 ring-amber-400/20",
    high: "bg-rose-400/10 text-rose-300 ring-rose-400/20",
    success: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20",
}

export function Badge({ tone = "neutral", dot = false, className, children }) {
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
                TONES[tone] ?? TONES.neutral,
                className
            )}
        >
            {dot && <span className="size-1.5 rounded-full bg-current" />}
            {children}
        </span>
    )
}
