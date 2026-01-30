"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Edit2, ExternalLink, Calendar, Clock, ChevronRight, FileText, Download } from "lucide-react"
import Link from "next/link"
import type { ResumeData } from "@/lib/resume-storage"

interface RecentResumesProps {
    resumes: (ResumeData & { atsScore?: number })[]
    hideHeader?: boolean
}

export function RecentResumes({ resumes, hideHeader = false }: RecentResumesProps) {
    const getScoreColor = (score?: number) => {
        if (!score) return "text-slate-400"
        if (score >= 80) return "text-emerald-500"
        if (score >= 60) return "text-amber-500"
        return "text-rose-500"
    }

    if (resumes.length === 0) return null

    return (
        <div className="mt-8">
            {!hideHeader && (
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
                        Recent Resumes
                    </h2>
                    <Button asChild variant="ghost" size="sm" className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                        <Link href="/resumes">
                            View All <ChevronRight className="h-3 w-3 ml-1" />
                        </Link>
                    </Button>
                </div>
            )}
            <div className="space-y-3">
                {resumes.map((resume) => (
                    <Card key={resume.id} className="p-4 border-slate-200/50 dark:border-slate-800/50 bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm hover:bg-white dark:hover:bg-slate-800 transition-all duration-300 group rounded-2xl cursor-pointer">
                        <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-4 flex-1">
                                <div className="bg-indigo-600/10 p-3 rounded-xl group-hover:bg-indigo-600 group-hover:scale-110 transition-all duration-300">
                                    <FileText className="h-6 w-6 text-indigo-600 group-hover:text-white transition-colors" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <h4 className="font-bold text-slate-900 dark:text-zinc-100 truncate">{resume.title}</h4>
                                        <div className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full">
                                            Completed
                                        </div>
                                    </div>
                                    <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                                        <Clock className="h-3 w-3" />
                                        Edited {new Date(resume.updatedAt).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-8">
                                <div className="hidden sm:flex flex-col items-end">
                                    <div className="flex items-center gap-2">
                                        <p className="text-sm font-bold text-slate-900 dark:text-zinc-100">{resume.atsScore}%</p>
                                        <div className={`w-2 h-2 rounded-full bg-current ${getScoreColor(resume.atsScore)}`} />
                                    </div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">ATS Score</p>
                                </div>

                                <div className="flex items-center gap-1">
                                    <Button asChild variant="ghost" size="icon" className="h-9 w-9 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-indigo-600">
                                        <Link href={`/resume/edit/${resume.id}`}>
                                            <Edit2 className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                    <Button asChild variant="ghost" size="icon" className="h-9 w-9 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-indigo-600">
                                        <Link href={`/resume/export/${resume.id}`}>
                                            <Download className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                    <Button asChild variant="ghost" size="icon" className="h-9 w-9 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-emerald-600">
                                        <Link href={`/ats-score?resumeId=${resume.id}`}>
                                            <ExternalLink className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    )
}
