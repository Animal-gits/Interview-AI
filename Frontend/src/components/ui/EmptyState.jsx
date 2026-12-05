import { cn } from "../../utils/cn"

export function EmptyState({ icon: Icon, title, description, action, className }) {
    return (
        <div
            className={cn(
                "flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 px-6 py-16 text-center",
                className
            )}
        >
            {Icon && (
                <span className="mb-5 grid size-14 place-items-center rounded-2xl bg-gradient-to-b from-white/[0.07] to-white/[0.02] text-zinc-300 ring-1 ring-white/10">
                    <Icon className="size-6" />
                </span>
            )}
            <h3 className="text-base font-semibold text-zinc-100">{title}</h3>
            {description && <p className="mt-1.5 max-w-sm text-sm text-zinc-500">{description}</p>}
            {action && <div className="mt-6">{action}</div>}
        </div>
    )
}
