import { useEffect, useState } from "react"
import { cn } from "../../utils/cn"
import { scoreTone } from "../../utils/format"

// Circular 0-100 gauge that animates from empty to the score on mount
export function ScoreRing({ score = 0, size = 56, stroke = 5, className, label }) {
    const [shown, setShown] = useState(0)
    const radius = (size - stroke) / 2
    const circumference = 2 * Math.PI * radius
    const value = Math.max(0, Math.min(100, Math.round(score)))
    const tone = scoreTone(value)

    useEffect(() => {
        const frame = requestAnimationFrame(() => setShown(value))
        return () => cancelAnimationFrame(frame)
    }, [value])

    return (
        <div
            role="img"
            aria-label={label ?? `Match score ${value} out of 100`}
            className={cn("relative inline-grid shrink-0 place-items-center", className)}
            style={{ width: size, height: size }}
        >
            <svg width={size} height={size} className="-rotate-90">
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={stroke}
                    className="text-white/[0.06]"
                />
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={stroke}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference * (1 - shown / 100)}
                    className={tone.text}
                    style={{ transition: "stroke-dashoffset 1.1s cubic-bezier(0.2, 0.8, 0.2, 1)" }}
                />
            </svg>
            <span
                className="absolute font-mono font-semibold tracking-tight text-zinc-100 tabular-nums"
                style={{ fontSize: Math.max(11, size * 0.28) }}
            >
                {value}
            </span>
        </div>
    )
}
