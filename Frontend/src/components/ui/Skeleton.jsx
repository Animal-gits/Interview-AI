import { cn } from "../../utils/cn"

// Shimmering placeholder block; size it with className
export function Skeleton({ className }) {
    return (
        <div aria-hidden className={cn("relative overflow-hidden rounded-lg bg-white/[0.04]", className)}>
            <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
        </div>
    )
}

export function SkeletonText({ lines = 3, className }) {
    return (
        <div aria-hidden className={cn("space-y-2", className)}>
            {Array.from({ length: lines }, (_, i) => (
                <Skeleton key={i} className={cn("h-3", i === lines - 1 ? "w-3/5" : "w-full")} />
            ))}
        </div>
    )
}
