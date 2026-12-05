import { cn } from "../../utils/cn"
import { Spinner } from "./Spinner"

const VARIANTS = {
    primary:
        "bg-accent-500 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_10px_30px_-12px_var(--color-accent-500)] hover:bg-accent-400 active:bg-accent-600",
    secondary: "bg-white/[0.04] text-zinc-100 ring-1 ring-inset ring-white/10 hover:bg-white/[0.08] hover:ring-white/15",
    ghost: "text-zinc-400 hover:bg-white/5 hover:text-zinc-100",
    danger: "bg-rose-500/10 text-rose-300 ring-1 ring-inset ring-rose-400/20 hover:bg-rose-500/20",
}

const SIZES = {
    sm: "h-8 gap-1.5 rounded-lg px-3 text-xs",
    md: "h-10 gap-2 rounded-xl px-4 text-sm",
    lg: "h-12 gap-2 rounded-xl px-6 text-[15px]",
    icon: "size-9 rounded-lg",
}

export function Button({
    as: Component = "button",
    variant = "primary",
    size = "md",
    loading = false,
    icon: Icon,
    iconRight: IconRight,
    className,
    children,
    disabled,
    type,
    ...props
}) {
    const isButton = Component === "button"

    return (
        <Component
            type={isButton ? type || "button" : undefined}
            disabled={isButton ? disabled || loading : undefined}
            aria-busy={loading || undefined}
            className={cn(
                "inline-flex shrink-0 items-center justify-center font-medium whitespace-nowrap transition duration-200 select-none",
                "disabled:pointer-events-none disabled:opacity-50",
                VARIANTS[variant],
                SIZES[size],
                className
            )}
            {...props}
        >
            {loading ? <Spinner className="size-4" /> : Icon && <Icon className="size-4" aria-hidden />}
            {children}
            {!loading && IconRight && <IconRight className="size-4" aria-hidden />}
        </Component>
    )
}
