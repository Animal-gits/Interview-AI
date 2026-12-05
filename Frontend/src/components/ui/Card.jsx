import { cn } from "../../utils/cn"

export function Card({ as: Component = "div", className, children, ...props }) {
    return (
        <Component
            className={cn(
                "rounded-2xl bg-ink-850/80 shadow-[inset_0_1px_0_rgb(255_255_255/0.04)] ring-1 ring-white/[0.06] backdrop-blur-sm",
                className
            )}
            {...props}
        >
            {children}
        </Component>
    )
}
