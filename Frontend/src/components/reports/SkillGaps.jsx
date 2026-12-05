import { ShieldCheck } from "lucide-react"
import { cn } from "../../utils/cn"
import { Badge } from "../ui/Badge"
import { Card } from "../ui/Card"
import { EmptyState } from "../ui/EmptyState"

const SEVERITY = {
    high: { rank: 0, level: 3, bar: "bg-rose-400", hint: "Critical for this role" },
    medium: { rank: 1, level: 2, bar: "bg-amber-400", hint: "Worth strengthening" },
    low: { rank: 2, level: 1, bar: "bg-sky-400", hint: "Nice to have" },
}

export function SkillGaps({ gaps = [] }) {
    if (!gaps.length) {
        return (
            <EmptyState
                icon={ShieldCheck}
                title="No skill gaps found"
                description="Your profile covers what this role asks for."
            />
        )
    }

    const sorted = [...gaps].sort((a, b) => (SEVERITY[a.severity]?.rank ?? 3) - (SEVERITY[b.severity]?.rank ?? 3))
    const counts = gaps.reduce((acc, gap) => ({ ...acc, [gap.severity]: (acc[gap.severity] || 0) + 1 }), {})

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
                {["high", "medium", "low"].map((severity) => (
                    <Card key={severity} className="p-4">
                        <p className="text-xs text-zinc-500"><span className="capitalize">{severity}</span> priority</p>
                        <p className="mt-1 flex items-center gap-2 text-2xl font-semibold text-zinc-50 tabular-nums">
                            {counts[severity] || 0}
                            <span className={cn("size-2 rounded-full", SEVERITY[severity].bar)} />
                        </p>
                    </Card>
                ))}
            </div>

            <ul className="divide-y divide-white/[0.05] overflow-hidden rounded-2xl ring-1 ring-white/[0.06]">
                {sorted.map((gap, index) => {
                    const meta = SEVERITY[gap.severity] ?? SEVERITY.low
                    return (
                        <li
                            key={`${gap.skill}-${index}`}
                            className="flex flex-col gap-3 bg-ink-850/60 px-5 py-4 sm:flex-row sm:items-center"
                        >
                            <div className="min-w-0 flex-1">
                                <p className="font-medium text-zinc-100">{gap.skill}</p>
                                <p className="mt-0.5 text-xs text-zinc-500">{meta.hint}</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="flex gap-1" aria-hidden>
                                    {[1, 2, 3].map((step) => (
                                        <span
                                            key={step}
                                            className={cn(
                                                "h-1.5 w-6 rounded-full",
                                                step <= meta.level ? meta.bar : "bg-white/[0.07]"
                                            )}
                                        />
                                    ))}
                                </div>
                                <Badge tone={gap.severity} dot className="w-20 justify-center capitalize">
                                    {gap.severity}
                                </Badge>
                            </div>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}
