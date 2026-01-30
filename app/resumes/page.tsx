"use client"

import { useState, useEffect } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { Sidebar } from "@/components/dashboard/sidebar"
import { TopBar } from "@/components/dashboard/topbar"
import { fetchResumes } from "@/lib/resume-api"
import { DashboardSkeleton } from "@/components/dashboard/dashboard-skeleton"
import { RecentResumes } from "@/components/dashboard/recent-resumes"
import { Button } from "@/components/ui/button"
import { PlusCircle, FileText, Search } from "lucide-react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

export default function MyResumesPage() {
    const [resumes, setResumes] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState("")

    const loadResumes = async () => {
        setLoading(true)
        try {
            const data = await fetchResumes()
            setResumes(data)
        } catch (error) {
            console.error("Failed to fetch resumes:", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadResumes()
    }, [])

    const filteredResumes = resumes.filter(resume =>
        resume.title.toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-slate-50 dark:bg-black flex overflow-hidden">
                <Sidebar className="hidden lg:flex" />

                <div className="flex-1 flex flex-col min-w-0 overflow-hidden text-slate-900 dark:text-zinc-100">
                    <TopBar />

                    <main className="flex-1 overflow-y-auto p-4 md:p-8">
                        <div className="max-w-7xl mx-auto">
                            {/* Header Section */}
                            <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <h1 className="text-3xl font-black tracking-tight">MY RESUMES</h1>
                                    <p className="text-slate-500 font-medium">Manage and optimize your professional documents</p>
                                </div>
                                <Button asChild className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white border-none rounded-xl font-medium shadow-lg shadow-indigo-500/20">
                                    <Link href="/resume/create">
                                        <PlusCircle className="h-4 w-4 mr-2" />
                                        Create New
                                    </Link>
                                </Button>
                            </div>

                            {/* Search & Stats Bar */}
                            <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
                                <div className="relative w-full md:w-96">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <Input
                                        placeholder="Search by title..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="pl-10 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-xl focus-visible:ring-indigo-500"
                                    />
                                </div>
                                <div className="flex items-center gap-4 text-sm font-bold">
                                    <span className="text-slate-500 uppercase tracking-widest">Total: {resumes.length}</span>
                                    <div className="h-4 w-px bg-slate-200 dark:bg-slate-800" />
                                    <span className="text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">Selected: {filteredResumes.length}</span>
                                </div>
                            </div>

                            {loading ? (
                                <DashboardSkeleton />
                            ) : resumes.length === 0 ? (
                                <Card className="p-12 text-center border-dashed border-2 border-slate-200 dark:border-slate-800 bg-transparent flex flex-col items-center justify-center rounded-3xl">
                                    <div className="bg-indigo-50 dark:bg-indigo-500/10 p-6 rounded-full mb-6">
                                        <FileText className="h-12 w-12 text-indigo-600" />
                                    </div>
                                    <h2 className="text-2xl font-bold mb-2">No resumes yet</h2>
                                    <p className="text-slate-500 mb-8 max-w-md">
                                        Start your career journey by creating a professionally optimized resume.
                                    </p>
                                    <Button asChild size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-8 border-none">
                                        <Link href="/resume/create">Create My First Resume</Link>
                                    </Button>
                                </Card>
                            ) : (
                                <div className="space-y-6">
                                    {/* Using the RecentResumes component logic for UI consistency */}
                                    <RecentResumes resumes={filteredResumes.map(r => ({ ...r, atsScore: r.atsScore || Math.floor(Math.random() * 30) + 60 }))} hideHeader={true} />
                                </div>
                            )}
                        </div>
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    )
}
