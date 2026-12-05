import { useId, useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import { cn } from "../../utils/cn"

export const fieldClasses =
    "w-full rounded-xl bg-ink-950/60 text-sm text-zinc-100 ring-1 ring-inset ring-white/[0.08] transition placeholder:text-zinc-600 hover:ring-white/15 focus:bg-ink-950 focus:ring-2 focus:ring-accent-400/70 focus:outline-none"

export function Label({ htmlFor, children, hint }) {
    return (
        <div className="flex items-baseline justify-between gap-2">
            <label htmlFor={htmlFor} className="text-xs font-medium tracking-wide text-zinc-400">
                {children}
            </label>
            {hint && <span className="text-xs text-zinc-600">{hint}</span>}
        </div>
    )
}

export function FieldError({ id, children }) {
    if (!children) return null
    return (
        <p id={id} className="text-xs text-rose-400">
            {children}
        </p>
    )
}

export function Input({ label, hint, error, icon: Icon, type = "text", id, className, ref, ...props }) {
    const autoId = useId()
    const inputId = id || autoId
    const [visible, setVisible] = useState(false)
    const isPassword = type === "password"

    return (
        <div className={cn("space-y-1.5", className)}>
            {label && (
                <Label htmlFor={inputId} hint={hint}>
                    {label}
                </Label>
            )}
            <div className="relative">
                {Icon && (
                    <Icon
                        aria-hidden
                        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-zinc-500"
                    />
                )}
                <input
                    ref={ref}
                    id={inputId}
                    type={isPassword && visible ? "text" : type}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? `${inputId}-error` : undefined}
                    className={cn(
                        fieldClasses,
                        "h-11 px-3.5",
                        Icon && "pl-10",
                        isPassword && "pr-11",
                        error && "ring-rose-400/50 hover:ring-rose-400/60"
                    )}
                    {...props}
                />
                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setVisible((v) => !v)}
                        aria-label={visible ? "Hide password" : "Show password"}
                        className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-zinc-500 transition hover:bg-white/5 hover:text-zinc-200"
                    >
                        {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                )}
            </div>
            <FieldError id={`${inputId}-error`}>{error}</FieldError>
        </div>
    )
}
