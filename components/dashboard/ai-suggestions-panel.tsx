"use client"

import { Card } from "@/components/ui/card"
import { Sparkles, AlertCircle, CheckCircle, Info, ChevronRight, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

const suggestions = [
    {
        type: "Fix Required",
        text: "Add missing contact information to increase reachability.",
        icon: AlertCircle,
        color: "text-rose-500",
        bg: "bg-rose-500/10",
        cta: "Fix Now"
    },
    {
        type: "Optimized",
        text: "Job summary is well-written and includes key technologies.",
        icon: CheckCircle,
        color: "text-emerald-500",
        bg: "bg-emerald-500/10",
        cta: "View"
    },
    {
        type: "Recommendation",
        text: "Include 3 more quantified achievements in your latest role.",
        icon: Zap,
        color: "text-indigo-500",
        bg: "bg-indigo-500/10",
        cta: "Add"
    }
]

export function AISuggestionsPanel() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Smart Recommendations</h3>
                <Sparkles className="h-4 w-4 text-indigo-500" />
            </div>

            <div className="space-y-3">
                {suggestions.map((item, i) => (
                    <Card key={i} className="p-4 border-slate-200/50 dark:border-slate-800/50 bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm rounded-2xl hover:bg-white/60 dark:hover:bg-slate-800/60 transition-colors group">
                        <div className="flex gap-4">
                            <div className={`${item.bg} p-2 rounded-xl h-fit`}>
                                <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-1">
                                    <span className={`text-[10px] font-bold uppercase tracking-widest ${item.color}`}>
                                        {item.type}
                                    </span>
                                </div>
                                <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">{item.text}</p>
                                <Button variant="ghost" size="sm" className="h-7 px-3 text-[11px] font-bold bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-500/20 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg transition-colors">
                                    {item.cta}
                                    <ChevronRight className="h-3 w-3 ml-1" />
                                </Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    )
}
