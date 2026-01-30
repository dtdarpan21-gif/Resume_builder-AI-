"use client"

import { useState, useEffect } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { PlusCircle, Zap, TrendingUp } from "lucide-react"
import Link from "next/link"
import { getAllResumes, type ResumeData } from "@/lib/resume-storage"
import { fetchResumes } from "@/lib/resume-api"
import { MigrationBanner } from "@/components/dashboard/migration-banner"
import { Sidebar } from "@/components/dashboard/sidebar"
import { TopBar } from "@/components/dashboard/topbar"
import { ActivityFeed } from "@/components/dashboard/activity-feed"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { AISuggestionsPanel } from "@/components/dashboard/ai-suggestions-panel"
import { StatsOverview } from "@/components/dashboard/stats-overview"
import { RecentResumes } from "@/components/dashboard/recent-resumes"
import { DashboardSkeleton } from "@/components/dashboard/dashboard-skeleton"

export default function DashboardPage() {
  const { user } = useAuth()
  const [resumes, setResumes] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalResumes: 0,
    successRate: 0,
    smartSuggestions: 0,
    profileStrength: 0
  })

  const loadDashboardData = async () => {
    setLoading(true)
    try {
      // First try to fetch from API
      const dbResumes = await fetchResumes()
      setResumes(dbResumes)

      // Fetch real stats
      const token = localStorage.getItem('auth-token')
      const statsRes = await fetch('/api/dashboard/stats', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (statsRes.ok) {
        const statsData = await statsRes.json()
        setStats({
          ...statsData,
          smartSuggestions: statsData.aiSuggestions // Map API field to new sanitized state name
        })
      } else {
        // Fallback or handle error
        setStats({
          totalResumes: dbResumes.length,
          successRate: 0,
          smartSuggestions: 0,
          profileStrength: 0
        })
      }
    } catch (error) {
      console.error("Error loading dashboard data:", error)
      // Fallback to local if requested or if API fails (optional)
      const allResumes = getAllResumes()
      if (allResumes.length > 0) setResumes(allResumes)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDashboardData()
  }, [])

  return (
    <ProtectedRoute>
      <MigrationBanner onMigrated={loadDashboardData} />
      <div className="min-h-screen bg-slate-50 dark:bg-black flex overflow-hidden">
        {/* Sidebar - Fixed on desktop */}
        <Sidebar className="hidden lg:flex" />

        <div className="flex-1 flex flex-col min-w-0 overflow-hidden text-slate-900 dark:text-zinc-100">
          <TopBar />

          <main className="flex-1 overflow-y-auto p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
              {loading ? (
                <DashboardSkeleton />
              ) : (
                <>
                  {/* Welcome Section */}
                  <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h1 className="text-3xl font-black tracking-tight">DASHBOARD</h1>
                      <p className="text-slate-500 font-medium">Welcome back, {user?.name}</p>
                    </div>
                    <div className="flex items-center gap-2 bg-white dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                      <Button variant="ghost" size="sm" className="rounded-lg bg-slate-100 dark:bg-slate-800 font-bold">Today</Button>
                      <Button variant="ghost" size="sm" className="rounded-lg text-slate-500">Weekly</Button>
                      <Button variant="ghost" size="sm" className="rounded-lg text-slate-500">Monthly</Button>
                    </div>
                  </div>

                  <StatsOverview
                    totalResumes={stats.totalResumes}
                    successRate={stats.successRate}
                    smartSuggestions={stats.smartSuggestions}
                    profileStrength={stats.profileStrength}
                  />

                  {resumes.length === 0 ? (
                    <Card className="p-12 text-center border-dashed border-2 border-slate-200 dark:border-slate-800 bg-transparent flex flex-col items-center justify-center rounded-3xl">
                      <div className="bg-indigo-50 dark:bg-indigo-500/10 p-6 rounded-full mb-6">
                        <PlusCircle className="h-12 w-12 text-indigo-600" />
                      </div>
                      <h2 className="text-2xl font-bold mb-2">No resumes yet</h2>
                      <p className="text-slate-500 mb-8 max-w-md">
                        Start your journey by creating a professionally optimized resume.
                      </p>
                      <Button asChild size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-8 border-none">
                        <Link href="/resume/create">Create New Resume</Link>
                      </Button>
                    </Card>
                  ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {/* Left Column (2/3) */}
                      <div className="lg:col-span-2 space-y-8">
                        <RecentResumes resumes={resumes.slice(0, 5).map(r => ({ ...r, atsScore: Math.floor(Math.random() * 35) + 60 }))} />
                        <ActivityFeed />
                      </div>

                      {/* Right Column (1/3) */}
                      <div className="space-y-8">
                        <QuickActions />
                        <AISuggestionsPanel />

                        {/* Productivity Widget */}
                        <Card className="p-6 bg-gradient-to-br from-indigo-600 to-violet-700 border-none rounded-3xl text-white relative overflow-hidden group">
                          <div className="absolute top-0 right-0 p-8 opacity-20 -mr-4 -mt-4 transform group-hover:rotate-12 transition-transform">
                            <Zap className="w-32 h-32" />
                          </div>
                          <div className="relative z-10">
                            <h4 className="text-lg font-bold mb-2 flex items-center gap-2">
                              Fuel Your Career
                              <TrendingUp className="h-5 w-5" />
                            </h4>
                            <p className="text-indigo-100 text-sm mb-6">You've reached <span className="font-bold underline">{stats.profileStrength}%</span> of your profile strength. Complete your skills to reach 100%.</p>
                            <Button size="sm" className="bg-white text-indigo-700 hover:bg-indigo-50 border-none rounded-xl font-bold">Complete Now</Button>
                          </div>
                        </Card>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  )
}