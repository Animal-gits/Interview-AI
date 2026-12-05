import { useId } from "react"
import { cn } from "../../utils/cn"
import { FieldError, Label, fieldClasses } from "./Input"

export function Textarea({ label, hint, error, id, value = "", maxLength, rows = 6, className, ...props }) {
    const autoId = useId()
    const inputId = id || autoId

    return (
        <div className={cn("space-y-1.5", className)}>
            {label && (
                <Label htmlFor={inputId} hint={hint}>
                    {label}
                </Label>
            )}
            <div className="relative">
                <textarea
                    id={inputId}
                    rows={rows}
                    value={value}
                    maxLength={maxLength}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? `${inputId}-error` : undefined}
                    className={cn(
                        fieldClasses,
                        "block resize-y px-3.5 py-3 leading-relaxed",
                        maxLength && "pb-7",
                        error && "ring-rose-400/50"
                    )}
                    {...props}
                />
                {maxLength && (
                    <span className="pointer-events-none absolute right-3 bottom-2 font-mono text-[11px] text-zinc-600">
                        {value.length.toLocaleString()} / {maxLength.toLocaleString()}
                    </span>
                )}
            </div>
            <FieldError id={`${inputId}-error`}>{error}</FieldError>
        </div>
    )
}
