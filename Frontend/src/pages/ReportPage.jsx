import { useState } from "react"
import { Link, useParams, useSearchParams } from "react-router-dom"
import {
    ArrowLeft,
    BrainCircuit,
    CalendarDays,
    Download,
    FileQuestion,
    FileText,
    ListChecks,
    RotateCw,
    TriangleAlert,
    Users,
} from "lucide-react"
import { getErrorMessage } from "../api/client"
import { interviewApi } from "../api/interview.api"
import { PreparationPlan } from "../components/reports/PreparationPlan"
import { QuestionList } from "../components/reports/QuestionList"
import { ReportSkeleton } from "../components/reports/ReportSkeleton"
import { SkillGaps } from "../components/reports/SkillGaps"
import { Badge } from "../components/ui/Badge"
import { Button } from "../components/ui/Button"
import { Card } from "../components/ui/Card"
import { EmptyState } from "../components/ui/EmptyState"
import { ScoreRing } from "../components/ui/ScoreRing"
import { Tabs } from "../components/ui/Tabs"
import { useToast } from "../context/ToastContext"
import { useFetch } from "../hooks/useFetch"
import { cn } from "../utils/cn"
import { formatDate, scoreTone } from "../utils/format"

export default function ReportPage() {
    const { interviewId } = useParams()
    const { data: report, loading, error, reload } = useFetch(() => interviewApi.get(interviewId), [interviewId])
    const [searchParams, setSearchParams] = useSearchParams()

    if (loading) return <ReportSkeleton />

    if (error) {
        return (
            <EmptyState
                icon={FileQuestion}
                title="Couldn't open this report"
                description={error}
                action={
                    <div className="flex gap-2">
                        <Button as={Link} to="/" variant="secondary" icon={ArrowLeft}>
                            All reports
                        </Button>
                        <Button variant="ghost" icon={RotateCw} onClick={reload}>
                            Retry
                        </Button>
                    </div>
                }
            />
        )
    }

    const tabs = [
        { id: "technical", label: "Technical", icon: BrainCircuit, count: report.technicalQuestions?.length ?? 0 },
        { id: "behavioral", label: "Behavioral", icon: Users, count: report.behavioralQuestions?.length ?? 0 },
        { id: "gaps", label: "Skill gaps", icon: TriangleAlert, count: report.skillGaps?.length ?? 0 },
        { id: "plan", label: "Prep plan", icon: ListChecks, count: report.preparationPlan?.length ?? 0 },
        { id: "job", label: "Job details", icon: FileText },
    ]
    const requested = searchParams.get("tab")
    const tab = tabs.some((t) => t.id === requested) ? requested : "technical"
    const setTab = (id) => setSearchParams({ tab: id }, { replace: true })

    return (
        <div className="space-y-6">
            <Link
                to="/"
                className="inline-flex items-center gap-1.5 rounded text-sm text-zinc-500 transition hover:text-zinc-200"
            >
                <ArrowLeft className="size-4" />
                All reports
            </Link>

            <ReportHeader report={report} />

            <Tabs tabs={tabs} value={tab} onChange={setTab} idPrefix="report" className="sm:w-fit" />

            <section
                key={tab}
                role="tabpanel"
                id={`report-${tab}-panel`}
                aria-labelledby={`report-${tab}`}
                className="animate-fade-up"
            >
                {tab === "technical" && <QuestionList questions={report.technicalQuestions} prefix="T" />}
                {tab === "behavioral" && <QuestionList questions={report.behavioralQuestions} prefix="B" />}
                {tab === "gaps" && <SkillGaps gaps={report.skillGaps} />}
                {tab === "plan" && <PreparationPlan plan={report.preparationPlan} reportId={report._id} />}
                {tab === "job" && <JobDetails report={report} />}
            </section>
        </div>
    )
}

function ReportHeader({ report }) {
    const tone = scoreTone(report.matchScore)
    const highGaps = report.skillGaps?.filter((g) => g.severity === "high").length ?? 0

    return (
        <Card className="relative overflow-hidden p-6 sm:p-8">
            <span className="pointer-events-none absolute -top-32 -left-20 size-72 rounded-full bg-accent-500/10 blur-3xl" />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center">
                <div className="flex items-center gap-5">
                    <ScoreRing score={report.matchScore} size={108} stroke={7} />
                    <div className="lg:hidden">
                        <p className={cn("text-sm font-medium", tone.text)}>{tone.label}</p>
                        <p className="text-xs text-zinc-500">Match score</p>
                    </div>
                </div>

                <div className="min-w-0 flex-1">
                    <p className="hidden font-mono text-[11px] tracking-[0.2em] uppercase lg:block">
                        <span className={tone.text}>{tone.label}</span>
                        <span className="text-zinc-600"> · Match score</span>
                    </p>
                    <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-balance text-zinc-50 sm:text-3xl">
                        {report.title}
                    </h1>
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-zinc-500">
                        <CalendarDays className="size-4" />
                        Generated {formatDate(report.createdAt)}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                        <Badge tone="accent">{report.technicalQuestions?.length ?? 0} technical</Badge>
                        <Badge tone="accent">{report.behavioralQuestions?.length ?? 0} behavioral</Badge>
                        <Badge tone={highGaps ? "high" : "success"} dot>
                            {highGaps ? `${highGaps} critical gap${highGaps > 1 ? "s" : ""}` : "no critical gaps"}
                        </Badge>
                        <Badge>{report.preparationPlan?.length ?? 0}-day plan</Badge>
                    </div>
                </div>

                <ResumeDownload reportId={report._id} />
            </div>
        </Card>
    )
}

function ResumeDownload({ reportId }) {
    const toast = useToast()
    const [downloading, setDownloading] = useState(false)

    const download = async () => {
        setDownloading(true)
        toast.info("Tailoring your resume", "This can take up to a minute. You can keep reading meanwhile.")
        try {
            const blob = await interviewApi.downloadResumePdf(reportId)
            const url = URL.createObjectURL(blob)
            const link = document.createElement("a")
            link.href = url
            link.download = `tailored-resume-${reportId}.pdf`
            document.body.appendChild(link)
            link.click()
            link.remove()
            setTimeout(() => URL.revokeObjectURL(url), 1000)
            toast.success("Resume downloaded", "Check your downloads folder.")
        } catch (error) {
            toast.error("Couldn't create the resume", getErrorMessage(error))
        } finally {
            setDownloading(false)
        }
    }

    return (
        <div className="flex flex-col gap-2 lg:items-end">
            <Button onClick={download} loading={downloading} icon={Download} size="lg" className="w-full lg:w-auto">
                {downloading ? "Tailoring resume…" : "Tailored resume"}
            </Button>
            <p className="text-center text-xs text-zinc-600 lg:text-right">PDF rewritten for this job</p>
        </div>
    )
}

function JobDetails({ report }) {
    return (
        <div className="grid gap-4 lg:grid-cols-2">
            <Card className="p-6">
                <h2 className="flex items-center gap-2 text-sm font-medium text-zinc-100">
                    <FileText className="size-4 text-accent-300" />
                    Job description
                </h2>
                <p className="mt-4 max-h-[32rem] overflow-y-auto pr-2 text-sm leading-relaxed whitespace-pre-line text-zinc-400">
                    {report.jobDescription}
                </p>
            </Card>
            <Card className="p-6">
                <h2 className="flex items-center gap-2 text-sm font-medium text-zinc-100">
                    <Users className="size-4 text-accent-300" />
                    About you
                </h2>
                <p className="mt-4 text-sm leading-relaxed whitespace-pre-line text-zinc-400">
                    {report.selfDescription?.trim() || "You didn't add a self description for this report."}
                </p>
            </Card>
        </div>
    )
}
