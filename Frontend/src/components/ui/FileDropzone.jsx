import { useId, useRef, useState } from "react"
import { FileText, UploadCloud, X } from "lucide-react"
import { cn } from "../../utils/cn"
import { formatFileSize } from "../../utils/format"
import { FieldError, Label } from "./Input"

const MAX_SIZE = 5 * 1024 * 1024 // matches the backend's multer limit

// Drag-and-drop picker for a single PDF
export function FileDropzone({ label, file, onChange, error, onError }) {
    const inputId = useId()
    const inputRef = useRef(null)
    const [dragging, setDragging] = useState(false)

    const pick = (picked) => {
        if (!picked) return
        if (picked.type !== "application/pdf") return onError?.("Only PDF files are allowed")
        if (picked.size > MAX_SIZE) return onError?.("The PDF must be 5 MB or smaller")
        onChange(picked)
    }

    const onDrop = (event) => {
        event.preventDefault()
        setDragging(false)
        pick(event.dataTransfer.files?.[0])
    }

    const clear = () => {
        onChange(null)
        if (inputRef.current) inputRef.current.value = ""
    }

    return (
        <div className="space-y-1.5">
            {label && <Label htmlFor={inputId}>{label}</Label>}

            {file ? (
                <div className="flex items-center gap-3 rounded-xl bg-accent-500/[0.06] p-3 ring-1 ring-accent-400/25">
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent-500/15 text-accent-300">
                        <FileText className="size-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-zinc-100">{file.name}</p>
                        <p className="font-mono text-xs text-zinc-500">PDF · {formatFileSize(file.size)}</p>
                    </div>
                    <button
                        type="button"
                        onClick={clear}
                        aria-label="Remove file"
                        className="grid size-8 place-items-center rounded-lg text-zinc-500 transition hover:bg-white/5 hover:text-zinc-200"
                    >
                        <X className="size-4" />
                    </button>
                </div>
            ) : (
                <label
                    htmlFor={inputId}
                    onDragOver={(event) => {
                        event.preventDefault()
                        setDragging(true)
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={onDrop}
                    className={cn(
                        "group flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border border-dashed px-6 py-9 text-center transition",
                        dragging
                            ? "border-accent-400 bg-accent-500/[0.07]"
                            : error
                              ? "border-rose-400/40 bg-ink-950/60"
                              : "border-white/10 bg-ink-950/60 hover:border-white/20 hover:bg-ink-950"
                    )}
                >
                    <span
                        className={cn(
                            "grid size-11 place-items-center rounded-xl ring-1 transition",
                            dragging
                                ? "bg-accent-500/15 text-accent-300 ring-accent-400/30"
                                : "bg-white/[0.04] text-zinc-400 ring-white/10 group-hover:text-zinc-200"
                        )}
                    >
                        <UploadCloud className="size-5" />
                    </span>
                    <span>
                        <span className="text-sm text-zinc-200">
                            <span className="font-medium text-accent-300">Click to upload</span> or drag and drop
                        </span>
                        <span className="mt-1 block text-xs text-zinc-500">Your resume as a PDF, up to 5 MB</span>
                    </span>
                </label>
            )}

            <input
                ref={inputRef}
                id={inputId}
                type="file"
                accept="application/pdf"
                className="sr-only"
                aria-invalid={error ? true : undefined}
                onChange={(event) => pick(event.target.files?.[0])}
            />
            <FieldError>{error}</FieldError>
        </div>
    )
}
