import { Link } from "react-router-dom"
import { ArrowUpRight, CalendarDays } from "lucide-react"
import { cn } from "../../utils/cn"
import { formatDate, formatRelative, scoreTone } from "../../utils/format"
import { Card } from "../ui/Card"
import { ScoreRing } from "../ui/ScoreRing"
import { Skeleton } from "../ui/Skeleton"

export function ReportCard({ report, style }) {
    const tone = scoreTone(report.matchScore)

    return (
        <Card
            as={Link}
            to={`/reports/${report._id}`}
            style={style}
            className="group relative flex animate-fade-up flex-col gap-5 p-5 transition duration-300 hover:-translate-y-0.5 hover:bg-ink-800/80 hover:ring-white/[0.12]"
        >
            <div className="flex items-start justify-between gap-4">
                <ScoreRing score={report.matchScore} size={54} stroke={4.5} />
                <span className="grid size-8 place-items-center rounded-lg text-zinc-600 ring-1 ring-white/[0.06] transition group-hover:bg-accent-500/15 group-hover:text-accent-200 group-hover:ring-accent-400/30">
                    <ArrowUpRight className="size-4" />
                </span>
            </div>

            <div className="min-w-0">
                <h3 className="line-clamp-2 font-medium text-zinc-100">{report.title}</h3>
                <p className={cn("mt-1 text-xs font-medium", tone.text)}>{tone.label}</p>
            </div>

            <div className="mt-auto flex items-center gap-1.5 border-t border-white/[0.05] pt-4 text-xs text-zinc-500">
                <CalendarDays className="size-3.5" />
                <time dateTime={report.createdAt} title={formatDate(report.createdAt)}>
                    {formatRelative(report.createdAt)}
                </time>
            </div>
        </Card>
    )
}

export function ReportCardSkeleton() {
    return (
        <Card className="flex flex-col gap-5 p-5">
            <div className="flex items-start justify-between">
                <Skeleton className="size-[54px] rounded-full" />
                <Skeleton className="size-8" />
            </div>
            <div className="space-y-2">
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-3 w-1/3" />
            </div>
            <div className="border-t border-white/[0.05] pt-4">
                <Skeleton className="h-3 w-24" />
            </div>
        </Card>
    )
}
