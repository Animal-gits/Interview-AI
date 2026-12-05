import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { Button } from "../components/ui/Button"
import { Logo } from "../components/ui/Logo"

export default function NotFoundPage() {
    return (
        <div className="grid min-h-dvh place-items-center px-4">
            <div className="text-center">
                <Logo className="mb-12" />
                <p className="bg-gradient-to-b from-zinc-200 to-zinc-700 bg-clip-text font-mono text-8xl font-semibold text-transparent">
                    404
                </p>
                <h1 className="mt-4 text-xl font-semibold text-zinc-100">This page doesn't exist</h1>
                <p className="mt-2 text-sm text-zinc-500">The link may be broken, or the page may have moved.</p>
                <Button as={Link} to="/" variant="secondary" icon={ArrowLeft} className="mt-8">
                    Back home
                </Button>
            </div>
        </div>
    )
}
