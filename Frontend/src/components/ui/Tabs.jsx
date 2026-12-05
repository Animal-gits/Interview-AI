import { useRef } from "react"
import { cn } from "../../utils/cn"

// Segmented tab bar. tabs: [{ id, label, icon, count }]
export function Tabs({ tabs, value, onChange, idPrefix = "tab", className }) {
    const listRef = useRef(null)

    const onKeyDown = (event) => {
        const index = tabs.findIndex((tab) => tab.id === value)
        let next = null
        if (event.key === "ArrowRight") next = (index + 1) % tabs.length
        if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length
        if (event.key === "Home") next = 0
        if (event.key === "End") next = tabs.length - 1
        if (next === null) return
        event.preventDefault()
        onChange(tabs[next].id)
        listRef.current?.querySelectorAll('[role="tab"]')[next]?.focus()
    }

    return (
        <div
            ref={listRef}
            role="tablist"
            onKeyDown={onKeyDown}
            className={cn(
                "flex gap-1 overflow-x-auto rounded-xl bg-ink-900/80 p-1 ring-1 ring-white/[0.06] [scrollbar-width:none]",
                className
            )}
        >
            {tabs.map(({ id, label, icon: Icon, count }) => {
                const active = id === value
                return (
                    <button
                        key={id}
                        type="button"
                        role="tab"
                        id={`${idPrefix}-${id}`}
                        aria-selected={active}
                        aria-controls={`${idPrefix}-${id}-panel`}
                        tabIndex={active ? 0 : -1}
                        onClick={() => onChange(id)}
                        className={cn(
                            "flex h-9 shrink-0 items-center gap-2 rounded-lg px-3 text-sm font-medium whitespace-nowrap transition",
                            active
                                ? "bg-white/[0.07] text-zinc-50 shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] ring-1 ring-white/10"
                                : "text-zinc-500 hover:text-zinc-200"
                        )}
                    >
                        {Icon && <Icon className={cn("size-4", active ? "text-accent-300" : "")} aria-hidden />}
                        {label}
                        {count !== undefined && (
                            <span
                                className={cn(
                                    "rounded-md px-1.5 font-mono text-[11px] tabular-nums",
                                    active ? "bg-accent-500/15 text-accent-200" : "bg-white/5 text-zinc-500"
                                )}
                            >
                                {count}
                            </span>
                        )}
                    </button>
                )
            })}
        </div>
    )
}
