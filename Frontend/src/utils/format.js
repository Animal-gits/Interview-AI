const relativeFormatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" })
const dateFormatter = new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric" })

const UNITS = [
    ["year", 60 * 60 * 24 * 365],
    ["month", 60 * 60 * 24 * 30],
    ["week", 60 * 60 * 24 * 7],
    ["day", 60 * 60 * 24],
    ["hour", 60 * 60],
    ["minute", 60],
]

export const formatRelative = (value) => {
    const seconds = (new Date(value).getTime() - Date.now()) / 1000
    for (const [unit, size] of UNITS) {
        if (Math.abs(seconds) >= size) {
            return relativeFormatter.format(Math.round(seconds / size), unit)
        }
    }
    return "just now"
}

export const formatDate = (value) => dateFormatter.format(new Date(value))

export const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

// Colour + wording for a 0-100 match score
export const scoreTone = (score = 0) => {
    if (score >= 75) {
        return { label: "Strong match", text: "text-emerald-400", bg: "bg-emerald-400/10", ring: "ring-emerald-400/20" }
    }
    if (score >= 50) {
        return { label: "Good match", text: "text-teal-300", bg: "bg-teal-300/10", ring: "ring-teal-300/20" }
    }
    if (score >= 30) {
        return { label: "Partial match", text: "text-amber-400", bg: "bg-amber-400/10", ring: "ring-amber-400/20" }
    }
    return { label: "Low match", text: "text-rose-400", bg: "bg-rose-400/10", ring: "ring-rose-400/20" }
}

export const getInitials = (name = "") =>
    name
        .split(/[\s._-]+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join("") || "?"
