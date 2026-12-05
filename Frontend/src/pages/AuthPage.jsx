import { ListChecks, MessagesSquare, Radar } from "lucide-react"
import { AuthFlipCard } from "../components/auth/AuthFlipCard"
import { Logo } from "../components/ui/Logo"
import { ScoreRing } from "../components/ui/ScoreRing"

const FEATURES = [
    {
        icon: Radar,
        title: "Match score & skill gaps",
        text: "See how your resume lines up with the role, and what to shore up first.",
    },
    {
        icon: MessagesSquare,
        title: "Questions you'll likely face",
        text: "Technical and behavioral questions, with why they're asked and how to answer.",
    },
    {
        icon: ListChecks,
        title: "A day-by-day prep plan",
        text: "Concrete tasks for each day, plus a resume tailored to the job.",
    },
]

export default function AuthPage() {
    return (
        <div className="mx-auto grid min-h-dvh max-w-6xl items-center gap-12 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_minmax(0,28rem)] lg:gap-20">
            <section className="hidden lg:block">
                <Logo />
                <h2 className="mt-14 max-w-lg text-5xl leading-[1.05] font-semibold tracking-tight text-balance text-zinc-50">
                    Walk into every interview{" "}
                    <span className="bg-gradient-to-r from-accent-300 to-teal-300 bg-clip-text text-transparent">
                        already prepared.
                    </span>
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-400">
                    Upload your resume, paste the job description, and get a focused prep report in seconds.
                </p>

                <ul className="mt-12 max-w-md space-y-6">
                    {FEATURES.map(({ icon: Icon, title, text }) => (
                        <li key={title} className="flex gap-4">
                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/[0.04] text-accent-300 ring-1 ring-white/[0.08]">
                                <Icon className="size-[18px]" />
                            </span>
                            <div>
                                <p className="text-sm font-medium text-zinc-100">{title}</p>
                                <p className="mt-0.5 text-sm text-zinc-500">{text}</p>
                            </div>
                        </li>
                    ))}
                </ul>

                <div className="mt-12 inline-flex items-center gap-4 rounded-2xl bg-ink-850/70 py-3 pr-6 pl-3 ring-1 ring-white/[0.06]">
                    <ScoreRing score={82} size={46} stroke={4} label="Example match score 82" />
                    <div>
                        <p className="text-sm font-medium text-zinc-200">Senior Frontend Engineer</p>
                        <p className="text-xs text-emerald-400">Strong match · 3 gaps to close</p>
                    </div>
                </div>
            </section>

            <section className="flex flex-col items-center">
                <Logo className="mb-8 lg:hidden" />
                <AuthFlipCard />
            </section>
        </div>
    )
}
