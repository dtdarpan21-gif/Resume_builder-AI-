"use client"

import { Card } from "@/components/ui/card"
import { CheckCircle2, Clock, FileText, Sparkles } from "lucide-react"

const activities = [
    {
        id: 1,
        type: "edit",
        title: "Updated Software Engineer Resume",
        time: "2 hours ago",
        icon: FileText,
        color: "text-blue-500",
        bg: "bg-blue-500/10"
    },
    {
        id: 2,
        type: "ai",
        title: "AI Analysis: ATS Score up by 15%",
        time: "5 hours ago",
        icon: Sparkles,
        color: "text-indigo-500",
        bg: "bg-indigo-500/10"
    },
    {
        id: 3,
        type: "download",
        title: "Downloaded Marketing Resume",
        time: "Yesterday",
        icon: CheckCircle2,
        color: "text-emerald-500",
        bg: "bg-emerald-500/10"
    }
]

export function ActivityFeed() {
    return (
        <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Recent Activity</h3>
            <div className="space-y-4">
                {activities.map((activity) => (
                    <div key={activity.id} className="flex gap-4 group">
                        <div className="flex flex-col items-center">
                            <div className={`${activity.bg} p-2 rounded-xl`}>
                                <activity.icon className={`h-4 w-4 ${activity.color}`} />
                            </div>
                            <div className="w-px flex-1 bg-slate-200 dark:bg-slate-800 my-2 group-last:hidden" />
                        </div>
                        <div className="pb-6">
                            <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100">{activity.title}</p>
                            <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {activity.time}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
