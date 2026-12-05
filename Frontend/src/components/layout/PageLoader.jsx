import { LogoMark } from "../ui/Logo"

// Full-screen loader shown while the session is being restored
export function PageLoader({ message = "Loading your workspace" }) {
    return (
        <div role="status" className="grid min-h-dvh place-items-center">
            <div className="flex flex-col items-center gap-5">
                <div className="relative grid size-16 place-items-center">
                    <span className="absolute inset-0 animate-orbit rounded-full border border-transparent border-t-accent-400 border-r-accent-400/30" />
                    <LogoMark className="size-9" />
                </div>
                <p className="text-sm text-zinc-500">{message}</p>
            </div>
        </div>
    )
}
