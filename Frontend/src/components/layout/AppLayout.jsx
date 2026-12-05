import { Link, NavLink, Outlet } from "react-router-dom"
import { LayoutGrid, Plus } from "lucide-react"
import { cn } from "../../utils/cn"
import { Button } from "../ui/Button"
import { Logo } from "../ui/Logo"
import { UserMenu } from "./UserMenu"

const NAV_ITEMS = [{ to: "/", label: "Reports", icon: LayoutGrid, end: true }]

export function AppLayout() {
    return (
        <div className="flex min-h-dvh flex-col">
            <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-ink-950/70 backdrop-blur-xl">
                <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
                    <Link to="/" aria-label="PrepLens home" className="rounded-lg">
                        <Logo />
                    </Link>

                    <nav className="hidden items-center gap-1 sm:flex">
                        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
                            <NavLink
                                key={to}
                                to={to}
                                end={end}
                                className={({ isActive }) =>
                                    cn(
                                        "flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm transition",
                                        isActive ? "bg-white/[0.06] text-zinc-50" : "text-zinc-500 hover:text-zinc-200"
                                    )
                                }
                            >
                                <Icon className="size-4" />
                                {label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="ml-auto flex items-center gap-2">
                        <Button as={Link} to="/reports/new" size="sm" icon={Plus} className="h-9">
                            <span className="hidden sm:inline">New report</span>
                            <span className="sm:hidden">New</span>
                        </Button>
                        <UserMenu />
                    </div>
                </div>
            </header>

            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
                <Outlet />
            </main>

            <footer className="border-t border-white/[0.04] py-6 text-center text-xs text-zinc-600">
                PrepLens · AI-generated guidance, always review before your interview
            </footer>
        </div>
    )
}
