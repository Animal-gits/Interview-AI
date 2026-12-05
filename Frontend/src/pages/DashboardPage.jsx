import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { FileSearch, Plus, RotateCw, Search, Sparkles } from "lucide-react"
import { interviewApi } from "../api/interview.api"
import { ReportCard, ReportCardSkeleton } from "../components/reports/ReportCard"
import { Alert } from "../components/ui/Alert"
import { Button } from "../components/ui/Button"
import { Card } from "../components/ui/Card"
import { EmptyState } from "../components/ui/EmptyState"
import { fieldClasses } from "../components/ui/Input"
import { Skeleton } from "../components/ui/Skeleton"
import { useAuth } from "../context/AuthContext"
import { useFetch } from "../hooks/useFetch"
import { cn } from "../utils/cn"
import { scoreTone } from "../utils/format"

export default function DashboardPage() {
    const { user } = useAuth()
    const { data: reports, loading, error, reload } = useFetch(() => interviewApi.list())
    const [query, setQuery] = useState("")

    const stats = useMemo(() => {
        if (!reports?.length) return null
        const scores = reports.map((r) => r.matchScore ?? 0)
        return {
            total: reports.length,
            average: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
            best: Math.max(...scores),
        }
    }, [reports])

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase()
        return q ? reports?.filter((r) => r.title.toLowerCase().includes(q)) : reports
    }, [reports, query])

    return (
        <div className="space-y-8">
            <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase">Dashboard</p>
                    <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-50">
                        Hey {user?.username}, ready to prep?
                    </h1>
                    <p className="mt-1.5 text-sm text-zinc-500">Every report you've generated, newest first.</p>
                </div>
                <Button as={Link} to="/reports/new" icon={Sparkles} size="lg">
                    Generate report
                </Button>
            </header>

            <StatsRow stats={stats} loading={loading} />

            {error ? (
                <Alert
                    action={
                        <Button variant="ghost" size="sm" icon={RotateCw} onClick={reload}>
                            Retry
                        </Button>
                    }
                >
                    {error}
                </Alert>
            ) : loading ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }, (_, i) => (
                        <ReportCardSkeleton key={i} />
                    ))}
                </div>
            ) : !reports?.length ? (
                <EmptyState
                    icon={FileSearch}
                    title="No reports yet"
                    description="Upload your resume and a job description to get your first interview prep report."
                    action={
                        <Button as={Link} to="/reports/new" icon={Plus}>
                            Create your first report
                        </Button>
                    }
                />
            ) : (
                <section aria-label="Your reports" className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                        <h2 className="text-sm font-medium text-zinc-300">
                            Reports <span className="ml-1 font-mono text-zinc-600">{filtered.length}</span>
                        </h2>
                        <div className="relative w-full max-w-64">
                            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-500" />
                            <input
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search by job title"
                                aria-label="Search reports by job title"
                                className={cn(fieldClasses, "h-9 pr-3 pl-9")}
                            />
                        </div>
                    </div>

                    {filtered.length ? (
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {filtered.map((report, i) => (
                                <ReportCard
                                    key={report._id}
                                    report={report}
                                    style={{ animationDelay: `${Math.min(i, 8) * 45}ms` }}
                                />
                            ))}
                        </div>
                    ) : (
                        <EmptyState
                            icon={Search}
                            title="No matching reports"
                            description={`Nothing found for "${query.trim()}".`}
                        />
                    )}
                </section>
            )}
        </div>
    )
}

function StatsRow({ stats, loading }) {
    const items = [
        { label: "Reports generated", value: stats?.total },
        { label: "Average match", value: stats && `${stats.average}%`, tone: stats && scoreTone(stats.average).text },
        { label: "Best match", value: stats && `${stats.best}%`, tone: stats && scoreTone(stats.best).text },
    ]

    if (!loading && !stats) return null

    return (
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {items.map(({ label, value, tone }) => (
                <Card key={label} className="p-4 sm:p-5">
                    <p className="text-xs text-zinc-500">{label}</p>
                    {loading ? (
                        <Skeleton className="mt-2 h-7 w-14" />
                    ) : (
                        <p className={cn("mt-1 text-2xl font-semibold tracking-tight tabular-nums", tone || "text-zinc-50")}>
                            {value}
                        </p>
                    )}
                </Card>
            ))}
        </div>
    )
}
