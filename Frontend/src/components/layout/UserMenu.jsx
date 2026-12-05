import { useEffect, useRef, useState } from "react"
import { ChevronDown, LogOut, Mail } from "lucide-react"
import { useAuth } from "../../context/AuthContext"
import { useToast } from "../../context/ToastContext"
import { cn } from "../../utils/cn"
import { getInitials } from "../../utils/format"
import { Spinner } from "../ui/Spinner"

export function UserMenu() {
    const { user, logout } = useAuth()
    const toast = useToast()
    const [open, setOpen] = useState(false)
    const [leaving, setLeaving] = useState(false)
    const ref = useRef(null)

    useEffect(() => {
        if (!open) return
        const onPointer = (event) => !ref.current?.contains(event.target) && setOpen(false)
        const onKey = (event) => event.key === "Escape" && setOpen(false)
        document.addEventListener("pointerdown", onPointer)
        document.addEventListener("keydown", onKey)
        return () => {
            document.removeEventListener("pointerdown", onPointer)
            document.removeEventListener("keydown", onKey)
        }
    }, [open])

    const onLogout = async () => {
        setLeaving(true)
        try {
            await logout()
            toast.info("Signed out", "See you next time.")
        } finally {
            setLeaving(false)
        }
    }

    return (
        <div ref={ref} className="relative">
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-haspopup="menu"
                className="flex items-center gap-2 rounded-xl py-1 pr-2 pl-1 transition hover:bg-white/5"
            >
                <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-accent-500/40 to-teal-400/20 text-xs font-semibold text-zinc-50 ring-1 ring-white/10">
                    {getInitials(user?.username)}
                </span>
                <span className="hidden max-w-32 truncate text-sm text-zinc-300 sm:block">{user?.username}</span>
                <ChevronDown className={cn("size-3.5 text-zinc-500 transition", open && "rotate-180")} />
            </button>

            {open && (
                <div
                    role="menu"
                    className="absolute right-0 mt-2 w-64 animate-fade-up rounded-xl bg-ink-800/95 p-1.5 shadow-2xl shadow-black/60 ring-1 ring-white/10 backdrop-blur-md"
                    style={{ animationDuration: "180ms" }}
                >
                    <div className="px-3 py-2.5">
                        <p className="truncate text-sm font-medium text-zinc-100">{user?.username}</p>
                        <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-zinc-500">
                            <Mail className="size-3" />
                            {user?.email}
                        </p>
                    </div>
                    <div className="my-1 h-px bg-white/[0.06]" />
                    <button
                        type="button"
                        role="menuitem"
                        onClick={onLogout}
                        disabled={leaving}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-zinc-300 transition hover:bg-rose-500/10 hover:text-rose-300 disabled:opacity-60"
                    >
                        {leaving ? <Spinner /> : <LogOut className="size-4" />}
                        Sign out
                    </button>
                </div>
            )}
        </div>
    )
}
