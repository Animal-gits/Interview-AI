import { useEffect, useState } from "react"
import { Check } from "lucide-react"
import { cn } from "../../utils/cn"
import { LogoMark } from "../ui/Logo"
import { Spinner } from "../ui/Spinner"

// Shown while the AI works. The backend gives no progress events, so steps advance on a timer
// and the last one waits until the request actually finishes.
export function GeneratingLoader({ title, steps, stepInterval = 3500, note }) {
    const [active, setActive] = useState(0)
    const [elapsed, setElapsed] = useState(0)

    useEffect(() => {
        const stepTimer = setInterval(
            () => setActive((current) => Math.min(current + 1, steps.length - 1)),
            stepInterval
        )
        const clock = setInterval(() => setElapsed((s) => s + 1), 1000)
        return () => {
            clearInterval(stepTimer)
            clearInterval(clock)
        }
    }, [steps.length, stepInterval])

    return (
        <div
            role="status"
            aria-live="polite"
            className="fixed inset-0 z-50 grid place-items-center bg-ink-950/80 px-4 backdrop-blur-md"
        >
            <div className="w-full max-w-md animate-fade-up rounded-3xl bg-ink-850 p-8 shadow-2xl shadow-black/60 ring-1 ring-white/[0.08]">
                <div className="flex items-center gap-4">
                    <div className="relative grid size-14 shrink-0 place-items-center">
                        <span className="absolute inset-0 animate-orbit rounded-full border-2 border-transparent border-t-accent-400 border-r-teal-400/40" />
                        <span
                            className="absolute inset-1.5 animate-orbit rounded-full border border-transparent border-b-accent-300/40"
                            style={{ animationDirection: "reverse", animationDuration: "3.2s" }}
                        />
                        <LogoMark className="size-7" />
                    </div>
                    <div className="min-w-0">
                        <h2 className="font-semibold text-zinc-50">{title}</h2>
                        <p className="font-mono text-xs text-zinc-500 tabular-nums">
                            {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, "0")} elapsed
                        </p>
                    </div>
                </div>

                <ol className="mt-7 space-y-3">
                    {steps.map((step, index) => {
                        const state = index < active ? "done" : index === active ? "active" : "pending"
                        return (
                            <li key={step} className="flex items-center gap-3 text-sm">
                                <span
                                    className={cn(
                                        "grid size-5 shrink-0 place-items-center rounded-full ring-1 transition",
                                        state === "done" && "bg-emerald-400/15 text-emerald-300 ring-emerald-400/30",
                                        state === "active" && "text-accent-300 ring-accent-400/40",
                                        state === "pending" && "ring-white/10"
                                    )}
                                >
                                    {state === "done" && <Check className="size-3" strokeWidth={3} />}
                                    {state === "active" && <Spinner className="size-3" />}
                                </span>
                                <span
                                    className={cn(
                                        "transition",
                                        state === "active" ? "text-zinc-100" : state === "done" ? "text-zinc-400" : "text-zinc-600"
                                    )}
                                >
                                    {step}
                                </span>
                            </li>
                        )
                    })}
                </ol>

                {note && <p className="mt-7 border-t border-white/[0.06] pt-4 text-xs text-zinc-500">{note}</p>}
            </div>
        </div>
    )
}
