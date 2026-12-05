import { useEffect, useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { ArrowLeft, Briefcase, FileText, Sparkles, UserRound } from "lucide-react"
import { getErrorMessage } from "../api/client"
import { interviewApi } from "../api/interview.api"
import { GeneratingLoader } from "../components/reports/GeneratingLoader"
import { Alert } from "../components/ui/Alert"
import { Button } from "../components/ui/Button"
import { Card } from "../components/ui/Card"
import { FileDropzone } from "../components/ui/FileDropzone"
import { Textarea } from "../components/ui/Textarea"
import { useToast } from "../context/ToastContext"

const MIN_JOB_DESCRIPTION = 50

const STEPS = [
    "Reading your resume",
    "Analyzing the job description",
    "Scoring your match",
    "Finding skill gaps",
    "Drafting likely questions",
    "Building your prep plan",
]

const TIPS = [
    { icon: FileText, text: "Use a text-based PDF; scanned images can't be read." },
    { icon: Briefcase, text: "Paste the full job description, including requirements and responsibilities." },
    { icon: UserRound, text: "A few lines about your goals and strengths makes the questions more personal." },
]

export default function NewReportPage() {
    const navigate = useNavigate()
    const toast = useToast()
    const [resume, setResume] = useState(null)
    const [jobDescription, setJobDescription] = useState("")
    const [selfDescription, setSelfDescription] = useState("")
    const [errors, setErrors] = useState({})
    const [formError, setFormError] = useState("")
    const [generating, setGenerating] = useState(false)
    const abortRef = useRef(null)

    useEffect(() => () => abortRef.current?.abort(), [])

    const validate = () => {
        const next = {}
        if (!resume) next.resume = "Upload your resume as a PDF"
        if (!jobDescription.trim()) next.jobDescription = "Paste the job description"
        else if (jobDescription.trim().length < MIN_JOB_DESCRIPTION)
            next.jobDescription = `Add a bit more detail (at least ${MIN_JOB_DESCRIPTION} characters)`
        return next
    }

    const onSubmit = async (event) => {
        event.preventDefault()
        const nextErrors = validate()
        setErrors(nextErrors)
        setFormError("")
        if (Object.keys(nextErrors).length) return

        abortRef.current = new AbortController()
        setGenerating(true)
        try {
            const report = await interviewApi.create(
                { resume, jobDescription: jobDescription.trim(), selfDescription: selfDescription.trim() },
                { signal: abortRef.current.signal }
            )
            toast.success("Report ready", report.title)
            navigate(`/reports/${report._id}`)
        } catch (error) {
            if (abortRef.current?.signal.aborted) return
            setFormError(getErrorMessage(error, "Couldn't generate the report. Please try again."))
            setGenerating(false)
        }
    }

    return (
        <div className="space-y-8">
            {generating && (
                <GeneratingLoader
                    title="Generating your report"
                    steps={STEPS}
                    note="This usually takes 10-30 seconds. Keep this tab open."
                />
            )}

            <header>
                <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 rounded text-sm text-zinc-500 transition hover:text-zinc-200"
                >
                    <ArrowLeft className="size-4" />
                    Back to reports
                </Link>
                <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-50">New interview report</h1>
                <p className="mt-1.5 text-sm text-zinc-500">
                    We'll compare your resume to the role and build a prep plan around the gaps.
                </p>
            </header>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
                <Card as="form" onSubmit={onSubmit} noValidate className="space-y-6 p-6 sm:p-8">
                    <FileDropzone
                        label="Resume"
                        file={resume}
                        onChange={(file) => {
                            setResume(file)
                            setErrors((e) => ({ ...e, resume: undefined }))
                        }}
                        onError={(message) => setErrors((e) => ({ ...e, resume: message }))}
                        error={errors.resume}
                    />

                    <Textarea
                        label="Job description"
                        hint="Required"
                        rows={9}
                        maxLength={8000}
                        placeholder="Paste the full job post: role, responsibilities, requirements…"
                        value={jobDescription}
                        onChange={(e) => {
                            setJobDescription(e.target.value)
                            if (errors.jobDescription) setErrors((er) => ({ ...er, jobDescription: undefined }))
                        }}
                        error={errors.jobDescription}
                    />

                    <Textarea
                        label="About you"
                        hint="Optional"
                        rows={4}
                        maxLength={2000}
                        placeholder="Your goals, strengths, or anything the resume doesn't show…"
                        value={selfDescription}
                        onChange={(e) => setSelfDescription(e.target.value)}
                    />

                    <Alert>{formError}</Alert>

                    <div className="flex flex-col-reverse gap-3 border-t border-white/[0.06] pt-6 sm:flex-row sm:justify-end">
                        <Button as={Link} to="/" variant="ghost">
                            Cancel
                        </Button>
                        <Button type="submit" size="lg" icon={Sparkles} loading={generating}>
                            Generate report
                        </Button>
                    </div>
                </Card>

                <aside className="space-y-4">
                    <Card className="p-6">
                        <h2 className="text-sm font-medium text-zinc-100">For the best results</h2>
                        <ul className="mt-4 space-y-4">
                            {TIPS.map(({ icon: Icon, text }) => (
                                <li key={text} className="flex gap-3 text-sm text-zinc-400">
                                    <Icon className="mt-0.5 size-4 shrink-0 text-accent-300" />
                                    {text}
                                </li>
                            ))}
                        </ul>
                    </Card>
                    <Card className="p-6">
                        <h2 className="text-sm font-medium text-zinc-100">What you'll get</h2>
                        <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
                            {["Match score out of 100", "Technical & behavioral questions", "Skill gaps by severity", "A day-wise prep plan", "A resume tailored to this job"].map(
                                (item) => (
                                    <li key={item} className="flex items-center gap-2.5">
                                        <span className="size-1.5 rounded-full bg-gradient-to-r from-accent-400 to-teal-300" />
                                        {item}
                                    </li>
                                )
                            )}
                        </ul>
                    </Card>
                </aside>
            </div>
        </div>
    )
}
