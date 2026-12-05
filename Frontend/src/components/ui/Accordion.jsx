import { useId } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "../../utils/cn"

// Controlled accordion row; expands with a grid-rows height transition
export function AccordionItem({ open, onToggle, header, children, className }) {
    const id = useId()

    return (
        <div
            className={cn(
                "rounded-xl ring-1 transition-colors",
                open ? "bg-white/[0.03] ring-white/10" : "ring-white/[0.06] hover:bg-white/[0.02]",
                className
            )}
        >
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={open}
                aria-controls={`${id}-panel`}
                className="flex w-full items-start gap-3 rounded-xl px-4 py-4 text-left sm:px-5"
            >
                <div className="min-w-0 flex-1">{header}</div>
                <ChevronDown
                    aria-hidden
                    className={cn("mt-0.5 size-4 shrink-0 text-zinc-500 transition-transform duration-300", open && "rotate-180 text-zinc-300")}
                />
            </button>
            <div
                id={`${id}-panel`}
                role="region"
                className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                )}
            >
                <div className="overflow-hidden" inert={!open}>
                    <div className="px-4 pb-5 sm:px-5">{children}</div>
                </div>
            </div>
        </div>
    )
}
