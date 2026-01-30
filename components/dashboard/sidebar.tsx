"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
    Home,
    FileText,
    Sparkles,
    Calculator,
    LogOut,
    Zap,
    TrendingUp,
    LayoutDashboard
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "My Resumes", href: "/resumes", icon: FileText },
    { name: "Resume Optimizer", href: "/ai-suggestions", icon: Sparkles },
    { name: "ATS Checker", href: "/ats-score", icon: Calculator },
]

export function Sidebar({ className = "" }: { className?: string }) {
    const pathname = usePathname()

    return (
        <div className={cn(
            "flex flex-col h-screen w-64 border-r border-slate-200/50 dark:border-slate-800/50 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl sticky top-0 z-50",
            className
        )}>
            {/* Logo */}
            <div className="p-6 flex items-center gap-3">
                <div className="bg-indigo-600 p-2 rounded-xl">
                    <Sparkles className="h-6 w-6 text-white" />
                </div>
                <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-zinc-100">Lakhnipro</span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-4 space-y-1">
                {navigation.map((item) => {
                    const isActive = pathname === item.href
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group relative",
                                isActive
                                    ? "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-zinc-100"
                            )}
                        >
                            {isActive && (
                                <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-indigo-600 rounded-r-full" />
                            )}
                            <item.icon className={cn(
                                "h-5 w-5 transition-colors",
                                isActive ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-zinc-300"
                            )} />
                            {item.name}
                        </Link>
                    )
                })}
            </nav>

            {/* Upgrade Card */}
            <div className="p-4 mx-4 mb-6 rounded-2xl bg-slate-900 dark:bg-zinc-800 border border-slate-800 dark:border-zinc-700 overflow-hidden relative group">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-indigo-600/20 rounded-full blur-2xl group-hover:bg-indigo-600/30 transition-colors" />
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="p-1.5 bg-indigo-600 rounded-lg">
                            <Zap className="h-4 w-4 text-white" />
                        </div>
                        <span className="text-sm font-bold text-white">Pro Plan</span>
                    </div>
                    <p className="text-xs text-slate-400 mb-4">Unlimited smart recommendations and premium templates.</p>
                    <Button size="sm" className="w-full bg-white text-slate-900 hover:bg-slate-100 border-none font-bold">
                        Upgrade Now
                    </Button>
                </div>
            </div>
        </div>
    )
}
