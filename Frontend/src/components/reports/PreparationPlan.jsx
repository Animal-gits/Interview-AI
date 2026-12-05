import { useEffect, useState } from "react"
import { Check, ListChecks } from "lucide-react"
import { cn } from "../../utils/cn"
import { EmptyState } from "../ui/EmptyState"

const storageKey = (reportId) => `preplens:plan:${reportId}`

// Ticked tasks are a per-browser convenience, so they live in localStorage
const loadDone = (reportId) => {
    try {
        return new Set(JSON.parse(localStorage.getItem(storageKey(reportId)) || "[]"))
    } catch {
        return new Set()
    }
}

export function PreparationPlan({ plan = [], reportId }) {
    const [done, setDone] = useState(() => loadDone(reportId))

    useEffect(() => {
        try {
            localStorage.setItem(storageKey(reportId), JSON.stringify([...done]))
        } catch {
            // storage unavailable: progress just won't persist
        }
    }, [done, reportId])

    if (!plan.length) {
        return <EmptyState icon={ListChecks} title="No preparation plan in this report" />
    }

    const days = [...plan].sort((a, b) => a.day - b.day)
    const totalTasks = days.reduce((sum, day) => sum + day.tasks.length, 0)
    const progress = totalTasks ? Math.round((done.size / totalTasks) * 100) : 0

    const toggle = (key) =>
        setDone((current) => {
            const next = new Set(current)
            next.has(key) ? next.delete(key) : next.add(key)
            return next
        })

    return (
        <div>
            <div className="mb-6 flex items-center gap-4 rounded-2xl bg-ink-850/60 p-4 ring-1 ring-white/[0.06]">
                <div className="flex-1">
                    <div className="flex items-baseline justify-between text-sm">
                        <span className="text-zinc-300">Your progress</span>
                        <span className="font-mono text-xs text-zinc-500 tabular-nums">
                            {done.size}/{totalTasks} tasks
                        </span>
                    </div>
                    <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                        <div
                            className="h-full rounded-full bg-gradient-to-r from-accent-500 to-teal-400 transition-[width] duration-500"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
                <span className="font-mono text-2xl font-semibold text-zinc-50 tabular-nums">{progress}%</span>
            </div>

            <ol className="relative space-y-4">
                {days.map((day, dayIndex) => {
                    const keys = day.tasks.map((_, i) => `${day.day}-${i}`)
                    const complete = keys.length > 0 && keys.every((key) => done.has(key))
                    const isLast = dayIndex === days.length - 1

                    return (
                        <li key={day.day} className="relative grid grid-cols-[2.5rem_1fr] gap-4">
                            {!isLast && (
                                <span aria-hidden className="absolute top-11 bottom-[-1rem] left-5 w-px bg-white/[0.07]" />
                            )}
                            <span
                                className={cn(
                                    "relative z-10 grid size-10 place-items-center rounded-xl font-mono text-sm font-semibold ring-1 transition",
                                    complete
                                        ? "bg-emerald-400/15 text-emerald-300 ring-emerald-400/30"
                                        : "bg-ink-800 text-zinc-300 ring-white/10"
                                )}
                            >
                                {complete ? <Check className="size-4" /> : String(day.day).padStart(2, "0")}
                            </span>

                            <div className="rounded-2xl bg-ink-850/60 p-5 ring-1 ring-white/[0.06]">
                                <p className="font-mono text-[11px] tracking-[0.18em] text-zinc-500 uppercase">
                                    Day {day.day}
                                </p>
                                <h3 className="mt-1 font-medium text-zinc-100">{day.focus}</h3>
                                <ul className="mt-4 space-y-1">
                                    {day.tasks.map((task, i) => {
                                        const key = `${day.day}-${i}`
                                        const checked = done.has(key)
                                        return (
                                            <li key={key}>
                                                <label className="group flex cursor-pointer items-start gap-3 rounded-lg px-2 py-1.5 transition hover:bg-white/[0.03]">
                                                    <input
                                                        type="checkbox"
                                                        checked={checked}
                                                        onChange={() => toggle(key)}
                                                        className="peer sr-only"
                                                    />
                                                    <span
                                                        aria-hidden
                                                        className={cn(
                                                            "mt-0.5 grid size-4 shrink-0 place-items-center rounded ring-1 transition peer-focus-visible:ring-2 peer-focus-visible:ring-accent-400",
                                                            checked
                                                                ? "bg-accent-500 text-white ring-accent-400"
                                                                : "ring-white/20 group-hover:ring-white/35"
                                                        )}
                                                    >
                                                        {checked && <Check className="size-3" strokeWidth={3} />}
                                                    </span>
                                                    <span
                                                        className={cn(
                                                            "text-sm leading-relaxed transition",
                                                            checked ? "text-zinc-600 line-through" : "text-zinc-300"
                                                        )}
                                                    >
                                                        {task}
                                                    </span>
                                                </label>
                                            </li>
                                        )
                                    })}
                                </ul>
                            </div>
                        </li>
                    )
                })}
            </ol>
        </div>
    )
}
