"use client"

import { Progress } from "@/components/ui/progress"
import { CheckCircle, Circle, AlertCircle } from "lucide-react"
import { validateResumeData, getCompletionPercentage } from "@/lib/resume-validation"

interface ResumeProgressProps {
  formData: {
    personal: {
      fullName: string
      email: string
      mobile: string
      address: string
      about: string
    }
    experience: Array<{
      company: string
      position: string
      startDate: string
      endDate: string
      description: string
    }>
    education: Array<{
      institution: string
      degree: string
      field: string
      graduationDate: string
      details: string
    }>
    skills: Array<{
      category: string
      skills: string
    }>
    projects: Array<{
      title: string
      description: string
      technologies: string
      link: string
    }>
    certifications: Array<{
      name: string
      issuer: string
      date: string
      credentialId: string
    }>
    achievements: Array<{
      title: string
      description: string
    }>
  }
}

export function ResumeProgress({ formData }: ResumeProgressProps) {
  const validation = validateResumeData(formData)
  const progressPercentage = getCompletionPercentage(formData)

  const sections = [
    {
      name: "Personal Info",
      completed: !!(formData.personal.fullName && formData.personal.email && formData.personal.mobile),
      required: true
    },
    {
      name: "Experience",
      completed: formData.experience.some(exp => exp.company && exp.position),
      required: true
    },
    {
      name: "Education",
      completed: formData.education.some(edu => edu.institution && edu.degree),
      required: true
    },
    {
      name: "Professional Summary",
      completed: !!formData.personal.about,
      required: false
    },
    {
      name: "Skills",
      completed: formData.skills.some(skill => skill.category && skill.skills),
      required: false
    },
    {
      name: "Projects",
      completed: formData.projects.some(project => project.title && project.description),
      required: false
    },
    {
      name: "Certifications",
      completed: formData.certifications.some(cert => cert.name && cert.issuer),
      required: false
    },
    {
      name: "Achievements",
      completed: formData.achievements.some(achievement => achievement.title && achievement.description),
      required: false
    }
  ]

  const completedSections = sections.filter(section => section.completed).length
  const totalSections = sections.length

  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-foreground">Resume Progress</h3>
          <span className="text-sm text-muted-foreground">
            {progressPercentage}% complete
          </span>
        </div>
        <Progress value={progressPercentage} className="h-2" />
      </div>
      
      <div className="space-y-2">
        {sections.map((section) => (
          <div key={section.name} className="flex items-center gap-2 text-sm">
            {section.completed ? (
              <CheckCircle className="w-4 h-4 text-green-500" />
            ) : (
              <Circle className="w-4 h-4 text-muted-foreground" />
            )}
            <span className={section.completed ? "text-foreground" : "text-muted-foreground"}>
              {section.name}
              {section.required && <span className="text-red-500 ml-1">*</span>}
            </span>
          </div>
        ))}
      </div>
      
      {!validation.isValid && (
        <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-4 h-4 text-yellow-600" />
            <span className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
              Missing Required Fields
            </span>
          </div>
          <ul className="text-xs text-yellow-700 dark:text-yellow-300 space-y-1">
            {validation.missingFields.map((field, index) => (
              <li key={index}>• {field}</li>
            ))}
          </ul>
        </div>
      )}
      
      <p className="text-xs text-muted-foreground">
        * Required sections for a complete resume
      </p>
    </div>
  )
}