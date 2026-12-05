import { useEffect, useRef, useState } from "react"
import { cn } from "../../utils/cn"
import { LoginForm } from "./LoginForm"
import { RegisterForm } from "./RegisterForm"

// Login twists the card half a turn; Register spins it a full 360°
const SPIN = { login: 180, register: 360 }
const DURATION = { login: 750, register: 1100 }

const MODES = [
    { id: "login", label: "Sign in" },
    { id: "register", label: "Create account" },
]

/*
 * A two-faced card. Each face shows whichever form it was last given.
 * - 180° twist: the hidden face gets the new form, then becomes the visible one.
 * - 360° spin: the hidden face gets the new form for the middle of the spin, and the
 *   visible face swaps its form halfway through (while it is turned away), so the
 *   card lands back on the same face showing the new form.
 * The spin is the signature interaction, so it plays even when the OS asks for reduced
 * motion (`force-motion` exempts it from the global reduced-motion CSS override).
 */
export function AuthFlipCard({ initialMode = "login" }) {
    const [mode, setMode] = useState(initialMode)
    const [rotation, setRotation] = useState(0)
    const [faces, setFaces] = useState({
        front: initialMode,
        back: initialMode === "login" ? "register" : "login",
    })
    const [spinning, setSpinning] = useState(false)
    const timers = useRef([])

    useEffect(() => () => timers.current.forEach(clearTimeout), [])

    const visibleFace = (rotation / 180) % 2 === 0 ? "front" : "back"
    const hiddenFace = visibleFace === "front" ? "back" : "front"

    const switchTo = (next) => {
        if (next === mode || spinning) return
        setMode(next)

        const duration = DURATION[next]
        setSpinning(true)
        setFaces((f) => ({ ...f, [hiddenFace]: next }))
        setRotation((r) => r + SPIN[next])

        if (SPIN[next] === 360) {
            timers.current.push(setTimeout(() => setFaces((f) => ({ ...f, [visibleFace]: next })), duration / 2))
        }
        timers.current.push(setTimeout(() => setSpinning(false), duration))
    }

    // Which face is showing once the current spin finishes
    const settledFace = (rotation / 180) % 2 === 0 ? "front" : "back"

    const renderForm = (formMode) =>
        formMode === "login" ? (
            <LoginForm onSwitch={() => switchTo("register")} />
        ) : (
            <RegisterForm onSwitch={() => switchTo("login")} />
        )

    return (
        <div className="w-full max-w-md">
            <ModeSwitch mode={mode} onChange={switchTo} disabled={spinning} />

            <div className="mt-5">
                <div
                    className={cn("force-motion", spinning && "animate-card-lift")}
                    style={{ animationDuration: `${DURATION[mode]}ms` }}
                >
                    <div
                        className="force-motion grid transform-3d [grid-template-areas:'stack']"
                        style={{
                            transform: `perspective(1800px) rotateY(${rotation}deg)`,
                            transition: `transform ${DURATION[mode]}ms cubic-bezier(0.65, 0, 0.35, 1)`,
                        }}
                    >
                        <CardFace active={settledFace === "front"}>{renderForm(faces.front)}</CardFace>
                        <CardFace active={settledFace === "back"} back>
                            {renderForm(faces.back)}
                        </CardFace>
                    </div>
                </div>
            </div>
        </div>
    )
}

function CardFace({ active, back = false, children }) {
    return (
        <div
            inert={!active}
            aria-hidden={!active}
            className="relative overflow-hidden rounded-3xl bg-ink-850 p-7 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)] ring-1 ring-white/[0.08] [grid-area:stack] [backface-visibility:hidden] sm:p-9"
            style={back ? { transform: "rotateY(180deg)" } : undefined}
        >
            {/* top sheen + corner glow */}
            <span className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-accent-300/50 to-transparent" />
            <span className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-accent-500/10 blur-3xl" />
            <div className="relative h-full">{children}</div>
        </div>
    )
}

function ModeSwitch({ mode, onChange, disabled }) {
    const index = MODES.findIndex((m) => m.id === mode)

    return (
        <div
            role="group"
            aria-label="Choose sign in or create account"
            className="relative grid grid-cols-2 rounded-xl bg-ink-900/80 p-1 ring-1 ring-white/[0.06]"
        >
            <span
                aria-hidden
                className="force-motion absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-lg bg-white/[0.07] ring-1 ring-white/10 transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]"
                style={{ transform: `translateX(${index * 100}%)` }}
            />
            {MODES.map(({ id, label }) => (
                <button
                    key={id}
                    type="button"
                    onClick={() => onChange(id)}
                    aria-pressed={mode === id}
                    disabled={disabled && mode !== id}
                    className={cn(
                        "relative h-9 rounded-lg text-sm font-medium transition-colors",
                        mode === id ? "text-zinc-50" : "text-zinc-500 hover:text-zinc-200"
                    )}
                >
                    {label}
                </button>
            ))}
        </div>
    )
}
