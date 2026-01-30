"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Eye } from "lucide-react"
import { useResume } from "@/contexts/resume-context"
import { getTemplateStyles } from "@/lib/resume-templates"

interface ResumePreviewModalProps {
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

export function ResumePreviewModal({ formData }: ResumePreviewModalProps) {
  const { customization } = useResume()
  const styles = getTemplateStyles(customization.template)

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <Eye className="w-4 h-4" />
          Preview
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Resume Preview</DialogTitle>
        </DialogHeader>
        <div className="mt-4">
          <div className={styles.container} style={{ color: customization.contentColor }}>
            {/* Header */}
            <div className={styles.header} style={{ backgroundColor: customization.headingColor }}>
              <h1 className="text-3xl font-bold text-white">{formData.personal.fullName || "Your Name"}</h1>
              <div className="mt-2 text-white/90">
                <p>{formData.personal.email}</p>
                <p>{formData.personal.mobile}</p>
                <p>{formData.personal.address}</p>
              </div>
            </div>

            {/* About */}
            {formData.personal.about && (
              <div className={styles.section}>
                <h2 className={styles.title} style={{ color: customization.headingColor }}>
                  Professional Summary
                </h2>
                <p className={styles.content}>{formData.personal.about}</p>
              </div>
            )}

            {/* Experience */}
            {formData.experience.some(exp => exp.company || exp.position) && (
              <div className={styles.section}>
                <h2 className={styles.title} style={{ color: customization.headingColor }}>
                  Experience
                </h2>
                {formData.experience.map((exp, index) => (
                  <div key={index} className="mb-4">
                    <h3 className="font-semibold">{exp.position}</h3>
                    <p className="text-sm opacity-80">{exp.company} • {exp.startDate} - {exp.endDate}</p>
                    <p className={styles.content}>{exp.description}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Education */}
            {formData.education.some(edu => edu.institution || edu.degree) && (
              <div className={styles.section}>
                <h2 className={styles.title} style={{ color: customization.headingColor }}>
                  Education
                </h2>
                {formData.education.map((edu, index) => (
                  <div key={index} className="mb-4">
                    <h3 className="font-semibold">{edu.degree} in {edu.field}</h3>
                    <p className="text-sm opacity-80">{edu.institution} • {edu.graduationDate}</p>
                    <p className={styles.content}>{edu.details}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Skills */}
            {formData.skills.some(skill => skill.category || skill.skills) && (
              <div className={styles.section}>
                <h2 className={styles.title} style={{ color: customization.headingColor }}>
                  Skills
                </h2>
                {formData.skills.map((skill, index) => (
                  <div key={index} className="mb-2">
                    <h3 className="font-semibold">{skill.category}</h3>
                    <p className={styles.content}>{skill.skills}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Projects */}
            {formData.projects.some(project => project.title) && (
              <div className={styles.section}>
                <h2 className={styles.title} style={{ color: customization.headingColor }}>
                  Projects
                </h2>
                {formData.projects.map((project, index) => (
                  <div key={index} className="mb-4">
                    <h3 className="font-semibold">{project.title}</h3>
                    <p className={styles.content}>{project.description}</p>
                    <p className="text-sm opacity-80">Technologies: {project.technologies}</p>
                    {project.link && <p className="text-sm opacity-80">Link: {project.link}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}