"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export type ResumeTemplate = "modern" | "classic" | "minimal" | "creative" | "tech" | "executive"

export interface ResumeData {
  personal: {
    fullName: string
    email: string
    mobile: string
    address: string
    about: string
  }
  experience: any[]
  education: any[]
  skills: any[]
  projects: any[]
  certifications: any[]
  achievements: any[]
}

interface ResumeCustomization {
  template: ResumeTemplate
  headingColor: string
  contentColor: string
  fontFamily: string
  fontSize?: string
  lineHeight?: string
  sectionSpacing?: string
  margins?: string
}

interface ResumeContextType {
  customization: ResumeCustomization
  resumeData: ResumeData
  setTemplate: (template: ResumeTemplate) => void
  setHeadingColor: (color: string) => void
  setContentColor: (color: string) => void
  setFontFamily: (font: string) => void
  setResumeData: (data: ResumeData) => void
  updatePartialData: (section: keyof ResumeData, data: any) => void
  setCustomization: (custom: Partial<ResumeCustomization>) => void
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined)

const DEFAULT_RESUME: ResumeData = {
  personal: { fullName: "", email: "", mobile: "", address: "", about: "" },
  experience: [{ company: "", position: "", startDate: "", endDate: "", description: "" }],
  education: [{ institution: "", degree: "", field: "", graduationDate: "", details: "" }],
  skills: [{ category: "", skills: "" }],
  projects: [{ title: "", description: "", technologies: "", link: "" }],
  certifications: [{ name: "", issuer: "", date: "", credentialId: "" }],
  achievements: [{ title: "", description: "" }],
}

const DEFAULT_CUSTOMIZATION: ResumeCustomization = {
  template: "modern",
  headingColor: "#1f2937",
  contentColor: "#374151",
  fontFamily: "Inter, sans-serif",
  fontSize: "12px",
  lineHeight: "1.5",
  sectionSpacing: "24px",
  margins: "20mm"
}

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [customization, setCustomizationState] = useState<ResumeCustomization>(DEFAULT_CUSTOMIZATION)
  const [resumeData, setResumeData] = useState<ResumeData>(DEFAULT_RESUME)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedCustomization = localStorage.getItem("resumeCustomization")
    if (savedCustomization) {
      try {
        setCustomizationState(JSON.parse(savedCustomization))
      } catch (e) { }
    }
  }, [])

  const setTemplate = (template: ResumeTemplate) => {
    setCustomizationState(prev => ({ ...prev, template }))
  }

  const setHeadingColor = (color: string) => {
    setCustomizationState(prev => ({ ...prev, headingColor: color }))
  }

  const setContentColor = (color: string) => {
    setCustomizationState(prev => ({ ...prev, contentColor: color }))
  }

  const setFontFamily = (font: string) => {
    setCustomizationState(prev => ({ ...prev, fontFamily: font }))
  }

  const updatePartialData = (section: keyof ResumeData, data: any) => {
    setResumeData(prev => ({ ...prev, [section]: data }))
  }

  const setCustomization = (custom: Partial<ResumeCustomization>) => {
    setCustomizationState(prev => ({ ...prev, ...custom }))
  }

  if (!mounted) return <>{children}</>

  return (
    <ResumeContext.Provider value={{
      customization,
      resumeData,
      setTemplate,
      setHeadingColor,
      setContentColor,
      setFontFamily,
      setResumeData,
      updatePartialData,
      setCustomization
    }}>
      {children}
    </ResumeContext.Provider>
  )
}

export function useResume() {
  const context = useContext(ResumeContext)
  if (!context) throw new Error("useResume must be used within ResumeProvider")
  return context
}
