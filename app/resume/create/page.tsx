"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Logo } from "@/components/logo"
import { useRouter } from "next/navigation"
import { PersonalInfoForm } from "@/components/resume/personal-info-form"
import { ExperienceForm } from "@/components/resume/experience-form"
import { EducationForm } from "@/components/resume/education-form"
import { SkillsForm } from "@/components/resume/skills-form"
import { ProjectsForm } from "@/components/resume/projects-form"
import { CertificationsForm } from "@/components/resume/certifications-form"
import { AchievementsForm } from "@/components/resume/achievements-form"
import { ChevronLeft, Save } from "lucide-react"
import { saveResume } from "@/lib/resume-storage"
import { ThemeToggle } from "@/components/theme-toggle"
import { TemplateSelector } from "@/components/template-selector"
import { useResume } from "@/contexts/resume-context"
import { ColorFontCustomizer } from "@/components/color-font-customizer"
import { AuthenticatedHeader } from "@/components/authenticated-header"
import { createResume } from "@/lib/resume-api"

type FormTab =
  | "personal"
  | "experience"
  | "education"
  | "skills"
  | "projects"
  | "certifications"
  | "achievements"
  | "customize"

import { ResumePreview } from "@/components/resume-preview"

export default function CreateResumePage() {
  const router = useRouter()
  const { customization, resumeData, updatePartialData } = useResume()
  const [activeTab, setActiveTab] = useState<FormTab>("personal")
  const [isSaving, setIsSaving] = useState(false)
  const [resumeTitle, setResumeTitle] = useState("")

  const tabs: { id: FormTab; label: string; icon: string }[] = [
    { id: "personal", label: "Personal Info", icon: "👤" },
    { id: "experience", label: "Experience", icon: "💼" },
    { id: "education", label: "Education", icon: "🎓" },
    { id: "skills", label: "Skills", icon: "⚡" },
    { id: "projects", label: "Projects", icon: "📁" },
    { id: "certifications", label: "Certifications", icon: "🏆" },
    { id: "achievements", label: "Achievements", icon: "⭐" },
    { id: "customize", label: "Customize", icon: "🎨" },
  ]

  const handleSave = async () => {
    setIsSaving(true)
    try {
      const title =
        resumeTitle.trim() ||
        (resumeData.personal.fullName
          ? `${resumeData.personal.fullName}'s Resume`
          : `Resume - ${new Date().toLocaleDateString()}`)

      await createResume({
        title,
        data: resumeData,
        templateId: customization.template
      })

      router.push("/dashboard")
    } catch (error) {
      console.error("Error saving resume:", error)
      setIsSaving(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-black">
      <AuthenticatedHeader />

      <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden">
        {/* Toolbar */}
        <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-b border-border p-4 flex items-center justify-between px-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => router.push("/dashboard")}>
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div className="h-6 w-px bg-border mx-2" />
            <input
              type="text"
              value={resumeTitle}
              onChange={(e) => setResumeTitle(e.target.value)}
              placeholder="Untitled Resume"
              className="bg-transparent border-none font-bold text-lg focus:outline-none focus:ring-0 w-64"
            />
          </div>
          <Button onClick={handleSave} disabled={isSaving} className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl">
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? "Saving..." : "Save Resume"}
          </Button>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Left: Editor */}
          <div className="w-full lg:w-1/2 flex h-full overflow-hidden">
            {/* Sidebar */}
            <div className="w-20 border-r border-border bg-white dark:bg-slate-900 flex flex-col items-center py-6 gap-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  title={tab.label}
                  className={`p-3 rounded-xl transition-all ${activeTab === tab.id ? "bg-indigo-600 text-white" : "text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                >
                  <span className="text-xl">{tab.icon}</span>
                </button>
              ))}
            </div>

            {/* Form */}
            <div className="flex-1 overflow-y-auto p-8">
              <div className="max-w-2xl mx-auto pb-20">
                {activeTab === "personal" && (
                  <PersonalInfoForm
                    data={resumeData.personal}
                    onChange={(data) => updatePartialData("personal", data)}
                  />
                )}

                {activeTab === "experience" && (
                  <ExperienceForm
                    data={resumeData.experience}
                    onChange={(data) => updatePartialData("experience", data)}
                  />
                )}

                {activeTab === "education" && (
                  <EducationForm
                    data={resumeData.education}
                    onChange={(data) => updatePartialData("education", data)}
                  />
                )}

                {activeTab === "skills" && (
                  <SkillsForm
                    data={resumeData.skills}
                    onChange={(data) => updatePartialData("skills", data)}
                  />
                )}

                {activeTab === "projects" && (
                  <ProjectsForm
                    data={resumeData.projects}
                    onChange={(data) => updatePartialData("projects", data)}
                  />
                )}

                {activeTab === "certifications" && (
                  <CertificationsForm
                    data={resumeData.certifications}
                    onChange={(data) => updatePartialData("certifications", data)}
                  />
                )}

                {activeTab === "achievements" && (
                  <AchievementsForm
                    data={resumeData.achievements}
                    onChange={(data) => updatePartialData("achievements", data)}
                  />
                )}

                {activeTab === "customize" && (
                  <div className="space-y-8">
                    <TemplateSelector />
                    <ColorFontCustomizer />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Preview (Sticky/Scrollable) */}
          <div className="hidden lg:flex lg:w-1/2 bg-slate-200 dark:bg-black/50 overflow-y-auto border-l border-border">
            <ResumePreview data={resumeData} customization={customization} />
          </div>
        </div>
      </div>
    </main>
  )
}
