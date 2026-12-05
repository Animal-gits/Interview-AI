import { useState } from "react"
import { Lightbulb, MessageSquareText, Target } from "lucide-react"
import { AccordionItem } from "../ui/Accordion"
import { EmptyState } from "../ui/EmptyState"

export function QuestionList({ questions = [], prefix = "Q" }) {
    const [open, setOpen] = useState(() => new Set([0]))
    const allOpen = questions.length > 0 && open.size === questions.length

    const toggle = (index) =>
        setOpen((current) => {
            const next = new Set(current)
            next.has(index) ? next.delete(index) : next.add(index)
            return next
        })

    const toggleAll = () => setOpen(allOpen ? new Set() : new Set(questions.map((_, i) => i)))

    if (!questions.length) {
        return <EmptyState icon={MessageSquareText} title="No questions in this report" />
    }

    return (
        <div>
            <div className="mb-3 flex items-center justify-between">
                <p className="text-sm text-zinc-500">
                    {questions.length} question{questions.length === 1 ? "" : "s"} with intent and answer guidance
                </p>
                <button
                    type="button"
                    onClick={toggleAll}
                    className="shrink-0 rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap text-zinc-400 transition hover:bg-white/5 hover:text-zinc-100"
                >
                    {allOpen ? "Collapse all" : "Expand all"}
                </button>
            </div>

            <div className="space-y-2.5">
                {questions.map((item, index) => (
                    <AccordionItem
                        key={index}
                        open={open.has(index)}
                        onToggle={() => toggle(index)}
                        header={
                            <div className="flex gap-3.5">
                                <span className="mt-0.5 shrink-0 font-mono text-xs text-accent-300/80 tabular-nums">
                                    {prefix}
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <span className="text-[15px] leading-relaxed text-zinc-100">{item.question}</span>
                            </div>
                        }
                    >
                        <div className="grid gap-3 sm:pl-9 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                            <InsightBlock icon={Target} title="Why they ask this" tone="text-teal-300">
                                {item.intention}
                            </InsightBlock>
                            <InsightBlock icon={Lightbulb} title="How to answer" tone="text-amber-300">
                                {item.answer}
                            </InsightBlock>
                        </div>
                    </AccordionItem>
                ))}
            </div>
        </div>
    )
}

function InsightBlock({ icon: Icon, title, tone, children }) {
    return (
        <div className="rounded-xl bg-ink-950/50 p-4 ring-1 ring-white/[0.05]">
            <p className={`mb-2 flex items-center gap-2 text-xs font-medium tracking-wide uppercase ${tone}`}>
                <Icon className="size-3.5" />
                {title}
            </p>
            <p className="text-sm leading-relaxed whitespace-pre-line text-zinc-300">{children}</p>
        </div>
    )
}
