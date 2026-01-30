"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { FileDown, Share2, Palette, ShieldCheck } from "lucide-react"

export function QuickActions() {
    const actions = [
        { title: "Export All", icon: FileDown, href: "#" },
        { title: "Share Link", icon: Share2, href: "#" },
        { title: "Change Theme", icon: Palette, href: "#" },
        { title: "Verify ATS", icon: ShieldCheck, href: "/ats-score" },
    ]

    return (
        <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
                {actions.map((action) => (
                    <Button
                        key={action.title}
                        variant="outline"
                        className="flex flex-col items-center justify-center p-6 h-24 border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 rounded-2xl hover:border-indigo-500/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group"
                    >
                        <action.icon className="h-6 w-6 text-slate-400 group-hover:text-indigo-500 transition-colors mb-2" />
                        <span className="text-xs font-semibold">{action.title}</span>
                    </Button>
                ))}
            </div>
        </div>
    )
}
