"use client"

import { Card } from "@/components/ui/card"
import { FileText, Award, Lightbulb, Zap } from "lucide-react"

interface StatsOverviewProps {
    totalResumes: number
    successRate: number
    smartSuggestions: number
    profileStrength: number
}

export function StatsOverview({
    totalResumes,
    successRate,
    smartSuggestions,
    profileStrength
}: StatsOverviewProps) {
    const stats = [
        {
            label: "Total Resumes",
            value: totalResumes,
            icon: FileText,
            color: "text-blue-500",
            bg: "bg-blue-500/10",
        },
        {
            label: "Success Rate",
            value: `${successRate}%`,
            icon: Award,
            color: "text-emerald-500",
            bg: "bg-emerald-500/10",
        },
        {
            label: "Smart Suggestions",
            value: smartSuggestions,
            icon: Lightbulb,
            color: "text-indigo-500",
            bg: "bg-indigo-500/10",
        },
        {
            label: "Profile Strength",
            value: `${profileStrength}%`,
            icon: Zap,
            color: "text-amber-500",
            bg: "bg-amber-500/10",
        }
    ]

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
                <Card key={index} className="p-6 border-slate-200/50 dark:border-slate-800/50 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md rounded-2xl hover:bg-white dark:hover:bg-slate-800 transition-all duration-300 group">
                    <div className="flex items-center justify-between mb-3">
                        <div className={`${stat.bg} p-2 rounded-xl group-hover:scale-110 transition-transform`}>
                            <stat.icon className={`h-5 w-5 ${stat.color}`} />
                        </div>
                        <div className="bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full">
                            +12%
                        </div>
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                        <p className="text-2xl font-black text-slate-900 dark:text-zinc-100 mt-1">{stat.value}</p>
                    </div>
                </Card>
            ))}
        </div>
    )
}
