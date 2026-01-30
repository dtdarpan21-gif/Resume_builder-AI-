"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  Sparkles,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Copy,
  ChevronRight,
  User,
  Zap,
  Briefcase
} from "lucide-react"
import { AuthenticatedHeader } from "@/components/authenticated-header"
import { AuthenticatedFooter } from "@/components/authenticated-footer"

export default function AISuggestionsPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [results, setResults] = useState<any>(null)

  const [formData, setFormData] = useState({
    experienceLevel: "",
    domain: "",
    resumeText: ""
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.experienceLevel || !formData.domain) {
      setError("Please select both experience level and domain")
      return
    }

    setLoading(true)
    setError(null)
    setResults(null)

    try {
      const response = await fetch('/api/ai/ats-suggestions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (!response.ok) throw new Error("Failed to get suggestions")
      const data = await response.json()
      setResults(data)
    } catch (err) {
      setError("AI service is temporarily unavailable. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text: string[]) => {
    const formattedText = text.join("\n")
    navigator.clipboard.writeText(formattedText)
    // You could add a toast here
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AuthenticatedHeader />

      <main className="container mx-auto px-4 py-8 flex-1">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.back()}
              className="rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Resume Optimization Engine</h1>
              <p className="text-muted-foreground">Tailor your resume for ATS with role-specific technical insights</p>
            </div>
          </div>

          {!results ? (
            <Card className="p-8 border-none shadow-sm dark:bg-zinc-900/50">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <User className="h-4 w-4 text-zinc-500" />
                      Experience Level *
                    </label>
                    <Select onValueChange={(v) => handleInputChange("experienceLevel", v)}>
                      <SelectTrigger className="border-zinc-200 dark:border-zinc-800">
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Fresher (0–1 years)">Fresher (0–1 years)</SelectItem>
                        <SelectItem value="Junior (1–3 years)">Junior (1–3 years)</SelectItem>
                        <SelectItem value="Mid-Level (3–6 years)">Mid-Level (3–6 years)</SelectItem>
                        <SelectItem value="Senior (6+ years)">Senior (6+ years)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-zinc-500" />
                      Technology Domain *
                    </label>
                    <Select onValueChange={(v) => handleInputChange("domain", v)}>
                      <SelectTrigger className="border-zinc-200 dark:border-zinc-800">
                        <SelectValue placeholder="Select domain" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Frontend (React/Next.js)">Frontend (React/Next.js)</SelectItem>
                        <SelectItem value="Backend (Java/Spring Boot)">Backend (Java/Spring Boot)</SelectItem>
                        <SelectItem value="Full Stack (MERN)">Full Stack (MERN)</SelectItem>
                        <SelectItem value="Data Science">Data Science</SelectItem>
                        <SelectItem value="Machine Learning">Machine Learning</SelectItem>
                        <SelectItem value="DevOps">DevOps</SelectItem>
                        <SelectItem value="Cyber Security">Cyber Security</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Zap className="h-4 w-4 text-zinc-500" />
                    Current Resume Content (Optional)
                  </label>
                  <Textarea
                    placeholder="Paste your resume summary or project section to get more personalized suggestions..."
                    className="h-32 border-zinc-200 dark:border-zinc-800 resize-none focus:ring-zinc-400"
                    onChange={(e) => handleInputChange("resumeText", e.target.value)}
                  />
                </div>

                {error && (
                  <div className="p-3 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900 text-rose-600 dark:text-rose-400 rounded-lg text-sm flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    {error}
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 py-6 text-lg"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Analyzing resume...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-5 w-5" />
                      Get Smart Suggestions
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-8 pt-8 border-t border-zinc-100 dark:border-zinc-800 text-center">
                <p className="text-xs text-muted-foreground uppercase tracking-wider">
                  Select your profile to get industry-standard guidance
                </p>
              </div>
            </Card>
          ) : (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Results Top Header */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 border-none shadow-sm dark:bg-zinc-900/50 flex flex-col justify-center">
                  <p className="text-sm text-muted-foreground mb-1 uppercase tracking-wider font-semibold">ATS Compatibility Score</p>
                  <div className="flex items-end gap-2 mb-4">
                    <span className="text-5xl font-bold text-zinc-900 dark:text-zinc-100">{results.atsScoreEstimate}%</span>
                    <span className="text-sm text-zinc-500 mb-1">Estimated</span>
                  </div>
                  <Progress value={results.atsScoreEstimate} className="h-2 bg-zinc-100 dark:bg-zinc-800" />
                </Card>

                <Card className="p-6 border-none shadow-sm dark:bg-zinc-900/50">
                  <p className="text-sm text-muted-foreground mb-3 uppercase tracking-wider font-semibold">Recommended Keywords</p>
                  <div className="flex flex-wrap gap-2">
                    {results.missingKeywords.map((tag: string) => (
                      <Badge key={tag} variant="secondary" className="bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 border-none px-3 py-1">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Detailed Suggestions */}
              <div className="space-y-6">
                {Object.entries(results.suggestions).map(([key, items]: [string, any]) => (
                  items && items.length > 0 && (
                    <Card key={key} className="p-6 border-none shadow-sm dark:bg-zinc-900/50 overflow-hidden group">
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold flex items-center gap-2 capitalize">
                          {key === "experience" ? "Professional Experience" : key}
                          <CheckCircle2 className="h-5 w-5 text-zinc-400" />
                        </h3>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(items)}
                          className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                        >
                          <Copy className="h-4 w-4 mr-2" />
                          Copy Section
                        </Button>
                      </div>
                      <div className="space-y-4">
                        {items.map((suggestion: string, i: number) => (
                          <div key={i} className="flex gap-4 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700">
                            <div className="text-zinc-400 mt-1 flex-shrink-0">
                              <ChevronRight className="h-4 w-4" />
                            </div>
                            <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                              {suggestion}
                            </p>
                          </div>
                        ))}
                      </div>
                    </Card>
                  )
                ))}
              </div>

              <div className="flex justify-center pb-12">
                <Button
                  variant="outline"
                  onClick={() => setResults(null)}
                  className="border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
                >
                  Start New Analysis
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>

      <AuthenticatedFooter />
    </div>
  )
}
