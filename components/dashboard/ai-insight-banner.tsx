"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, ArrowRight } from "lucide-react"
import Link from "next/link"

interface AIInsightBannerProps {
    insight?: string
}

export function AIInsightBanner({ insight }: AIInsightBannerProps) {
    const defaultInsight = "Your ATS score improved by +12 this week! Keep optimizing."

    return (
        <Card className="relative overflow-hidden border-none bg-gradient-to-r from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-900 p-6 text-zinc-900 dark:text-zinc-100 shadow-md mb-8">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <Sparkles className="h-24 w-24 text-zinc-400" />
            </div>
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className="bg-white/40 dark:bg-zinc-700/40 p-3 rounded-full backdrop-blur-sm">
                        <Sparkles className="h-6 w-6 text-zinc-700 dark:text-zinc-300" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">AI Insight</h3>
                        <p className="text-zinc-700 dark:text-zinc-300">{insight || defaultInsight}</p>
                    </div>
                </div>
                <Button asChild className="bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 whitespace-nowrap shadow-sm">
                    <Link href="/ai-suggestions" className="flex items-center gap-2">
                        Improve Now <ArrowRight className="h-4 w-4" />
                    </Link>
                </Button>
            </div>
        </Card>
    )
}
