export function AuthFormHeader({ eyebrow, title, description }) {
    return (
        <div className="mb-7">
            <p className="font-mono text-[11px] tracking-[0.2em] text-accent-300 uppercase">{eyebrow}</p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50">{title}</h1>
            <p className="mt-1.5 text-sm text-zinc-500">{description}</p>
        </div>
    )
}

export function SwitchPrompt({ question, action, onClick }) {
    return (
        <p className="mt-5 text-center text-sm text-zinc-500">
            {question}{" "}
            <button
                type="button"
                onClick={onClick}
                className="rounded font-medium text-zinc-200 underline decoration-accent-400/50 underline-offset-4 transition hover:text-accent-200 hover:decoration-accent-300"
            >
                {action}
            </button>
        </p>
    )
}
