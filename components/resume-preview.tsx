"use client"

import { useResume } from "@/contexts/resume-context"
import { Card } from "@/components/ui/card"
import { ResumeData } from "@/lib/resume-storage"
import { ModernTemplate } from "./templates/modern-template"
import { ClassicTemplate } from "./templates/classic-template"
import { MinimalTemplate } from "./templates/minimal-template"
import { CreativeTemplate } from "./templates/creative-template"
import { TechTemplate } from "./templates/tech-template"
import { ExecutiveTemplate } from "./templates/executive-template"

interface ResumePreviewProps {
  data?: any // We can pass data directly or use context
  customization?: any
}

export function ResumePreview({ data: overrideData, customization: overrideCustomization }: ResumePreviewProps) {
  const { customization: contextCustomization, resume: contextData } = useResume()

  const customization = overrideCustomization || contextCustomization
  const data = overrideData || contextData

  if (!customization) {
    return <div>Loading...</div>
  }

  const renderTemplate = () => {
    const props = { data, customization }

    switch (customization.template) {
      case "modern": return <ModernTemplate {...props} />
      case "classic": return <ClassicTemplate {...props} />
      case "minimal": return <MinimalTemplate {...props} />
      case "creative": return <CreativeTemplate {...props} />
      case "tech": return <TechTemplate {...props} />
      case "executive": return <ExecutiveTemplate {...props} />
      default: return <ModernTemplate {...props} />
    }
  }

  return (
    <div className="w-full bg-slate-100 dark:bg-slate-900 p-8 flex justify-center overflow-auto">
      <div
        id="resume-content"
        className="w-[210mm] min-h-[297mm] bg-white text-black shadow-2xl p-[20mm] origin-top transform transition-all duration-300"
        style={{
          fontFamily: customization.fontFamily,
          fontSize: customization.fontSize || "12px",
          lineHeight: customization.lineHeight || "1.5"
        }}
      >
        {renderTemplate()}
      </div>
    </div>
  )
}